import { expect, test, type Page } from '@playwright/test'

/**
 * 페이지에서 난 JS 에러와 실패한 요청(404 등)을 모아 두었다가 테스트 끝에 0개인지 확인한다.
 * 링크 프리페치용 RSC 파일(__next.*.txt)이 빠지면 클라이언트 이동이 깨지므로 요청 실패도 잡는다.
 */
function trackErrors(page: Page) {
  const errors: string[] = []
  page.on('pageerror', (err) => errors.push(err.message))
  page.on('response', (res) => {
    if (res.status() >= 400) errors.push(`${res.status()} ${res.url()}`)
  })
  return errors
}

test.describe('페이지 로드', () => {
  const pages = [
    { path: '/Portfolio/', heading: 'KIM CHANSOO' },
    { path: '/Portfolio/works/', heading: '프로젝트' },
    { path: '/Portfolio/works/kiyo/', heading: /KIYO/ },
    { path: '/Portfolio/works/priceview/', heading: '알고싶은 서울물가' },
    { path: '/Portfolio/engineering/', heading: '엔지니어링 글' },
    { path: '/Portfolio/resume/', heading: /KIM CHANSOO/ },
  ]

  for (const { path, heading } of pages) {
    test(path, async ({ page }) => {
      const errors = trackErrors(page)
      const res = await page.goto(path)
      expect(res?.status()).toBe(200)
      await expect(page.getByRole('heading', { level: 1, name: heading })).toBeVisible()
      expect(errors).toEqual([])
    })
  }

  test('엔지니어링 글 전체', async ({ page }) => {
    const errors = trackErrors(page)
    await page.goto('/Portfolio/engineering/')
    const links = page.getByRole('main').getByRole('link')
    const hrefs = await links.evaluateAll((els) => els.map((el) => el.getAttribute('href') ?? ''))
    expect(hrefs.length).toBeGreaterThan(0)

    for (const href of hrefs) {
      const res = await page.goto(href)
      expect(res?.status(), href).toBe(200)
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    }
    expect(errors).toEqual([])
  })

  test('없는 주소는 404', async ({ page }) => {
    const res = await page.goto('/Portfolio/no-such-page/')
    expect(res?.status()).toBe(404)
  })
})

test.describe('페이지 이동', () => {
  test('홈 → 프로젝트 상세 → 목록 → 다른 프로젝트 → 홈', async ({ page }) => {
    const errors = trackErrors(page)
    await page.goto('/Portfolio/')

    const playLinks = page.getByRole('link', { name: 'Google Play', exact: true })
    await expect(playLinks).toHaveCount(2)
    await expect(playLinks.first()).toHaveAttribute('href', 'https://play.google.com/store/apps/details?id=io.github.chansoo1280.kiyo')
    await expect(playLinks.last()).toHaveAttribute('href', 'https://play.google.com/store/apps/details?id=io.github.chansoo1280.priceview')
    await page.getByRole('link', { name: '프로젝트 상세 보기' }).first().click()
    await expect(page).toHaveURL(/\/Portfolio\/works\/kiyo\/$/)
    await expect(page.getByRole('heading', { level: 1, name: /KIYO/ })).toBeVisible()
    await expect(page.getByRole('main').getByRole('link', { name: 'Google Play', exact: true })).toHaveAttribute('href', 'https://play.google.com/store/apps/details?id=io.github.chansoo1280.kiyo')
    await expect(page.getByRole('main').getByRole('link', { name: 'GitHub', exact: true })).toHaveAttribute('href', 'https://github.com/chansoo1280/KIYO')

    await page.getByRole('navigation', { name: '현재 위치' }).getByRole('link', { name: '프로젝트', exact: true }).click()
    await expect(page).toHaveURL(/\/Portfolio\/works\/$/)

    await page.getByRole('main').getByRole('link', { name: /알고싶은 서울물가/ }).click()
    await expect(page).toHaveURL(/\/Portfolio\/works\/priceview\/$/)
    await expect(page.getByRole('heading', { level: 1, name: '알고싶은 서울물가' })).toBeVisible()
    await expect(page.getByRole('main').getByRole('link', { name: 'Google Play', exact: true })).toHaveAttribute('href', 'https://play.google.com/store/apps/details?id=io.github.chansoo1280.priceview')

    await page.getByRole('navigation', { name: '이전·다음 프로젝트' }).getByRole('link', { name: /이전 프로젝트/ }).click()
    await expect(page).toHaveURL(/\/Portfolio\/works\/kiyo\/$/)

    await page.getByRole('link', { name: '포트폴리오로' }).click()
    await expect(page).toHaveURL(/\/Portfolio\/(#\w+)?$/)
    await expect(page.getByRole('heading', { level: 1, name: 'KIM CHANSOO' })).toBeVisible()
    expect(errors).toEqual([])
  })

  test('홈 → 엔지니어링 목록 → 글 → 다음 글', async ({ page }) => {
    const errors = trackErrors(page)
    await page.goto('/Portfolio/')

    await page.getByRole('link', { name: '전체 보기' }).click()
    await expect(page).toHaveURL(/\/Portfolio\/engineering\/$/)
    await expect(page.getByRole('heading', { level: 1, name: '엔지니어링 글' })).toBeVisible()

    const first = page.getByRole('main').getByRole('link').first()
    const firstTitle = (await first.getByRole('heading').textContent())?.trim() ?? ''
    await first.click()
    await expect(page).toHaveURL(/\/Portfolio\/engineering\/[^/]+\/$/)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(firstTitle)

    const firstUrl = page.url()
    await page.getByRole('navigation', { name: '이전·다음 글' }).getByRole('link', { name: /다음 글/ }).click()
    await expect(page).not.toHaveURL(firstUrl)
    await expect(page.getByRole('heading', { level: 1 })).not.toHaveText(firstTitle)

    await page.getByRole('link', { name: '포트폴리오로' }).click()
    await expect(page).toHaveURL(/\/Portfolio\/(#\w+)?$/)
    await expect(page.getByRole('heading', { level: 1, name: 'KIM CHANSOO' })).toBeVisible()
    expect(errors).toEqual([])
  })
})
