import { expect, test } from '@playwright/test'

for (const viewport of [{ width: 1440, height: 900 }, { width: 820, height: 900 }, { width: 390, height: 844 }, { width: 320, height: 568 }]) {
  test(`${viewport.width}px에서 프로젝트의 목적·역할·실제 화면과 판단 근거를 확인한다`, async ({ page }) => {
    await page.setViewportSize(viewport)
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/Portfolio/works/')
    await page.getByRole('link').filter({ has: page.getByRole('heading', { name: 'KIYO — 비밀번호 관리자', exact: true }) }).click()

    for (const item of [
      { title: 'KIYO — 비밀번호 관리자', hero: 'KIYO 계정 목록 화면', cta: 'Google Play', decisions: ['비밀번호를 보관하려고 또 다른 계정을 만들어야 할까요?', '비밀번호만 저장할 수 있어야 할까요?', '오프라인 앱이 다른 앱의 로그인을 어떻게 도울까요?'] },
      { title: '알고싶은 서울물가', hero: '우리 동네 물가 홈 화면', cta: '웹에서 사용하기', decisions: ['공공데이터라면 그대로 보여줘도 괜찮을까요?', '일주일에 한 번 바뀌는 데이터에 상시 서버가 필요할까요?', '우리 동네 가격이 일주일 만에 정말 크게 오른 걸까요?'] },
    ]) {
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(item.title)
      await expect(page.getByText('2021 최초 개발 · 2026 리뉴얼', { exact: true })).toBeVisible()
      await expect(page.getByText('개인 프로젝트', { exact: false }).first()).toBeVisible()
      const cta = page.getByRole('link', { name: item.cta, exact: true })
      const ctaRect = await cta.boundingBox()
      expect(ctaRect!.y + ctaRect!.height).toBeLessThanOrEqual(viewport.height)
      const hero = page.getByRole('img', { name: item.hero, exact: true })
      await expect(hero).toBeVisible()
      expect((await hero.boundingBox())!.y).toBeLessThan(viewport.width >= 820 ? viewport.height - 250 : viewport.height + 100)
      await expect(page.getByRole('heading', { name: '주요 기능', exact: true })).toBeVisible()
      await expect(page.getByRole('heading', { name: '핵심 설계 결정', exact: true })).toBeVisible()
      await expect(page.getByRole('heading', { level: 3 }).filter({ hasText: /[?？]$/ })).toHaveText(item.decisions)
      for (const decision of item.decisions) {
        const question = page.getByRole('heading', { name: decision, exact: true })
        await expect(question).toBeVisible()
        const section = page.getByRole('region', { name: decision, exact: true })
        await expect(section.locator('figure')).not.toHaveCount(0)
      }
      await expect(page.locator('.project-story-media img')).toHaveCount(2)
      if (item.title.startsWith('KIYO')) {
        await expect(page.getByRole('region', { name: item.decisions[1] }).getByRole('img', { name: 'KIYO 계정 상세 화면', exact: true })).toBeVisible()
      } else {
        await expect(page.getByRole('region', { name: item.decisions[2] }).getByText('1.9개', { exact: true })).toBeVisible()
        await expect(page.getByRole('region', { name: item.decisions[2] }).getByText(/^4주 비교\s*선택$/)).toBeVisible()
      }
      await expect(page.getByRole('heading', { name: '관련 엔지니어링 글' })).toBeVisible()
      await expect(page.getByRole('link', { name: 'AI의 작업물을 신뢰하고 책임질 수 있는 방법' })).toHaveAttribute('href', /\/engineering\/trusting-ai-output\/?$/)
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1)

      if (item.title.startsWith('KIYO')) {
        await page.getByRole('link', { name: /다음 프로젝트.*알고싶은 서울물가/ }).click()
        await page.waitForURL(/\/works\/priceview\/?$/)
      } else {
        await expect(cta).toHaveAttribute('href', 'https://price-view.vercel.app/')
        await page.getByRole('link', { name: 'AI의 작업물을 신뢰하고 책임질 수 있는 방법' }).click()
        await expect(page.getByRole('heading', { level: 1 })).toHaveText('AI의 작업물을 신뢰하고 책임질 수 있는 방법')
      }
    }
  })
}
