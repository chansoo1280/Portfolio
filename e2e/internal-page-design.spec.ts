import { expect, test } from '@playwright/test'

test('서빙된 정적 RSC segment 파일은 브라우저 경로로 접근된다', async ({ request }) => {
  for (const path of [
    '/Portfolio/works/__next.works.__PAGE__.txt',
    '/Portfolio/works/kiyo/__next.works.$d$slug.__PAGE__.txt',
    '/Portfolio/engineering/developing-with-ai/__next.engineering.$d$slug.__PAGE__.txt',
    '/Portfolio/resume/__next.resume.__PAGE__.txt',
  ]) {
    const result = await request.get(path)
    expect(result.status(), path).toBe(200)
    expect(result.headers()['content-type']).toContain('text/plain')
    expect((await result.text()).length).toBeGreaterThan(0)
  }
})

for (const width of [1440, 820, 768, 390, 320]) {
  test(`${width}px 상세 콘텐츠와 실제 탐색·이미지 비율`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    const failures: string[] = []
    page.on('response', response => { if (response.status() >= 400) failures.push(response.url()) })
    page.on('pageerror', error => failures.push(error.message))
    await page.goto('/Portfolio/works/kiyo/')
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('KIYO — 비밀번호 관리자')
    expect((await page.locator('.docs-article > .project-preview').boundingBox())!.width).toBeLessThanOrEqual(560)
    expect((await page.locator('.screenshots').boundingBox())!.width).toBeLessThanOrEqual(560)
    const imageLinks = page.locator('.screenshots a')
    await expect(imageLinks).toHaveCount(3)
    await expect(imageLinks.first()).toHaveAttribute('target', '_blank')
    const href = await imageLinks.first().getAttribute('href')
    expect((await page.request.get(href!)).ok()).toBe(true)
    const screen = await imageLinks.first().locator('img').evaluate(async (image: HTMLImageElement) => {
      image.loading = 'eager'
      await image.decode()
      return { natural: image.naturalWidth / image.naturalHeight, rendered: image.clientWidth / image.clientHeight, width: image.clientWidth }
    })
    expect(Math.abs(screen.natural - screen.rendered)).toBeLessThan(0.03)
    if (width <= 390) expect(screen.width).toBeGreaterThan(130)
    await page.goto('/Portfolio/engineering/developing-with-ai/')
    const title = page.getByRole('heading', { level: 1 })
    await expect(title).toHaveText('AI와 협업하는 개발 방식')
    if (width <= 1050) {
      expect((await title.boundingBox())!.y).toBeLessThan(300)
      const mobileNav = page.locator('.docs-mobile-nav')
      await expect(mobileNav).not.toHaveAttribute('open', '')
      await mobileNav.locator('summary').click()
      await expect(mobileNav.getByRole('link', { name: /AI와 협업하는 개발 방식/ })).toHaveAttribute('aria-current', 'page')
      await mobileNav.locator('summary').click()
    }
    const mainWidth = await page.locator('.docs-article').evaluate(el => el.getBoundingClientRect().width)
    if (width === 768 || width === 820) expect(mainWidth).toBeGreaterThan(700)
    await page.locator('.docs-toc summary').click()
    const tocLink = page.getByRole('navigation', { name: '글 목차' }).getByRole('link', { name: 'AI를 활용하는 세 가지 방식' })
    await tocLink.click()
    await expect(page).toHaveURL(/#section-2$/)
    await expect(page.getByRole('group', { name: 'AI를 활용하는 세 가지 방식' })).toBeVisible()
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
    expect(overflow).toBeLessThanOrEqual(1)
    expect(failures).toEqual([])
  })
}

test('프로젝트·글 목록의 실제 공개 항목과 이력서 상태가 보존된다', async ({ page }) => {
  await page.goto('/Portfolio/works/')
  await expect(page.locator('.docs-project-row')).toHaveCount(2)
  await expect(page.locator('.docs-project-row .docs-status')).toHaveText(['출시 · 2026', '출시 · 2026'])
  await page.goto('/Portfolio/engineering/')
  await expect(page.locator('.docs-article-row')).toHaveCount(4)
  await expect(page.locator('.docs-article-row .docs-flow')).toHaveCount(4)
  await page.goto('/Portfolio/resume/')
  await expect(page.locator('.resume-entry').filter({ has: page.getByRole('heading', { name: '알고싶은 서울물가' }) }).locator('.resume-meta').first()).toHaveText('개인 프로젝트, 출시')
  await expect(page.locator('.resume-entry').filter({ has: page.getByRole('heading', { name: /KIYO/ }) }).locator('.resume-meta').first()).toHaveText('개인 프로젝트, 출시')
  await expect(page.getByText('기획부터 화면, 서버와 DB, 배포까지 혼자 맡아 웹앱 두 개를 만들어 Google Play에 출시했습니다.', { exact: true })).toBeVisible()
  const kiyo = page.locator('.resume-entry').filter({ has: page.getByRole('heading', { name: /KIYO/ }) })
  await expect(kiyo.getByRole('link', { name: 'Google Play', exact: true })).toHaveAttribute('href', 'https://play.google.com/store/apps/details?id=io.github.chansoo1280.kiyo')
  await expect(page.locator('.resume-entry').filter({ has: page.getByRole('heading', { name: '알고싶은 서울물가' }) }).getByRole('link', { name: 'Google Play', exact: true })).toHaveAttribute('href', 'https://play.google.com/store/apps/details?id=io.github.chansoo1280.priceview')
})

test('최종 모바일 읽기 흐름과 키보드 탐색이 시각 순서에 일치한다', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/Portfolio/')
  const link = page.getByRole('navigation', { name: '주 메뉴' }).getByRole('link', { name: '프로젝트' })
  await link.focus()
  await page.keyboard.press('Enter')
  await expect(page.locator('#works-home')).toBeFocused()
  await page.goto('/Portfolio/engineering/')
  for (const row of await page.locator('.docs-article-row').all()) {
    const h2 = await row.getByRole('heading', { level: 2 }).boundingBox()
    const diagram = await row.locator('.docs-flow').boundingBox()
    expect(h2!.y).toBeLessThan(diagram!.y)
  }
  await page.goto('/Portfolio/resume/')
  const sections = await page.locator('.resume-columns > *').evaluateAll(elements=>elements.map(e=>e.className))
  expect(sections).toEqual(['resume-main','resume-rest','resume-side'])
  const first = await page.getByRole('heading', { name: '핵심 역량' }).boundingBox()
  const last = await page.getByRole('heading', { name: '연락처' }).boundingBox()
  expect(first!.y).toBeLessThan(last!.y)
})

test('프로젝트 이미지 크기를 사전에 예약하고 글꼴 요청은 로컬로 유지한다', async ({ page }) => {
  const external: string[] = []
  page.on('request', request => { if (/fonts\.googleapis\.com|fonts\.gstatic\.com/.test(request.url())) external.push(request.url()) })
  for (const slug of ['kiyo','priceview']) {
    await page.goto('/Portfolio/works/' + slug + '/')
    const preview = page.locator('.project-preview-image')
    await expect(preview).toHaveAttribute('width', '1024')
    await expect(preview).toHaveAttribute('height', '500')
    for (const image of await page.locator('.screenshots img').all()) {
      await expect(image).toHaveAttribute('width', slug === 'kiyo' ? '1080' : '780')
      await expect(image).toHaveAttribute('height', slug === 'kiyo' ? '1920' : '1386')
    }
  }
  expect(external).toEqual([])
})