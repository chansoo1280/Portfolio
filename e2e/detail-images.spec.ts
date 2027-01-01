
import { expect, test } from '@playwright/test'

const projects = [
  { slug: 'kiyo', preview: 'KIYO — 비밀번호 관리자 대표 이미지', title: 'KIYO — 비밀번호 관리자', images: ['KIYO 계정 목록 화면', 'KIYO 계정 상세 화면', 'KIYO PIN 잠금 해제 화면'] },
  { slug: 'priceview', preview: '알고싶은 서울물가 대표 이미지', title: '알고싶은 서울물가', images: ['우리 동네 물가 홈 화면', '품목별 가격 화면', '자치구별 가격 비교 화면'] },
] as const

for (const width of [390, 600, 1280]) {
  for (const deviceScaleFactor of width === 600 ? [3] : [1, 2, 3]) {
    test.describe(`${width}px DPR ${deviceScaleFactor}`, () => {
      test.use({ viewport: { width, height: 900 }, deviceScaleFactor })
      test('상세 이미지는 실제 표시 크기에 맞춰 다운로드되고 원본은 확대용으로 보존된다', async ({ page }, testInfo) => {
        const failures: string[] = []
        const originalRequests: string[] = []
        page.on('request', request => { if (/\/works\/[^/]+\/(?:phone-|feature-graphic).*\.png(?:\?|$)/.test(request.url())) originalRequests.push(request.url()) })
        page.on('response', response => { if (response.status() >= 400) failures.push(response.url()) })
        for (const project of projects) {
          // Direct entry is intentional: measure a cold detail visit, not thumbnails cached on another page.
          await page.goto('/Portfolio/works/' + project.slug + '/')
          await expect(page.getByRole('heading', { level: 1 })).toHaveText(project.title)
          const stats = []
          for (const name of [project.preview, ...project.images]) {
            const image = page.getByRole('img', { name, exact: true })
            await expect(image).toHaveAttribute('decoding', name === project.preview ? 'sync' : 'async')
            await image.scrollIntoViewIfNeeded()
            await expect.poll(() => image.evaluate(el => (el as HTMLImageElement).complete && (el as HTMLImageElement).naturalWidth > 0)).toBe(true)
            const sample = await image.evaluate(async el => {
              const img = el as HTMLImageElement
              await img.decode()
              const entry = performance.getEntriesByName(img.currentSrc).at(-1) as PerformanceResourceTiming | undefined
              return {
                source: new URL(img.currentSrc).pathname,
                displayWidth: img.clientWidth,
                naturalAspect: img.naturalWidth / img.naturalHeight,
                renderedAspect: img.clientWidth / img.clientHeight,
                bytes: entry?.encodedBodySize ?? 0,
                transfer: entry?.transferSize ?? 0,
              }
            })
            stats.push(sample)
            expect.soft(Math.abs(sample.naturalAspect - sample.renderedAspect)).toBeLessThan(0.03)
          }
          console.log('DETAIL_IMAGE_SAMPLE', JSON.stringify({ slug: project.slug, width, deviceScaleFactor, stats }))
          for (const [index, sample] of stats.entries()) {
            const sourceWidth = Number(sample.source.match(/-(\d+)\.webp$/)?.[1])
            const cap = index === 0 ? 1024 : project.slug === 'kiyo' ? 840 : 780
            expect.soft(sourceWidth).toBeGreaterThanOrEqual(Math.min(sample.displayWidth * deviceScaleFactor, cap) * 0.9)
            expect.soft(sample.source).toMatch(/-\d+\.webp$/)
            expect.soft(sample.bytes).toBeGreaterThan(0)
          }
          const originalBytes = project.slug === 'kiyo' ? 541983 : 300950
          expect.soft(stats.reduce((sum, item) => sum + item.bytes, 0)).toBeLessThan(originalBytes * 0.7)
          if (deviceScaleFactor === 1 || width === 600) {
            await page.locator('.screenshots').screenshot({ path: testInfo.outputPath(project.slug + '-gallery.png') })
          }
          for (const name of project.images) {
            const link = page.getByRole('link', { name: name + ' 원본 보기 (새 탭)', exact: true })
            await expect(link).toHaveAttribute('href', /\.png$/)
            await expect(link).toHaveAttribute('target', '_blank')
          }
        }
        expect.soft(originalRequests).toEqual([])
        expect(failures).toEqual([])
      })
    })
  }
}

test('프로젝트 목록에서 실제 상세 이미지 원본 열기 및 인쇄 이미지가 유지된다', async ({ page }) => {
  await page.goto('/Portfolio/works/')
  const row = page.getByRole('link').filter({ has: page.getByRole('heading', { name: 'KIYO — 비밀번호 관리자', exact: true }) })
  const listPreview = row.getByRole('img', { name: 'KIYO — 비밀번호 관리자 대표 이미지' })
  await expect.poll(() => listPreview.evaluate(el => (el as HTMLImageElement).currentSrc)).toMatch(/-\d+\.webp$/)
  await row.click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('KIYO — 비밀번호 관리자')
  const link = page.getByRole('link', { name: 'KIYO 계정 목록 화면 원본 보기 (새 탭)' })
  const [popup] = await Promise.all([page.waitForEvent('popup'), link.click()])
  await popup.waitForLoadState('load')
  await expect(popup).toHaveURL(/phone-01-account-list\.png$/)
  expect(await popup.locator('img').evaluate(el => (el as HTMLImageElement).naturalWidth)).toBe(1080)
  await popup.close()
  await page.emulateMedia({ media: 'print' })
  const feature = page.getByRole('img', { name: 'KIYO — 비밀번호 관리자 대표 이미지' })
  await feature.scrollIntoViewIfNeeded()
  await expect.poll(() => feature.evaluate(el => (el as HTMLImageElement).currentSrc)).toMatch(/feature-graphic\.png$/)
  const image = page.getByRole('img', { name: 'KIYO 계정 목록 화면', exact: true })
  await image.scrollIntoViewIfNeeded()
  await expect.poll(() => image.evaluate(el => (el as HTMLImageElement).currentSrc)).toMatch(/phone-01-account-list\.png$/)
})
