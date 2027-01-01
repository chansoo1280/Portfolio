---
number: '01'
year: '2026'
status: 'Released'
title: 'KIYO — 비밀번호 관리자'
desc: "비밀번호와 로그인 계정을 기기 안에만 암호화해 저장하는 Android 앱입니다.\n네트워크 권한과 클라우드 동기화 없이 PIN으로 만든 키로 볼트를 암호화하고, Android 자동완성과 생체인증을 지원합니다."
tech: ['React', 'TypeScript', 'Capacitor', 'Kotlin']
preview: 'KIYO — 비밀번호 관리자 대표 이미지'
image: '/works/kiyo/feature-graphic.png'
imageWidth: 1024
imageHeight: 500
imageWidths: [420, 560, 840, 1024]
links:
  - label: 'Google Play'
    url: 'https://play.google.com/store/apps/details?id=io.github.chansoo1280.kiyo'
  - label: 'GitHub'
    url: 'https://github.com/chansoo1280/KIYO'
---

# KIYO — 비밀번호 관리자

KIYO는 비밀번호와 로그인 계정을 기기 안에만 저장하는 Android 앱입니다. 서버도, 클라우드 동기화도, 회원 가입도 없습니다. 앱에 네트워크 권한 자체가 없어서 데이터가 기기 밖으로 나갈 경로를 처음부터 막았습니다.

<div class="screenshots">
  <figure><a class="docs-image-link" href="/Portfolio/works/kiyo/phone-01-account-list.png" target="_blank" rel="noopener noreferrer" aria-label="KIYO 계정 목록 화면 원본 보기 (새 탭)"><picture><source media="print" srcset="/Portfolio/works/kiyo/phone-01-account-list.png" /><source type="image/webp" srcset="/Portfolio/works/kiyo/phone-01-account-list-280.webp 280w, /Portfolio/works/kiyo/phone-01-account-list-420.webp 420w, /Portfolio/works/kiyo/phone-01-account-list-560.webp 560w, /Portfolio/works/kiyo/phone-01-account-list-840.webp 840w" sizes="(max-width: 359px) 180px, (max-width: 599px) calc(50vw - 26px), (max-width: 639px) 274px, 178px" /><img src="/Portfolio/works/kiyo/phone-01-account-list.png" alt="KIYO 계정 목록 화면" width="1080" height="1920" style="aspect-ratio: 1080 / 1920" loading="lazy" decoding="async" /></picture><figcaption>KIYO 계정 목록 화면 <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" stroke-linecap="round" stroke-linejoin="round" /></svg></figcaption></a></figure>
  <figure><a class="docs-image-link" href="/Portfolio/works/kiyo/phone-02-account-detail.png" target="_blank" rel="noopener noreferrer" aria-label="KIYO 계정 상세 화면 원본 보기 (새 탭)"><picture><source media="print" srcset="/Portfolio/works/kiyo/phone-02-account-detail.png" /><source type="image/webp" srcset="/Portfolio/works/kiyo/phone-02-account-detail-280.webp 280w, /Portfolio/works/kiyo/phone-02-account-detail-420.webp 420w, /Portfolio/works/kiyo/phone-02-account-detail-560.webp 560w, /Portfolio/works/kiyo/phone-02-account-detail-840.webp 840w" sizes="(max-width: 359px) 180px, (max-width: 599px) calc(50vw - 26px), (max-width: 639px) 274px, 178px" /><img src="/Portfolio/works/kiyo/phone-02-account-detail.png" alt="KIYO 계정 상세 화면" width="1080" height="1920" style="aspect-ratio: 1080 / 1920" loading="lazy" decoding="async" /></picture><figcaption>KIYO 계정 상세 화면 <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" stroke-linecap="round" stroke-linejoin="round" /></svg></figcaption></a></figure>
  <figure><a class="docs-image-link" href="/Portfolio/works/kiyo/phone-03-pin-unlock.png" target="_blank" rel="noopener noreferrer" aria-label="KIYO PIN 잠금 해제 화면 원본 보기 (새 탭)"><picture><source media="print" srcset="/Portfolio/works/kiyo/phone-03-pin-unlock.png" /><source type="image/webp" srcset="/Portfolio/works/kiyo/phone-03-pin-unlock-280.webp 280w, /Portfolio/works/kiyo/phone-03-pin-unlock-420.webp 420w, /Portfolio/works/kiyo/phone-03-pin-unlock-560.webp 560w, /Portfolio/works/kiyo/phone-03-pin-unlock-840.webp 840w" sizes="(max-width: 359px) 180px, (max-width: 599px) calc(50vw - 26px), (max-width: 639px) 274px, 178px" /><img src="/Portfolio/works/kiyo/phone-03-pin-unlock.png" alt="KIYO PIN 잠금 해제 화면" width="1080" height="1920" style="aspect-ratio: 1080 / 1920" loading="lazy" decoding="async" /></picture><figcaption>KIYO PIN 잠금 해제 화면 <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" stroke-linecap="round" stroke-linejoin="round" /></svg></figcaption></a></figure>
</div>

## 주요 기능

- **로컬 암호화 저장:** PBKDF2와 AES-GCM으로 볼트 전체를 암호화해 기기에 저장합니다.
- **여러 볼트:** 볼트 파일을 여러 개 만들고 가져오기, 내보내기, 백업, 복원을 할 수 있습니다.
- **자동완성:** Android AutofillService(API 26 이상)로 앱과 웹 로그인 폼을 채우고, 도메인과 앱 패키지명으로 계정을 찾습니다.
- **패스키:** Android 14 이상에서 주요 브라우저와 지원하는 앱의 패스키를 저장하고 로그인할 수 있습니다. 비밀 키는 암호화된 볼트와 백업에만 보관합니다.
- **생체인증 잠금 해제:** 지문과 얼굴(STRONG 등급)로 볼트를 엽니다.
- **자동 백업:** 사용자가 고른 폴더에 저장할 때마다 암호화된 백업을 남깁니다.
- **그 밖에:** 비밀번호 생성기, 즐겨찾기, 태그, 템플릿, 자동 잠금, 테마와 글꼴 설정

## 보안 설계

- **볼트 키:** PIN에서 PBKDF2-HMAC-SHA256(100,000회, 볼트별 salt)로 AES-GCM 256비트 키를 만듭니다. 키는 메모리에만 두고 PIN은 저장하지 않습니다.
- **내보내기와 자동 백업:** 별도 비밀번호로 한 번 더 암호화합니다(PBKDF2 600,000회). 자동 백업용 키는 Android Keystore로 감싸 기기에만 보관합니다.
- **Android Keystore:** 자동완성용 키와 생체인증용 키를 분리했습니다.
- **클립보드와 화면:** 복사한 값은 30초 뒤나 잠글 때 지우고, `FLAG_SECURE`로 스크린샷과 최근 앱 썸네일을 막습니다.
- **백업 제외:** Android 자동 백업과 기기 간 이전에서 앱 데이터를 제외합니다.

## 기술 스택

| 영역 | 기술 |
| --- | --- |
| 프론트엔드 | React 19, TypeScript, Vite, Tailwind CSS 4, Zustand 5, React Router 7 |
| 네이티브 브리지 | Capacitor 8 (Android) |
| 로컬 저장 | Dexie.js (IndexedDB), 볼트 전체를 암호화한 JSON |
| 암호화 | Web Crypto API (PBKDF2, AES-GCM) |
| Android 네이티브 | Kotlin, AutofillService, Android Keystore |
| 테스트 | Vitest, Playwright, Robolectric, Espresso, Stryker(뮤테이션 테스트) |

웹 기술로 화면을 만들고, 자동완성과 Keystore처럼 웹에서 할 수 없는 부분은 Kotlin 네이티브 코드로 구현해 Capacitor 브리지로 연결했습니다. 단위 테스트부터 웹 E2E, Android 계측 테스트, 뮤테이션 테스트까지 갖춰 보안 로직의 회귀를 막고 있습니다.
