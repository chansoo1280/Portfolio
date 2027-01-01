# 전체 페이지 Playwright 시각 회귀 검증 (2027-01-01)

## 목적 및 범위

성능 수정으로 콘텐츠·사용 흐름·레이아웃이 변하지 않았는지 실제 독립 정적 export 두 개를 동일 Chromium/OS에서 비교한다. PR 후보 화면을 자동으로 기대 화면으로 채택하지 않는다.

- 각 export의 12개 경로를 파일에서 직접 탐색하여 목록 동등성을 먼저 검증한다. 홈(소개는 홈 앵커), 프로젝트 목록 및 상세 2개, 엔지니어링 목록 및 글 4개, 이력서, 404, 내부 `_not-found`를 390×844 / 820×900 / 1440×900 CSS px, DPR 1로 전체 캡처한다.
- 실제 존재하지 않는 URL 404 3개, 홈 메뉴 5개×3(앵커·포커스·활성 메뉴), 모바일/태블릿 상세 메뉴 6개×2, 글 목차 열기와 첫 번째 목차 이동 4개×2×3, 원본 스크린샷 6개 새 탭 실제 열기, 데스크톱 프로젝트 2개/이력서 인쇄 CSS 3개를 추가한다. 총 99 화면 상태 + 경로 목록 + 비교기 음성 대조군 검사 = 101개 테스트다. OS 인쇄 대화상자 및 다른 브라우저/실기기 비교는 별도다.
- 접근성 트리, 보이는 제목/링크·버튼·이미지 등의 내용·스타일·좌표, 문서 너비/높이, 로컬 요청 실패 및 JS 오류를 검사한다. 전체 페이지의 의미 있는 픽셀 차이는 허용하지 않는다.
- 폰트 로딩·이미지 디코딩·모션 감소를 기다리며, 같은 환경에서 기대/후보 화면을 각각 두 번 캡처해 반복 안정성도 함께 검사한다. 후보와 기대 화면의 DPR/뷰포트/locale/시간대/색상 모드는 동일하다.
- 원본 확대는 실제 새 탭에서, 인쇄는 실제 print media 렌더링에서 비교한다.

## 비교 및 실패 기준

`visual/compare-export.spec.ts` / `visual/pixel-diff.ts`는 기대/실제/픽셀 diff PNG와 내용·좌표·픽셀 통계를 JSON으로 남긴다. 크기가 다른 경우 두 원본 이미지와 치수를 남기고, 실제 픽셀을 좌상단 기준으로 정렬해 추가/누락 영역을 빨강으로 표시한 diff도 만든 뒤 실패한다. 로딩/사용 동선 자체가 실패하면 실제 실패 화면도 저장한다.

- 변경된 이미지가 같은 원본 PNG 경로(파일 SHA256 동일)에서 생긴 WebP 후보인지 확인한다. 렌더링 이미지 경계·스타일·대체 텍스트 및 원본 링크는 보존해야 한다. 그 외 픽셀 변화는 실패다.
- WebP는 비교 영역 평균 RGB 채널 오차 4/255 이하, 채널 차이 32 초과 픽셀 면적 비율 3.5% 이하를 유지한다. 처음 tablet 가격 홈 화면(4.62 / 4.98%)과 desktop 가격 대표·구 비교 이미지가 실패했다. 단순 임계값 완화 대신 해당 갤러리 최소 후보를 420px, 대표 이미지 큰 화면 후보를 840px로 높여 품질을 재측정했다.
- 실제 같은 기준 화면의 A/A 재캡처에서 8비트 1단계 오차 4~10픽셀(최대 채널 차이 1)이 관찰됐다. 화면 전체에서 이러한 양자화 노이즈만 16픽셀 이내로 별도 기록한다. 2채널 레벨 이상 변하거나 16픽셀 초과하면 실패한다(비교기 음성 대조군 검사 포함).
- 같은 원본·스타일·기하의 transform된 이미지에서 소수점 래스터 경계 한 줄만 바깥으로 그려질 수 있다. 홈 390px의 35픽셀, 최대 6채널 수준이 실제 관찰됐다. 해당 이미지의 1px 페인팅 경계만 최대 8채널 수준으로 별도 분류하고, 그 외 의미 있는 non-image 차이는 허용하지 않는다. 주변 UI 전체를 가리는 마스크는 없다. 비교 이미지에서 WebP 차이는 청록색, 위의 별도 정량 분류는 노랑색, 그 밖의 예상하지 못한 픽셀은 빨강색이다.
- 좌표 허용 오차는 0.5 CSS px이지만 화면 크기 차이 및 UI 픽셀 차이는 그대로 실패다. 첫 390px KIYO 상세에서 원본 대비 실제 문서 높이 3849→3850px가 나타났고, WebP 반올림된 종횡비 대신 원본의 정확한 비율과 기존 테두리를 사용해 재검증했다.

## 비교 대상 실제 버전

- 1차 성능 개선 전: `7314af356a92d84a32c98aab6e4bf9e20588f07b` (사용자 승인 출시 정보/프레젠테이션 변경 이후).
- 2차 상세 이미지 성능 개선 전: `fabf1f0ae92ffda47b20b0735c713a2c60ce6975`.
- 후보: 상세 이미지 개선 `abfce5c6` 위 시각 비교에서 발견된 비율/후보 해상도 수정 및 테스트.
- 세 export를 같은 Windows Chromium에서 빌드/검증했다. GitHub PR에서는 동일 Linux 러너에서 base/head를 새로 빌드한다.

## 실제 검증 결과

- 최초 전체 A/B 비교에서 승인된 화면을 제외하지 않고 1차/2차 기준 각각 99개 상태 모두 기하 변화 0 및 허용 범위 외 픽셀 0을 확인했다. 기존 1px 높이 변화(3849→3850)를 원본 정확한 비율로 수정해 모바일 상세 높이는 다시 3849px가 됐다.
- 별도로 같은 화면을 연속 캡처하는 A/A에서 대표 이미지의 일시 미페인트 및 일부 둥근 가장자리 차이를 검출했다. 대표 이미지는 sync decode로 바꾸고 갤러리는 async decode를 유지했으며, 반복 캡처마다 실제 스크롤·decode·폰트·두 프레임 대기를 다시 수행한다. 임계값을 넓히거나 실패 재시도 결과를 자동 채택하지 않았다.
- 1차 기준 및 2차 기준 변경 영향 경로 각각 21/21 PASS(단일 worker 1.7분 / 1.6분), 이전 전체 검증의 나머지 80개 PASS를 합쳐 각 기준 101개 모두 확인했다. 99개 화면 상태의 최대 좌표 오차 0 CSS px, meaningful pixel 차이 0, 이미지 최대 MAE 3.652/255 및 강한 차이 최대 비율 3.446%로 기준 이하이다. 최종 단일 로컬 실행에서 전체 101개를 다시 돌린 것은 아니며 PR CI는 항상 전체 실행한다.
- 데스크톱 홈의 엔지니어링 앵커 이동 시 URL과 포커스는 올바르나, 하단 도달 때문에 활성 메뉴는 연락하기로 표시된다. 두 기준과 후보 모두 동일한 기존 UX이므로 변화로 간주하지 않고 기록했다.
- 전체 기능 E2E 39/39, 정적 빌드 12/12, TypeScript·oxlint, workflow YAML 구문 검사 PASS. Ubuntu GitHub hosted CI는 아직 실행하지 않았다.

## 재현 방법

기준 commit을 별도 worktree에 checkout하고 종속성을 lockfile로 설치한 후 각각 정적 빌드를 만든다. 기존 개발 worktree에 baseline checkout을 하지 않는다.

```powershell
git worktree add --detach ../portfolio-visual-baseline <BASE_SHA>
Push-Location ../portfolio-visual-baseline
npm ci
npm run build
Pop-Location
npm ci
npm run build
npx playwright install chromium
$env:VISUAL_BASELINE_DIR = (Resolve-Path ../portfolio-visual-baseline/out).Path
$env:VISUAL_BASELINE_SHA = '<BASE_SHA>'
$env:VISUAL_CANDIDATE_SHA = (git rev-parse HEAD)
npm run visual
```

`visual-results/`는 기능 E2E 출력과 분리하며 Git에 저장하지 않는다. 실패 원인·expected/actual/diff 및 비교 JSON을 먼저 확인한다. 의도하지 않은 변경은 수정하고, 의도적인 디자인 변경의 차이는 사람이 검토하는 별도 절차를 거치며 기대 이미지를 무조건 덮어쓰지 않는다.

## PR CI

`.github/workflows/ci.yml`의 PR 전용 visual job은 명시된 `head.sha` 및 `base.sha`를 하나의 무료 Ubuntu 러너에서 독립적으로 빌드한다. 같은 Chromium으로 전체 비교하며 실패 시 자동병합하지 않는다. 기존 dev 자동병합은 기존 check와 visual job이 모두 성공하고 검증한 head SHA가 일치해야 실행된다. 변경된 화면만 담은 HTML 갤러리/비교 JSON을 7일 보관하는 GitHub Actions artifact로 업로드한다. 실패 시 전체 진단 자료도 별도 업로드한다. 실제 저장소 보호 설정이나 배포 workflow는 변경하지 않았다.

## PR 변경 화면 전용 보고서

- `portfolio-visual-changes` artifact ZIP을 다운로드하고 `index.html`을 열면 바뀐 화면의 Before / After / Difference 이미지가 나란히 표시된다. 원본 이미지 링크, 뷰포트/상태, 기하 오차, 이미지 품질, 비교 JSON이 제공된다. 원본 크기 그대로 열 수 있다.
- 실제 회귀(regression)와 같은 원본 WebP의 품질 허용 범위 내 차이(codec-only)는 구분한다. 승인한 미세 양자화 및 가장자리 노이즈만 있는 화면은 갤러리에서 제외한다. 변경 없는 정상 PR은 "No meaningful visual changes"와 빈 목록으로 표시한다. 누락된 비교나 실패한 검사는 빈 목록이어도 통과라고 표시하지 않는다.
- Actions 실행 Summary에는 전체/변경/회귀/누락 수, 정확한 base/head SHA, 변경 페이지, 인증된 artifact 링크가 표시된다. 같은 저장소 PR은 별도 최소권한 job이 한 개의 봇 댓글을 갱신한다. 후보 checkout/빌드/스크립트 실행이나 artifact 다운로드는 쓰기 job에서 하지 않는다. 현재 PR의 base/head, 보고서 스키마, artifact ID/실행 ID를 검증한다. fork PR 또는 쓰기 권한이 없는 경우 Actions Summary와 artifact만 제공한다. 새 댓글로 무한히 쌓이지 않는다.
- 기존 자동병합은 검사/시각 검증 성공 시에만 허용하며 댓글 job이 끝난 뒤 검증한 head 및 현재 base를 확인한다. 댓글 권한 부족 자체는 시각 검증 통과/실패를 바꾸지 않는다. 기준 이미지 자동 채택, 실제 저장소 보호 설정, 배포 설정 변경은 없다.
- 로컬 검증: `node --test scripts/visual-gallery.test.mjs` 4/4 PASS (노이즈만 있는 정상 결과, 1px 실패와 허용 이미지 변화 분류, 불완전 결과, 실제 workflow 댓글 로직 mock의 생성/갱신/유효하지 않은 경로·ID/오래된 PR/다른 run/권한 부족/실패 상태).
- 실제 정적 export의 비교 표본 3/3 PASS (route inventory와 KIYO 모바일 상세 및 PNG 원본 팝업). 갤러리는 2개 중 상세 이미지 codec-only 1개만 포함하고, 원본 팝업 1개는 제외했다. 표본 실행이므로 97개 누락으로 명시했다.
- 음성 대조: 별도 정적 export 사본의 KIYO 상세에 빨간 1px border를 삽입한 실제 Playwright 검사에서 문서 높이 3849→3850px, 시각 검증 1개 의도적 FAIL, 나머지 2개 PASS. 회귀 1건만 갤러리에 나타나며 expected.png, actual.png, diff.png(118,790B)를 실제 생성했다. 원본 작업트리는 변경하지 않았고, 합성 SHA cccc…는 이 로컬 음성 대조용이며 실제 Git 커밋이 아니다.
- TypeScript, oxlint, YAML 및 댓글 JS 구문 검사 PASS. 실제 원격 업로드 및 봇 댓글 전송은 GitHub CI 실행 후 확인해야 한다.
