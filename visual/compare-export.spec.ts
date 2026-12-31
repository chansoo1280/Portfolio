import { expect, test, type Browser, type Page } from '@playwright/test'
import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import sharp from 'sharp'
import { geometryTolerance, codecMaxMae, codecMaxStrongRatio, maxQuantizationNoisePixels } from './report-policy.mjs'
import { exportedRoutes, serveExport } from './static-export'
import { pixelDifference, sameOriginal, type CaptureEvidence, type ImageEvidence } from './pixel-diff'

const baselineRoot = resolve(process.env.VISUAL_BASELINE_DIR ?? '')
const candidateRoot = resolve(process.env.VISUAL_CANDIDATE_DIR ?? 'out')
if (!process.env.VISUAL_BASELINE_DIR) throw new Error('Set VISUAL_BASELINE_DIR to an independently built base commit export.')

const routes = exportedRoutes(candidateRoot)
const baselineRoutes = exportedRoutes(baselineRoot)
const viewports = [
  { name: 'mobile', width: 390, height: 844 },
  { name: 'tablet', width: 820, height: 900 },
  { name: 'desktop', width: 1440, height: 900 },
]
const homeLabels = ['프로젝트', '소개', '경력', '엔지니어링', '연락하기']
type State = 'page' | 'mobile-nav' | 'toc' | 'toc-anchor' | 'print' | 'home-anchor' | 'original'
type Scenario = { route: string; state: State; label?: string; index?: number; status?: number }

let beforeServer: Awaited<ReturnType<typeof serveExport>>
let afterServer: Awaited<ReturnType<typeof serveExport>>
test.beforeAll(async () => {
  beforeServer = await serveExport(baselineRoot)
  afterServer = await serveExport(candidateRoot)
})
test.afterAll(async () => {
  await beforeServer?.close()
  await afterServer?.close()
})

test('독립 정적 export의 전체 라우트 목록이 같다', ({ browser }, info) => {
  writeFileSync(info.outputPath('inventory.json'), JSON.stringify({ baselineSha: process.env.VISUAL_BASELINE_SHA ?? null, candidateSha: process.env.VISUAL_CANDIDATE_SHA ?? null, os: process.platform, chromium: browser.version(), routes, baselineRoutes, viewports, scenarioCount: viewports.reduce((sum, viewport) => sum + scenariosFor(viewport.width).length, 0) }, null, 2))
  expect(routes).toEqual(baselineRoutes)
})

test('시각 비교기는 실제 색상 변경과 1채널 반올림을 분리한다', async () => {
  const base = await sharp(Buffer.from([100,100,100, 100,100,100]), {raw:{width:2,height:1,channels:3}}).png().toBuffer()
  const actual = await sharp(Buffer.from([101,100,100, 102,100,100]), {raw:{width:2,height:1,channels:3}}).png().toBuffer()
  const diff = await pixelDifference(base,actual,[])
  expect(diff.changed).toBe(2)
  expect(diff.quantizationNoise).toBe(1)
  expect(diff.unexpected).toBe(1)
  const taller = await sharp(Buffer.from([100,100,100, 100,100,100, 255,0,0, 255,0,0]), {raw:{width:2,height:2,channels:3}}).png().toBuffer()
  const resized = await pixelDifference(base,taller,[])
  expect(resized.unexpected).toBe(-1)
  expect(resized.dimensions).toEqual([2,1,2,2])
  expect(await sharp(resized.diff!).metadata()).toMatchObject({width:2,height:2})
})

function scenariosFor(width: number): Scenario[] {
  const scenarios: Scenario[] = routes.map(route => ({ route, state: 'page' }))
  scenarios.push({ route: '/Portfolio/visual-missing-page/', state: 'page', status: 404 })
  for (const route of routes) {
    if (route === '/Portfolio/') {
      for (const label of homeLabels) scenarios.push({ route, state: 'home-anchor', label })
    }
    const article = /^\/Portfolio\/engineering\/[^/]+\/$/.test(route)
    const project = /^\/Portfolio\/works\/[^/]+\/$/.test(route)
    if ((article || project) && width <= 1050) scenarios.push({ route, state: 'mobile-nav', label: article ? '글 탐색' : '프로젝트 탐색' })
    if (article) {
      scenarios.push({ route, state: 'toc' })
      scenarios.push({ route, state: 'toc-anchor' })
    }
    if (width === 1440 && (project || route === '/Portfolio/resume/')) scenarios.push({ route, state: 'print' })
    if (project && width === 390) for (let index = 0; index < 3; index++) scenarios.push({ route, state: 'original', index })
  }
  return scenarios
}

async function stabilize(page: Page, resetScroll = false) {
  await page.evaluate(async () => {
    await document.fonts.ready
    // Resolve lazy sources for the comparison; the DOM and chosen responsive source stay intact.
    for (const img of document.images) img.loading = 'eager'
    await new Promise<void>(done => requestAnimationFrame(() => requestAnimationFrame(() => done())))
  })
  const images = await page.locator('img:visible').all()
  for (const image of images) {
    if (resetScroll) await image.scrollIntoViewIfNeeded()
    await image.evaluate(async el => {
      const img = el as HTMLImageElement
      const nextFrame = () => new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve())))
      for (let attempt = 0; attempt < 4; attempt++) {
        await nextFrame()
        const source = img.currentSrc
        try {
          await img.decode()
        } catch (error) {
          await nextFrame()
          // A source may legitimately change during print-media selection. Never ignore a stable broken image.
          if (img.currentSrc === source && img.complete) throw error
          continue
        }
        if (img.currentSrc === source && img.complete && img.naturalWidth > 0) {
          await nextFrame()
          return
        }
      }
      throw new Error('Image source did not stabilize: ' + img.alt)
    })
  }
  await page.evaluate(async reset => {
    if (reset) window.scrollTo(0,0)
    await new Promise<void>(done => requestAnimationFrame(() => requestAnimationFrame(() => done())))
  }, resetScroll)
}

async function evidence(page: Page, full: boolean): Promise<CaptureEvidence> {
  const data = await page.evaluate(fullPage => {
    const styles = (el: Element) => {
      const s = getComputedStyle(el)
      return [s.display,s.position,s.visibility,s.opacity,s.color,s.backgroundColor,s.fontFamily,s.fontSize,s.fontWeight,s.textDecorationLine,s.objectFit,s.borderWidth,s.borderColor,s.borderRadius,s.boxShadow,s.filter,s.transform]
    }
    const rect = (el: Element) => {
      const r = el.getBoundingClientRect()
      return { x: r.x + (fullPage ? window.scrollX : 0), y: r.y + (fullPage ? window.scrollY : 0), width: r.width, height: r.height }
    }
    const visible = (el: Element) => {
      const s = getComputedStyle(el), r = el.getBoundingClientRect()
      return s.visibility !== 'hidden' && s.display !== 'none' && r.width > 0 && r.height > 0 && el.checkVisibility()
    }
    const elements = Array.from(document.querySelectorAll('h1,h2,h3,h4,h5,h6,a,button,summary,input,select,textarea,[role],img')).filter(visible).map(el => ({
      tag: el.tagName, text: el instanceof HTMLImageElement ? el.alt : (el.textContent ?? '').replace(/\s+/g, ' ').trim(),
      label: el.getAttribute('aria-label'), href: el.getAttribute('href'), current: el.getAttribute('aria-current'),
      rect: rect(el), style: styles(el),
    }))
    const images = Array.from(document.images).filter(visible).map(img => {
      const source = new URL(img.currentSrc || img.src).pathname
      let ancestor = img.parentElement
      while (ancestor && getComputedStyle(ancestor).transform === 'none') ancestor = ancestor.parentElement
      const transformContext = ancestor ? JSON.stringify({ rect: rect(ancestor), style: styles(ancestor) }) : null
      return { source, original: source.replace(/-\d+\.webp$/, '.png'), alt: img.alt, rect: rect(img), style: styles(img), transformContext }
    })
    return { elements, images, document: [document.documentElement.scrollWidth, document.documentElement.scrollHeight, innerWidth, innerHeight, scrollX, scrollY] }
  }, full)
  const aria = (await page.locator('body').ariaSnapshot()).replaceAll(new URL(page.url()).origin, '')
  return { ...data, aria }
}

async function loadScenario(browser: Browser, origin: string, viewport: { width: number; height: number }, scenario: Scenario, failureScreenshot: string) {
  const context = await browser.newContext({ viewport: { width: viewport.width, height: viewport.height }, deviceScaleFactor: 1, locale: 'ko-KR', timezoneId: 'Asia/Seoul', colorScheme: 'light', reducedMotion: 'reduce', serviceWorkers: 'block' })
  const page = await context.newPage()
  const localFailures: string[] = []
  const jsErrors: string[] = []
  await context.route('**/*', route => route.request().url().startsWith(origin + '/') ? route.continue() : route.abort())
  context.on('response', response => {
    if (response.status() >= 400 && response.url().startsWith(origin + '/') && !(scenario.status === 404 && response.url() === origin + scenario.route)) localFailures.push(response.url().slice(origin.length))
  })
  context.on('page', p => p.on('pageerror', error => jsErrors.push(error.message)))
  page.on('pageerror', error => jsErrors.push(error.message))
  let capturedPage = page
  try {
    const response = await page.goto(origin + scenario.route, { waitUntil: 'load' })
    expect(response?.status()).toBe(scenario.status ?? 200)
    await page.evaluate(async () => { await document.fonts.ready })
    let full = true
    if (scenario.state === 'mobile-nav') {
      await page.getByText(scenario.label!, { exact: true }).click()
      await expect(page.locator('.docs-mobile-nav')).toHaveAttribute('open', '')
    } else if (scenario.state === 'toc' || scenario.state === 'toc-anchor') {
      await page.getByText('글 목차', { exact: true }).click()
      await expect(page.getByRole('navigation', { name: '글 목차' })).toBeVisible()
      if (scenario.state === 'toc-anchor') {
        await page.getByRole('navigation', { name: '글 목차' }).getByRole('link').first().click()
        await expect(page).toHaveURL(/#section-1$/)
        full = false
      }
    } else if (scenario.state === 'home-anchor') {
      const nav = page.getByRole('navigation', { name: '주 메뉴' })
      const link = nav.getByRole('link', { name: scenario.label!, exact: true })
      await link.click()
      const hash = await link.getAttribute('href')
      const sections: Record<string,string> = { '#works':'works-home', '#about':'about-home', '#experience':'experience-home', '#engineering':'engineering-preview', '#contact':'contact-home' }
      if (!hash || !sections[hash]) throw new Error('Missing home navigation target')
      await expect(page).toHaveURL(origin + scenario.route + hash)
      await expect(page.locator('#' + sections[hash])).toBeFocused()
      // The active menu itself is compared as evidence, including a pre-existing
      // desktop bottom-of-page highlight mismatch; do not impose a new design on base.
      full = false
    } else if (scenario.state === 'print') {
      await page.emulateMedia({ media: 'print' })
      if (scenario.route.endsWith('/resume/')) await expect(page.getByRole('button', { name: 'PDF로 저장 (인쇄)' })).toBeHidden()
    } else if (scenario.state === 'original') {
      const link = page.getByRole('link', { name: /원본 보기 \(새 탭\)/ }).nth(scenario.index!)
      const href = await link.getAttribute('href')
      const [popup] = await Promise.all([page.waitForEvent('popup'), link.click()])
      capturedPage = popup
      await popup.waitForLoadState('load')
      await expect(popup).toHaveURL(origin + href)
      await popup.locator('img').evaluate(async img => { await (img as HTMLImageElement).decode(); await Promise.all(img.getAnimations().map(animation => animation.finished.catch(() => {}))) })
      full = false
    }
    await stabilize(capturedPage, full)
    return { context, page: capturedPage, full, localFailures, jsErrors }
  } catch (error) {
    await capturedPage.screenshot({ path: failureScreenshot, fullPage: true, animations: 'disabled' }).catch(() => {})
    await context.close()
    throw error
  }
}

// Freeze on the evidence from the real baseline, never update expected images from the candidate.
// Actual format variants must retain the original PNG's SHA256 and visible geometry.
function compareGeometry(expected: CaptureEvidence, actual: CaptureEvidence) {
  let maxDelta = 0
  const differences: string[] = []
  const rectDiff = (a: { x:number; y:number; width:number; height:number }, b: typeof a, name: string) => {
    const delta = Math.max(Math.abs(a.x-b.x),Math.abs(a.y-b.y),Math.abs(a.width-b.width),Math.abs(a.height-b.height))
    maxDelta = Math.max(maxDelta, delta)
    if (delta > geometryTolerance) differences.push(`${name}: ${delta.toFixed(3)} CSS px`)
  }
  if (expected.document.some((value,i) => Math.abs(value-actual.document[i]) > geometryTolerance)) differences.push(`document: ${expected.document.join(',')} vs ${actual.document.join(',')}`)
  if (expected.aria !== actual.aria) differences.push('accessible tree')
  if (expected.elements.length !== actual.elements.length) differences.push(`visible elements ${expected.elements.length} vs ${actual.elements.length}`)
  expected.elements.forEach((a,i) => {
    const b = actual.elements[i]
    if (!b) return
    const { rect: ar, ...attrsA } = a, { rect: br, ...attrsB } = b
    if (JSON.stringify(attrsA) !== JSON.stringify(attrsB)) differences.push(`element content/style ${i}: ${a.tag} ${a.text.slice(0,50)}`)
    rectDiff(ar,br,`element ${i} ${a.tag}`)
  })
  if (expected.images.length !== actual.images.length) differences.push('image count')
  const allowed: ImageEvidence[] = []
  expected.images.forEach((a,i) => {
    const b = actual.images[i]
    if (!b) return
    if (a.alt !== b.alt || a.original !== b.original || a.transformContext !== b.transformContext || JSON.stringify(a.style) !== JSON.stringify(b.style)) differences.push(`image identity/style ${a.alt}`)
    rectDiff(a.rect,b.rect,`image ${a.alt}`)
    if (sameOriginal(a,b,baselineRoot,candidateRoot)) allowed.push(a)
    else if (a.source !== b.source) differences.push(`unreviewed image source ${a.source} vs ${b.source}`)
  })
  return { maxDelta, differences, allowed }
}

for (const viewport of viewports) {
  for (const scenario of scenariosFor(viewport.width)) {
    test(`${viewport.name} ${scenario.route} ${scenario.state} ${scenario.label ?? scenario.index ?? ''}`, async ({ browser }, info) => {
      const before = await loadScenario(browser,beforeServer.origin,viewport,scenario,info.outputPath('expected-load-failure.png'))
      let after: Awaited<ReturnType<typeof loadScenario>> | undefined
      try {
        const settings = { fullPage: before.full, animations: 'disabled', caret: 'hide', scale: 'css' } as const

        const expected = await before.page.screenshot(settings)
        await stabilize(before.page, before.full)
        const repeated = await before.page.screenshot(settings)
        const expectedEvidence = await evidence(before.page,before.full)
        writeFileSync(info.outputPath('expected.png'),expected)
        after = await loadScenario(browser,afterServer.origin,viewport,scenario,info.outputPath('actual-load-failure.png'))
        const actual = await after.page.screenshot(settings)
        await stabilize(after.page, after.full)
        const actualRepeated = await after.page.screenshot(settings)
        const actualEvidence = await evidence(after.page,after.full)
        writeFileSync(info.outputPath('actual.png'),actual)
        const geometry = compareGeometry(expectedEvidence,actualEvidence)
        const repeat = await pixelDifference(expected,repeated,[],false)
        const diff = await pixelDifference(expected,actual,geometry.allowed)
        const actualRepeat = await pixelDifference(actual,actualRepeated,[],false)
        if (repeat.changed !== 0) {
          writeFileSync(info.outputPath('expected-repeat.png'),repeated)
          if (repeat.diff) writeFileSync(info.outputPath('repeat-diff.png'),repeat.diff)
        }
        if (actualRepeat.changed !== 0) {
          writeFileSync(info.outputPath('actual-repeat.png'),actualRepeated)
          if (actualRepeat.diff) writeFileSync(info.outputPath('actual-repeat-diff.png'),actualRepeat.diff)
        }
        if (diff.diff) writeFileSync(info.outputPath('diff.png'),diff.diff)
        const summary = { scenario, viewport, jsErrors: before.jsErrors.concat(after.jsErrors), localFailures: before.localFailures.concat(after.localFailures), geometry: { maxDelta: geometry.maxDelta, differences: geometry.differences }, repeatChanged: repeat.changed, repeatNoise: repeat.quantizationNoise, repeatUnexpected: repeat.unexpected, candidateRepeatChanged: actualRepeat.changed, candidateRepeatNoise: actualRepeat.quantizationNoise, candidateRepeatUnexpected: actualRepeat.unexpected, dimensions: diff.dimensions, changed: diff.changed, unexpected: diff.unexpected, quantizationNoise: diff.quantizationNoise, imageEdgeChanged: diff.imageEdgeChanged, imageEdgeMax: diff.imageEdgeMax, imageStats: diff.imageStats, navigation: scenario.state === 'home-anchor' ? { expected: expectedEvidence.elements.filter(e=>e.current==='location').map(e=>e.text), actual: actualEvidence.elements.filter(e=>e.current==='location').map(e=>e.text) } : undefined }
        writeFileSync(info.outputPath('comparison.json'),JSON.stringify({ ...summary, expectedEvidence, actualEvidence },null,2))
        console.log('VISUAL_RESULT',JSON.stringify(summary))
        expect.soft(before.jsErrors.concat(after.jsErrors), 'JS errors').toEqual([])
        expect.soft(before.localFailures.concat(after.localFailures), 'failed local resources').toEqual([])
        expect.soft(repeat.unexpected, 'baseline repeat must not have meaningful pixel differences').toBe(0)
        expect.soft(repeat.quantizationNoise, 'baseline quantization repeatability limit').toBeLessThanOrEqual(maxQuantizationNoisePixels)
        expect.soft(actualRepeat.unexpected, 'candidate repeat must not have meaningful pixel differences').toBe(0)
        expect.soft(actualRepeat.quantizationNoise, 'candidate quantization repeatability limit').toBeLessThanOrEqual(maxQuantizationNoisePixels)
        expect.soft(geometry.differences, 'semantic and geometric parity').toEqual([])
        expect.soft(diff.unexpected, 'pixel changes outside identical-original image variants').toBe(0)
        expect.soft(diff.quantizationNoise, '1-channel-level quantization noise pixels').toBeLessThanOrEqual(maxQuantizationNoisePixels)
        for (const image of diff.imageStats) {
          expect.soft(image.mae, image.name + ' image mean channel error').toBeLessThanOrEqual(codecMaxMae)
          expect.soft(image.strongRatio, image.name + ' image pixels with channel delta > 32').toBeLessThanOrEqual(codecMaxStrongRatio)
        }
      } finally {
        await before.context.close()
        await after?.context.close()
      }
    })
  }
}
