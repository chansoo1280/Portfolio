# 프로젝트 프리뷰 이미지 가이드

정적 GitHub Pages에서 표시 크기에 맞는 WebP를 사용하고, Google Play 그래픽 및 스크린샷 원본 PNG는 공유·확대·인쇄용으로 유지한다.

| 위치 | 현재 표시 폭 | 후보 원본 폭 |
|---|---:|---|
| 홈 프로젝트 축소 스크린샷 | 92–140px | 280/420px |
| 프로젝트 목록 대표 이미지 | PC 최대 약 434px, 좁은 화면 전체 폭 | 420/560/840/1024px |
| 프로젝트 상세 대표 이미지 | 최대 560px | 420/560/840/1024px |
| 프로젝트 상세 스크린샷 | 데스크톱 약 178px, 모바일 2열 최대 약 274px | 280/420/560px 및 고밀도 840px(원본 폭 이하) |
| 공유 미리보기 (OG) | 원본 비율 유지 | 원본 PNG |

현재 대표 이미지는 Google Play 그래픽 1024×500이고, 스크린샷 원본은 KIYO 1080×1920 및 서울물가 780×1386이다. 화면의 가로세로 비율, 캡션, 확대 링크를 유지한다. 360px 미만에서는 갤러리를 1열로 표시한다. WebP 미지원 및 인쇄에서는 원본을 사용한다.

## 파일 위치와 설정

- 이미지 파일: `public/works/<slug>/`에 원본 PNG와 대응하는 WebP를 저장한다.
- `content/projects/NN-<slug>.md`의 frontmatter `image`에는 basePath(/Portfolio)를 제외한 원본 경로를 적는다. `imageWidths`는 생성한 WebP 후보의 실제 폭이며, 새 이미지 크기에 맞춰 갱신한다.

```yaml
image: '/works/kiyo/feature-graphic.png'
imageWidth: 1024
imageHeight: 500
imageWidths: [420, 560, 840, 1024]
```

갤러리에는 원본 PNG 링크와 `picture`의 print 원본, WebP `srcset`, 원본 `img`를 둔다. 원본 링크·대체 텍스트·치수를 유지한다. 배포 전에 다음 명령을 사용해 후보를 다시 생성하고, 원본이 더 작으면 확대 후보를 생성하지 않는다.

```sh
node scripts/generate-project-previews.mjs
npm run build
npx playwright test e2e/detail-images.spec.ts
```

현재 스크립트는 KIYO/서울물가의 원본 PNG만 대상으로 하며 잠금 파일에 포함된 Next.js의 Sharp를 사용한다. 새로운 프로젝트나 원본 폭 변경 시 실제 후보 목록과 frontmatter/갤러리 `srcset`도 함께 수정한다.
시각 회귀 검토 결과, 서울물가 상세의 홈·구별 비교 스크린샷에는 420px 이상의 후보, 큰 화면 대표 이미지에는 840px 이상의 후보를 선택한다. 원본의 정확한 비율을 적용해 WebP 후보 해상도 반올림으로 문서 높이가 변하지 않도록 한다.
