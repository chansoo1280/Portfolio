import { expect, test } from '@playwright/test'

test.describe('홈 첫 시안', () => {
  for (const width of [1440, 1280, 1024, 820, 768, 640, 390, 320]) {
    test(`${width}px에서 콘텐츠·이미지·레이아웃 확인`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 })
      await page.emulateMedia({ reducedMotion: 'reduce' })
      await page.goto('/Portfolio/')
      await expect(page.getByRole('heading', { level: 1, name: 'KIM CHANSOO' })).toBeVisible()
      await expect(page.getByRole('heading', { name: '개발 과정', exact: true })).toBeVisible()
      await expect(page.getByRole('link', { name: 'AI와 협업하는 개발 방식', exact: true })).toHaveAttribute('href', '/Portfolio/engineering/developing-with-ai/')
      await expect(page.getByText('반복은 자동화 · 결정은 개발자', { exact: true })).toHaveCount(0)
      await expect(page.getByRole('navigation', { name: '주 메뉴' }).getByRole('link', { name: '이력서' })).toHaveCount(0)
      await expect(page.getByRole('link', { name: '이력서 보기' })).toHaveCount(1)
      await expect(page.locator('.home-hero-identity')).toHaveText('김찬수 · 프론트엔드 개발자 · 프로덕트 엔지니어')
      await expect(page.locator('.home-project-status')).toHaveText(['출시 · 2026', '출시 · 2026'])
      await expect(page.getByText('검증 결과를 명세에 반영')).toBeVisible()
      await expect(page.getByText('01 — 04', { exact: true })).toHaveCount(0)
      await expect(page.locator('.home-section-label')).toHaveText(['Selected Works', 'About', 'Experience', 'Engineering', 'Contact'])
      await expect(page.locator('.home-build-steps small')).toHaveText(['1 / Define', '2 / Build', '3 / Verify', '4 / Ship'])
      await expect(page.getByRole('list', { name: '개발 철학' }).getByRole('listitem')).toHaveCount(4)
      await expect(page.getByRole('link', { name: '프로젝트 상세 보기' })).toHaveCount(2)
      await expect(page.getByRole('link', { name: '전체 보기' })).toHaveAttribute('href', '/Portfolio/engineering/')
      await expect(page.getByRole('heading', { name: '함께 성장할 팀을 찾고 있습니다.' })).toBeVisible()
      await expect(page.locator('main h2')).toHaveText(['개발 과정', '프로젝트', '개발 철학', '실무 경력', '개발 방식', '함께 성장할 팀을 찾고 있습니다.'])

      const images = page.locator('.home-phone img')
      await expect(images).toHaveCount(2)
      await expect.poll(() => images.evaluateAll((elements) =>
        elements.every((element) => (element as HTMLImageElement).complete && (element as HTMLImageElement).naturalWidth > 0)
      )).toBe(true)
      const imageFit = await images.evaluateAll(elements => elements.every(element => { const image = element as HTMLImageElement; return getComputedStyle(image).objectFit === 'contain' && Math.abs(image.clientWidth / image.clientHeight - image.naturalWidth / image.naturalHeight) < 0.02 }))
      expect(imageFit).toBe(true)
      const columns = await page.evaluate(() => { const a = document.querySelector('#about-home')!.getBoundingClientRect(); const e = document.querySelector('#experience-home')!.getBoundingClientRect(); const g = document.querySelector('.home-about-experience')!.getBoundingClientRect(); return { widthDifference: Math.abs(a.width - e.width), topDifference: Math.abs(a.top - e.top), centerDifference: Math.abs((a.right + e.left) / 2 - (g.left + g.right) / 2), leftDifference: Math.abs(a.left - e.left) } })
      expect(columns.widthDifference).toBeLessThanOrEqual(1)
      if (width >= 768) { expect(columns.topDifference).toBeLessThanOrEqual(1); expect(columns.centerDifference).toBeLessThanOrEqual(1) } else expect(columns.leftDifference).toBeLessThanOrEqual(1)
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
      expect(overflow).toBeLessThanOrEqual(1)
      if (width >= 1280) expect(await page.locator('#works-home').evaluate((element) => element.getBoundingClientRect().top)).toBeLessThan(900)
    })
  }
  test('링크 화살표 방향은 내부 이동과 외부 이동의 의미를 구분한다', async ({ page }) => {
    const routes = ['/', '/works/', '/works/kiyo/', '/works/priceview/', '/engineering/', '/engineering/why-i-started-developing-again/', '/resume/']
    for (const route of routes) {
      await page.goto('/Portfolio' + route)
      const misplaced = await page.locator('a:has(svg.icon-up-right)').evaluateAll(links => links.filter(link => {
        const a = link as HTMLAnchorElement
        return a.origin === location.origin && a.protocol.startsWith('http') && a.target !== '_blank'
      }).map(link => (link as HTMLAnchorElement).href))
      expect(misplaced, route).toEqual([])
    }
    await page.goto('/Portfolio/')
    await expect(page.locator('.home-shell a:has(svg.icon-right)')).toHaveCount(8)
    await expect(page.getByRole('link', { name: 'GitHub', exact: true })).toHaveCount(0)
    await expect(page.getByRole('link', { name: 'Google Play', exact: true }).locator('svg.icon-up-right')).toHaveCount(2)
    await expect(page.getByRole('link', { name: '연락하기', exact: true }).last().locator('svg.icon-up-right')).toHaveCount(1)
    await page.getByRole('link', { name: 'AI와 협업하는 개발 방식', exact: true }).click()
    await expect(page).toHaveURL(/developing-with-ai\/$/)
    await expect(page.getByRole('heading', { level: 1, name: 'AI와 협업하는 개발 방식' })).toBeVisible()
  })
  test('이력서 링크는 문서 아이콘으로 표시하고 실제 이력서를 연다', async ({ page }) => {
    for (const name of ['이력서 보기', '이력서에서 자세히 보기']) {
      await page.goto('/Portfolio/')
      const link = page.getByRole('link', { name, exact: true })
      await expect(link).toHaveAttribute('href', '/Portfolio/resume/')
      await expect(link.locator('svg.icon-document')).toHaveAttribute('aria-hidden', 'true')
      await expect(link.locator('svg.icon-right, svg.icon-up-right')).toHaveCount(0)
      await link.click()
      await expect(page).toHaveURL(/\/Portfolio\/resume\/$/)
      await expect(page.getByRole('article', { name: '이력서' })).toBeVisible()
    }
  })
  test('건너뛰기·키보드·해시 이동·스크롤 복원', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/Portfolio/')
    await page.keyboard.press('Tab')
    await expect(page.getByRole('link', { name: '본문으로 건너뛰기' })).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(page.locator('main')).toBeFocused()
    const nav = page.getByRole('navigation', { name: '주 메뉴' })
    await nav.getByRole('link', { name: '경력' }).click()
    await expect(page).toHaveURL(/#experience$/)
    await expect(nav.getByRole('link', { name: '경력' })).toHaveAttribute('aria-current', 'location')
    await nav.getByRole('link', { name: '소개' }).click()
    await expect(page).toHaveURL(/#about$/)
    await expect(nav.getByRole('link', { name: '소개' })).toHaveAttribute('aria-current', 'location')
    await nav.getByRole('link', { name: '프로젝트' }).click()
    await expect(page).toHaveURL(/#works$/)
    await expect(nav.getByRole('link', { name: '프로젝트' })).toHaveAttribute('aria-current', 'location')
    const scrollY = await page.evaluate(() => window.scrollY)
    await page.getByRole('link', { name: '프로젝트 상세 보기' }).first().click()
    await expect(page).toHaveURL(/\/works\/kiyo\/$/)
    await page.getByRole('link', { name: '포트폴리오로' }).click()
    await expect.poll(() => page.evaluate(() => Math.abs(window.scrollY - Number(sessionStorage.getItem('home-scroll-y'))))).toBeLessThanOrEqual(20)
    expect(scrollY).toBeGreaterThan(0)
  })
})
