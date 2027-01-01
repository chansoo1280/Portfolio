import assert from 'node:assert/strict'
import { mkdtempSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { generateGallery } from './visual-gallery.mjs'

const base='a'.repeat(40), head='b'.repeat(40)
const example = { scenario:{route:'/Portfolio/works/kiyo/',state:'page'},viewport:{name:'mobile'},geometry:{maxDelta:0,differences:[]},unexpected:0,quantizationNoise:4,repeatUnexpected:0,repeatNoise:0,candidateRepeatUnexpected:0,candidateRepeatNoise:0,imageStats:[],dimensions:[390,844,390,844] }
function fixture(rows, outcome='success', expected=rows.length) {
  const folder=mkdtempSync(join(tmpdir(),'portfolio-visual-gallery-'))
  const results=join(folder,'results'),output=join(results,'changed-gallery')
  mkdirSync(results)
  writeFileSync(join(results,'inventory.json'),JSON.stringify({baselineSha:base,candidateSha:head,scenarioCount:expected}))
  rows.forEach((data,index)=>{
    const dir=join(results,'comparison-'+index);mkdirSync(dir)
    writeFileSync(join(dir,'comparison.json'),JSON.stringify(data))
    for(const name of ['expected.png','actual.png','diff.png']) writeFileSync(join(dir,name),'test-only')
  })
  return { manifest:generateGallery({results,output,base,head,outcome}), output }
}

test('noise-only PR has empty gallery and passing summary',()=>{
  const { manifest, output }=fixture([example])
  assert.equal(manifest.passed,true)
  assert.deepEqual(manifest.changedPages,[])
  assert.deepEqual(readdirSync(output).sort(),['index.html','manifest.json'])
  assert.match(readFileSync(join(output,'index.html'),'utf8'),/No meaningful visual changes/)
})
test('1px geometry regression and codec-only state get actual before/after/diff files; unchanged excluded',()=>{
  const { manifest, output }=fixture([example,{...example,geometry:{maxDelta:1,differences:['document height 844 vs 845']},dimensions:[390,844,390,845],unexpected:-1},{...example,scenario:{route:'/Portfolio/works/priceview/',state:'page'},imageStats:[{name:'<unsafe>',mae:2,strongRatio:.01,changed:120}]}],'failure')
  assert.equal(manifest.passed,false)
  assert.equal(manifest.counts.regressions,1)
  assert.equal(manifest.counts.codecOnly,1)
  assert.equal(manifest.counts.unchanged,1)
  assert.deepEqual(manifest.changedPages,['/Portfolio/works/kiyo/','/Portfolio/works/priceview/'])
  assert.deepEqual(readdirSync(output).sort(),['index.html','manifest.json','state-001','state-002'])
  for(const dir of ['state-001','state-002']) assert.deepEqual(readdirSync(join(output,dir)).sort(),['actual.png','comparison.json','diff.png','expected.png'])
  const html=readFileSync(join(output,'index.html'),'utf8')
  assert.match(html,/document height 844 vs 845/); assert.match(html,/&lt;unsafe&gt;/); assert.doesNotMatch(html,/<unsafe>/)
})
test('failed/incomplete comparison never reports no changes pass',()=>{
  const { manifest, output }=fixture([example],'failure',2)
  assert.equal(manifest.passed,false)
  assert.equal(manifest.counts.incomplete,1)
  assert.match(readFileSync(join(output,'index.html'),'utf8'),/verification incomplete or failed/)
})

test('PR comment only uses validated current PR, own run artifact and upserts one marker', async ()=>{
  const workflow=readFileSync(new URL('../.github/workflows/ci.yml',import.meta.url),'utf8').replace(/\r\n/g,'\n')
  const inline=workflow.split('script: |\n')[1]?.split('\n  # dev로 가는 PR은')[0].split('\n').map(line=>line.slice(12)).join('\n')
  const AsyncFunction=Object.getPrototypeOf(async function(){}).constructor
  const call=new AsyncFunction('github','context','core','process',inline)
  const counts={compared:1,expected:1,unchanged:0,codecOnly:1,regressions:0,incomplete:0}
  const manifest={version:1,base,head,outcome:'success',passed:true,counts,changedPages:['/Portfolio/works/kiyo/']}
  const events=[]
  const context={repo:{owner:'owner',repo:'repo'},runId:10,payload:{repository:{full_name:'owner/repo'},pull_request:{number:7,base:{sha:base},head:{sha:head}}}}
  const live={state:'open',base:{sha:base},head:{sha:head,repo:{full_name:'owner/repo'}}}
  const artifact={name:'portfolio-visual-changes',expired:false,workflow_run:{id:10}}
  let existing=[], permissionDenied=false
  const github={
    rest:{pulls:{get:async()=>({data:live})},actions:{getArtifact:async()=>({data:artifact})},issues:{
      listComments:()=>{},createComment:async args=>{if(permissionDenied)throw Object.assign(Error('permission'),{status:403});events.push(['create',args])},updateComment:async args=>events.push(['update',args])}},
    paginate:async()=>existing
  }
  const core={warning:m=>events.push(['warning',m]),info:m=>events.push(['info',m])}
  const run=async(m=manifest,id='42',job='success')=>call(github,context,core,{env:{VISUAL_MANIFEST:JSON.stringify(m),ARTIFACT_ID:id,VISUAL_JOB:job,GITHUB_SERVER_URL:'https://github.com'}})
  await run()
  assert.equal(events[0][0],'create')
  assert.match(events[0][1].body,/github\.com\/owner\/repo\/actions\/runs\/10\/artifacts\/42/)
  assert.match(events[0][1].body,/\/Portfolio\/works\/kiyo\//)
  existing=[{id:99,user:{login:'github-actions[bot]'},body:events[0][1].body}]
  await run()
  assert.equal(events[1][0],'update');assert.equal(events[1][1].comment_id,99)
  await run({...manifest,changedPages:['<script>']});assert.equal(events[2][0],'warning')
  await run(manifest,'not-a-number');assert.equal(events[3][0],'warning')
  live.head.sha='c'.repeat(40);await run();assert.equal(events[4][0],'info');live.head.sha=head
  artifact.workflow_run.id=11;await run();assert.equal(events[5][0],'warning');artifact.workflow_run.id=10
  existing=[];permissionDenied=true;await run();assert.equal(events[6][0],'warning')
  permissionDenied=false
  await run({...manifest,passed:true},'42','failure')
  assert.match(events[7][1].body,/Visual review required/)
})
