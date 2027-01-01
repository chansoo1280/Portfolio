import { appendFileSync, copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { classifyComparison } from '../visual/report-policy.mjs'

const readJson = path => JSON.parse(readFileSync(path, 'utf8'))
const escapeHtml = value => String(value ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;')
const routePattern = /^\/Portfolio\/(?:[a-z0-9_-]+\/)*$/
const shaPattern = /^[a-f0-9]{40}$/
const walk = directory => existsSync(directory) ? readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
  const path = join(directory, entry.name)
  return entry.isDirectory() && entry.name !== 'changed-gallery' ? walk(path) : entry.isFile() ? [path] : []
}) : []

export function generateGallery({ results, output, base, head, outcome }) {
  if (!shaPattern.test(base) || !shaPattern.test(head)) throw Error('Exact base and head SHA are required')
  if (!['success', 'failure', 'cancelled', 'skipped'].includes(outcome)) throw Error('Unknown comparison outcome')
  // Output must be new. Never add stale prior-run screenshots to a report.
  mkdirSync(results, { recursive: true })
  mkdirSync(output)
  const files = walk(results)
  const inventoryFile = files.find(path => /[\\/]inventory\.json$/.test(path))
  const inventory = inventoryFile ? readJson(inventoryFile) : null
  const expected = Number.isSafeInteger(inventory?.scenarioCount) ? inventory.scenarioCount : null
  if (inventory && (inventory.baselineSha !== base || inventory.candidateSha !== head)) throw Error('Inventory commit mismatch')
  const comparisons = files.filter(path => /[\\/]comparison\.json$/.test(path)).map(path => ({ path, data: readJson(path) }))
  const rows = []
  let unchanged = 0
  for (const { path, data } of comparisons) {
    const state = classifyComparison(data)
    if (state.status === 'unchanged') { unchanged++; continue }
    rows.push({ path, data, ...state })
  }
  rows.sort((a,b) => a.data.scenario.route.localeCompare(b.data.scenario.route) || a.data.viewport.name.localeCompare(b.data.viewport.name) || a.data.scenario.state.localeCompare(b.data.scenario.state))
  const counts = { compared: comparisons.length, expected, unchanged, codecOnly: rows.filter(r=>r.status==='codec-only').length, regressions: rows.filter(r=>r.status==='regression').length, incomplete: expected === null ? null : Math.max(0, expected-comparisons.length) }
  const passed = outcome === 'success' && counts.regressions === 0 && counts.incomplete === 0
  const changedPages = [...new Set(rows.map(r => r.data.scenario.route))].sort()
  if (changedPages.some(route => !routePattern.test(route))) throw Error('Invalid report route')
  const manifest = { version: 1, base, head, outcome, passed, counts, changedPages }
  const htmlRows = rows.map((row, index) => {
    const dir = 'state-' + String(index+1).padStart(3,'0')
    mkdirSync(join(output,dir))
    const d = row.data
    const images = [['expected.png','Before'],['actual.png','After'],['diff.png','Difference'],['repeat-diff.png','Before repeat difference'],['actual-repeat-diff.png','After repeat difference']]
      .filter(([name]) => existsSync(join(dirname(row.path),name)))
      .map(([name,label]) => {
        copyFileSync(join(dirname(row.path),name),join(output,dir,name))
        return '<figure><figcaption>'+label+'</figcaption><a href="'+dir+'/'+name+'"><img loading="lazy" src="'+dir+'/'+name+'" alt="'+label+'"></a></figure>'
      }).join('')
    copyFileSync(row.path, join(output,dir,'comparison.json'))
    const quality = d.imageStats.map(i => '<li>'+escapeHtml(i.name)+': MAE '+i.mae.toFixed(3)+'/255; strong '+(i.strongRatio*100).toFixed(3)+'%</li>').join('')
    return '<section><h2>'+escapeHtml(d.scenario.route)+' · '+escapeHtml(d.viewport.name)+' · '+escapeHtml(d.scenario.state)+' '+escapeHtml(d.scenario.label ?? d.scenario.index ?? '')+'</h2><p class="'+row.status+'">'+row.status+': '+escapeHtml(row.reasons.join(', '))+'</p><p>Dimensions '+escapeHtml(d.dimensions.join(' × '))+' · geometry max '+escapeHtml(d.geometry.maxDelta)+' CSS px · unexpected pixels '+escapeHtml(d.unexpected)+'</p><ul>'+quality+'</ul><details><summary>Geometry / semantic details</summary><pre>'+escapeHtml(JSON.stringify(d.geometry.differences,null,2))+'</pre></details><a href="'+dir+'/comparison.json">Full comparison JSON</a><div class="images">'+images+'</div></section>'
  }).join('')
  const status = passed ? 'Passed' : 'Review required — failed or incomplete comparison'
  const title = rows.length ? rows.length+' changed states; '+changedPages.length+' changed pages' : passed ? 'No meaningful visual changes' : 'No changed captures available; verification incomplete or failed'
  writeFileSync(join(output,'index.html'), '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Portfolio visual comparison</title><style>body{font:16px system-ui,sans-serif;margin:24px;color:#202124;background:#fff}section{border-top:1px solid #bbb;padding:20px 0}.images{display:flex;align-items:flex-start;gap:12px;overflow:auto}figure{flex:1;min-width:180px;margin:0}figure img{width:100%;height:auto;border:1px solid #ccc}figcaption{font-weight:bold;padding:8px 0}.regression{color:#ae1515;font-weight:bold}.codec-only{color:#155b65;font-weight:bold}pre{white-space:pre-wrap;overflow-wrap:anywhere}code{overflow-wrap:anywhere}</style><main><h1>'+escapeHtml(title)+'</h1><p>'+escapeHtml(status)+'</p><p>Base <code>'+base+'</code><br>Head <code>'+head+'</code></p><p>Compared '+counts.compared+'/'+(counts.expected??'?')+' · unchanged '+counts.unchanged+' · codec-only '+counts.codecOnly+' · regressions '+counts.regressions+' · incomplete '+(counts.incomplete??'?')+'</p><p>Cyan: same-original image codec difference. Yellow: tolerated quantization or image-edge raster difference. Red: unexpected pixels. Unchanged states and noise-only states are omitted. Click images to open full size.</p>'+htmlRows+'</main></html>')
  writeFileSync(join(output,'manifest.json'), JSON.stringify(manifest,null,2))
  return manifest
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const manifest = generateGallery({ results: resolve(process.argv[2] ?? 'visual-results'), output: resolve(process.argv[3] ?? 'visual-results/changed-gallery'), base: process.env.VISUAL_BASELINE_SHA ?? '', head: process.env.VISUAL_CANDIDATE_SHA ?? '', outcome: process.env.VISUAL_COMPARE_OUTCOME ?? 'failure' })
  const encoded = JSON.stringify(manifest)
  if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT,'manifest='+encoded+'\n')
  console.log(encoded)
}
