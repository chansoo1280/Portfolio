---
number: '02'
year: '2026'
status: 'Released'
title: '알고싶은 서울물가'
desc: "서울시 생필품 가격을 서울 전체와 25개 자치구별로 비교하는 웹 앱이자 Android 앱입니다.\n서울 열린데이터광장 가격 자료를 매주 자동으로 수집하고 집계해 최근 4주 평균을 직전 4주와 비교해 보여 줍니다."
tech: ['Next.js', 'TypeScript', 'Capacitor', 'PostgreSQL']
preview: '알고싶은 서울물가 대표 이미지'
image: '/works/priceview/feature-graphic.png'
imageWidth: 1024
imageHeight: 500
imageWidths: [420, 560, 840, 1024]
links:
  - label: 'Google Play'
    url: 'https://play.google.com/store/apps/details?id=io.github.chansoo1280.priceview'
---

# 알고싶은 서울물가

서울특별시의 생필품 가격을 서울 전체와 자치구별로 살펴보는 서비스입니다. 최근 4주 평균과 직전 4주 평균을 비교해 품목별 가격 변화를 보여 주며, 같은 웹 앱을 Android 앱으로도 제공합니다. 회원 가입 없이 바로 쓸 수 있습니다.

<div class="screenshots">
  <figure><a class="docs-image-link" href="/Portfolio/works/priceview/phone-01-home.png" target="_blank" rel="noopener noreferrer" aria-label="우리 동네 물가 홈 화면 원본 보기 (새 탭)"><picture><source media="print" srcset="/Portfolio/works/priceview/phone-01-home.png" /><source type="image/webp" srcset="/Portfolio/works/priceview/phone-01-home-280.webp 280w, /Portfolio/works/priceview/phone-01-home-420.webp 420w, /Portfolio/works/priceview/phone-01-home-560.webp 560w, /Portfolio/works/priceview/phone-01-home-780.webp 780w" sizes="(max-width: 359px) 180px, (max-width: 599px) calc(50vw - 26px), (max-width: 639px) 274px, 178px" /><img src="/Portfolio/works/priceview/phone-01-home.png" alt="우리 동네 물가 홈 화면" width="780" height="1386" loading="lazy" decoding="async" /></picture><figcaption>우리 동네 물가 홈 화면 <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" stroke-linecap="round" stroke-linejoin="round" /></svg></figcaption></a></figure>
  <figure><a class="docs-image-link" href="/Portfolio/works/priceview/phone-02-item-prices.png" target="_blank" rel="noopener noreferrer" aria-label="품목별 가격 화면 원본 보기 (새 탭)"><picture><source media="print" srcset="/Portfolio/works/priceview/phone-02-item-prices.png" /><source type="image/webp" srcset="/Portfolio/works/priceview/phone-02-item-prices-280.webp 280w, /Portfolio/works/priceview/phone-02-item-prices-420.webp 420w, /Portfolio/works/priceview/phone-02-item-prices-560.webp 560w, /Portfolio/works/priceview/phone-02-item-prices-780.webp 780w" sizes="(max-width: 359px) 180px, (max-width: 599px) calc(50vw - 26px), (max-width: 639px) 274px, 178px" /><img src="/Portfolio/works/priceview/phone-02-item-prices.png" alt="품목별 가격 화면" width="780" height="1386" loading="lazy" decoding="async" /></picture><figcaption>품목별 가격 화면 <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" stroke-linecap="round" stroke-linejoin="round" /></svg></figcaption></a></figure>
  <figure><a class="docs-image-link" href="/Portfolio/works/priceview/phone-03-district-comparison.png" target="_blank" rel="noopener noreferrer" aria-label="자치구별 가격 비교 화면 원본 보기 (새 탭)"><picture><source media="print" srcset="/Portfolio/works/priceview/phone-03-district-comparison.png" /><source type="image/webp" srcset="/Portfolio/works/priceview/phone-03-district-comparison-280.webp 280w, /Portfolio/works/priceview/phone-03-district-comparison-420.webp 420w, /Portfolio/works/priceview/phone-03-district-comparison-560.webp 560w, /Portfolio/works/priceview/phone-03-district-comparison-780.webp 780w" sizes="(max-width: 359px) 180px, (max-width: 599px) calc(50vw - 26px), (max-width: 639px) 274px, 178px" /><img src="/Portfolio/works/priceview/phone-03-district-comparison.png" alt="자치구별 가격 비교 화면" width="780" height="1386" loading="lazy" decoding="async" /></picture><figcaption>자치구별 가격 비교 화면 <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" stroke-linecap="round" stroke-linejoin="round" /></svg></figcaption></a></figure>
</div>

## 주요 기능

- 서울 전체와 25개 자치구의 생필품 가격 조회
- 전체, 전통시장, 대형마트별 가격 비교
- 품목군별 가격과 최근 6개월 추이 확인
- 자치구별 가격 비교, 즐겨찾기
- 버튼을 눌렀을 때만 위치 권한을 요청하는 '내 위치로 자치구 찾기'

## 구성

pnpm workspace 모노레포로 웹 앱, Android 앱, 데이터 수집 작업, DB 스키마를 한 저장소에서 관리합니다.

| 경로 | 역할 |
| --- | --- |
| `apps/web` | Next.js 웹 앱과 데이터 조회 화면 |
| `apps/android` | 배포된 웹 앱을 불러오는 Capacitor Android 앱(오프라인 안내 페이지 포함) |
| `jobs/collector` | 가격 데이터 수집, 정제, 집계 작업 |
| `packages/db` | Neon PostgreSQL 스키마와 마이그레이션(Drizzle ORM) |
| `packages/shared` | 공유 타입, 서울 자치구와 날짜 유틸리티 |

## 데이터 파이프라인

GitHub Actions가 매주 수요일 오전 4시(KST)에 서울 열린데이터광장 API에서 최근 가격 자료를 다시 수집하고, 집계를 갱신하고, 오래된 데이터를 정리합니다. 수집이 끝나면 웹 페이지 재검증을 호출해 화면에 새 데이터가 바로 반영되도록 했습니다. 선택적으로 KOSIS 소비자물가지수 API도 함께 사용합니다.
