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
imageWidths: [420, 840, 1024]
links:
  - label: 'Google Play'
    url: 'https://play.google.com/store/apps/details?id=io.github.chansoo1280.priceview'
detail:
  intro: '우리 동네의 생필품 가격이 요즘 오르는지 내리는지, 서울시 공개 조사 자료를 바탕으로 간단하고 일관되게 확인하는 서비스입니다.'
  platform: '웹 · Android'
  startedYear: '2021'
  renewedYear: '2026'
  role: '기획 · 설계 · 개발 · 출시 · 운영'
  theme: 'green'
  links:
    - label: '웹에서 사용하기'
      url: 'https://price-view.vercel.app/'
    - label: 'Google Play'
      url: 'https://play.google.com/store/apps/details?id=io.github.chansoo1280.priceview'
  features:
    - title: '우리 동네 가격'
      description: '서울 전체와 25개 자치구, 전통시장·대형마트별 가격 비교'
    - title: '가격 흐름 확인'
      description: '최근 4주 평균과 직전 4주 비교, 12개월 추이, 가격 동향'
    - title: '빠른 탐색'
      description: '품목군 검색·즐겨찾기, 자치구 직접 선택 또는 요청 시 위치 확인'
  screenshots:
    - src: '/works/priceview/phone-01-home.png'
      alt: '우리 동네 물가 홈 화면'
      caption: '우리 동네 가격 동향'
      width: 780
      height: 1386
      widths: [280, 420, 560, 780]
    - src: '/works/priceview/phone-02-item-prices.png'
      alt: '품목별 가격 화면'
      caption: '품목별 가격과 최근 추이'
      width: 780
      height: 1386
      widths: [280, 420, 560, 780]
    - src: '/works/priceview/phone-03-district-comparison.png'
      alt: '자치구별 가격 비교 화면'
      caption: '같은 품목의 자치구별 비교'
      width: 780
      height: 1386
      widths: [280, 420, 560, 780]
  stories:
    - question: '공공데이터라면 그대로 보여줘도 괜찮을까요?'
      answer: '원본을 확인하고 정제한 뒤 집계합니다.'
      text: '2025년 CSV 418,702행을 검사했을 때 가격이 0인 행과 가격이 다른 중복, 식별번호 충돌이 실제로 발견됐습니다. 잘못된 값을 그대로 평균 내지 않도록 정제·검증을 분리하고, 늦게 수정되는 자료는 최근 4주를 다시 수집합니다.'
      screenshot: 2
      metrics:
        - value: '66행'
          label: '가격 0으로 거부한 행'
        - value: '1,763행'
          label: '중복 조사 행'
      visual:
        kind: 'flow'
        caption: '수집부터 화면 갱신까지'
        items:
          - label: '수집·정제'
            detail: '누락·중복 확인'
          - label: '저장·집계'
            detail: '품목·자치구 기준'
          - label: '검증·갱신'
            detail: '검사 후 웹 반영'
      note: '원본은 15개월, 주간 집계는 18개월, 월간 집계는 36개월 보관하도록 구분했습니다.'
    - question: '일주일에 한 번 바뀌는 데이터에 상시 서버가 필요할까요?'
      answer: '수집과 조회를 분리해 별도 상시 백엔드를 없앴습니다.'
      text: '2021년에는 별도 NestJS 서버와 MSSQL, EC2를 사용했습니다. 2026년에는 주간 갱신이라는 데이터의 특성에 맞춰 GitHub Actions와 관리형 PostgreSQL, Next.js 정적 생성 중심으로 재설계했습니다. 운영비를 낮추는 것이 목표였습니다.'
      visual:
        kind: 'migration'
        caption: '2021년 최초 개발 → 2026년 리뉴얼'
        items:
          - label: '2021'
            detail: 'Jenkins · NestJS · MSSQL · EC2'
          - label: '2026'
            detail: 'GitHub Actions 예약 수집 · PostgreSQL · Next.js/Vercel'
            chosen: true
    - question: '우리 동네 가격이 일주일 만에 정말 크게 오른 걸까요?'
      answer: '최근 4주와 직전 4주를 비교하기로 했습니다.'
      text: '같은 품목이라도 주마다 조사 시장이 달라질 수 있습니다. 2026년 12월 리뉴얼 전 실제 데이터를 분석했더니 자치구별 주간 표본이 매우 적었습니다. 빠른 갱신을 유지하면서 표본을 늘리기 위해 4주 평균을 선택했습니다.'
      screenshot: 1
      metrics:
        - value: '1.9개'
          label: '품목·자치구별 주 평균 표본'
        - value: '36%'
          label: '전주보다 10% 넘게 변한 비교 항목'
      visual:
        kind: 'comparison'
        caption: '세 가지 비교 기준 검토 (2026년 12월)'
        items:
          - label: '1주 비교'
            detail: '빠르지만 조사 시장에 따라 흔들림'
          - label: '월간 비교'
            detail: '안정적이지만 늦게 반영'
          - label: '4주 비교'
            detail: '매주 갱신 · 더 많은 표본'
            chosen: true
  relatedArticles: ['trusting-ai-output']
---

# 알고싶은 서울물가

## 품질 검증 및 운영

[서울 열린데이터광장 생필품 가격 조사 자료](https://data.seoul.go.kr/dataList/OA-1170/S/1/datasetView.do)를 기반으로 매주 수요일 새 자료를 수집하도록 운영합니다. 조사가 없는 값은 0원과 구분하며, 집계 기준과 조사 기간을 화면에 표시합니다. 서울시 공식 앱이 아니며 실시간 매장 가격이나 최저가를 보장하지 않습니다.

수집 단계별 데이터 품질 검사와 실패 알림, 웹·Android E2E를 통해 데이터 갱신과 실제 조회 흐름을 확인합니다. 공개 조회 API는 [OpenAPI 명세](https://price-view.vercel.app/api/openapi.json)로도 제공합니다.

## 기술 구성

- **웹·앱:** Next.js, React, TypeScript, Capacitor
- **저장·집계:** PostgreSQL, Drizzle ORM, TypeScript 수집기
- **운영:** GitHub Actions, Neon, Vercel, pnpm workspace
- **검증:** Vitest, Playwright, Android 네이티브 E2E
