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
detail:
  intro: '비밀번호뿐 아니라 API 키와 다양한 개인 정보를 메모장처럼 자유롭게 보관하되, 온라인 계정이나 서버를 신뢰하지 않아도 되는 관리 도구로 기획했습니다.'
  platform: 'Android'
  startedYear: '2021'
  renewedYear: '2026'
  role: '기획 · 설계 · 개발 · 출시'
  theme: 'violet'
  features:
    - title: '오프라인 볼트'
      description: 'PIN 잠금, 생체인증, 여러 파일 관리와 암호화 백업·복원'
    - title: '자유로운 정보 기록'
      description: '사용자 정의 템플릿과 필드, 태그·즐겨찾기, 검색·복사'
    - title: 'Android 로그인 연동'
      description: '시스템 자동완성, 비밀번호 생성, 지원 환경의 패스키'
  screenshots:
    - src: '/works/kiyo/phone-01-account-list.png'
      alt: 'KIYO 계정 목록 화면'
      caption: '계정 검색과 분류'
      width: 1080
      height: 1920
      widths: [280, 420, 560, 840]
    - src: '/works/kiyo/phone-02-account-detail.png'
      alt: 'KIYO 계정 상세 화면'
      caption: '필드별 정보 확인과 복사'
      width: 1080
      height: 1920
      widths: [280, 420, 560, 840]
    - src: '/works/kiyo/phone-03-pin-unlock.png'
      alt: 'KIYO PIN 잠금 해제 화면'
      caption: 'PIN으로 볼트 잠금 해제'
      width: 1080
      height: 1920
      widths: [280, 420, 560, 840]
  stories:
    - question: '비밀번호를 보관하려고 또 다른 계정을 만들어야 할까요?'
      answer: '내 정보는 내 기기에만 두기로 했습니다.'
      text: '서버 계정이나 클라우드 동기화를 제공하면 여러 기기에서 편리하게 이용할 수 있지만, 민감한 데이터를 맡길 대상을 하나 더 만드는 셈입니다. 그래서 인터넷 권한을 제거하고, PIN 기반 암호화 볼트와 사용자가 선택한 파일 백업을 기본으로 삼았습니다. 소스 코드도 공개했습니다.'
      screenshot: 2
      visual:
        kind: 'comparison'
        caption: '편의 기능과 데이터 통제 사이의 선택'
        items:
          - label: '온라인 계정·클라우드'
            detail: '기기 간 동기화는 편리하지만 서버에 의존'
          - label: '로컬 볼트'
            detail: '별도 계정 없이 직접 보관 · 백업 및 이전은 파일로'
            chosen: true
    - question: '비밀번호만 저장할 수 있어야 할까요?'
      answer: '메모장의 자유로움은 유지하고, 정보의 형태만 구조화했습니다.'
      text: 'API 키나 계좌 정보는 로그인 계정과 필요한 필드부터 다릅니다. 정보 종류마다 화면을 새로 만들기보다 필드의 이름·타입·순서를 직접 정할 수 있는 템플릿으로 해결했습니다.'
      screenshot: 1
      visual:
        kind: 'examples'
        caption: '같은 정보 구조, 다른 필드 구성 예시'
        items:
          - label: '로그인'
            detail: '아이디 · 비밀번호'
          - label: 'API 키'
            detail: '서비스 · 키 · 시크릿'
          - label: 'Wi-Fi'
            detail: '네트워크 이름 · 비밀번호'
    - question: '오프라인 앱이 다른 앱의 로그인을 어떻게 도울까요?'
      answer: '볼트 보호와 Android 자동완성을 서로 다른 보안 경계로 나눴습니다.'
      text: '다른 앱이 로그인할 때 KIYO 화면은 열려 있지 않을 수 있습니다. 자동완성용 암호화 저장소를 분리하고 Keystore와 인증 정책을 적용해, 사용자가 설정한 범위에서 운영체제와 연결했습니다. 편의 기능 때문에 외부 서버를 도입하지 않았습니다.'
      visual:
        kind: 'flow'
        caption: '자동완성 사용 시 기기 내부의 정보 흐름'
        items:
          - label: 'KIYO 볼트'
            detail: '암호화된 원본'
          - label: '자동완성 저장소'
            detail: '기기 내부 · 별도 암호화'
          - label: 'Android 로그인'
            detail: '인증 후 자동완성'
  relatedArticles: ['trusting-ai-output']
---

# KIYO — 비밀번호 관리자

## 품질 검증

암호화된 볼트는 PIN에서 PBKDF2로 만든 키를 사용해 AES-GCM으로 보호하며 PIN 자체는 저장하지 않습니다. 백업·내보내기는 사용자가 파일로 관리하며, 앱의 서버 전송이나 클라우드 동기화는 없습니다. PIN 분실 시 암호화 볼트의 복구는 지원하지 않습니다.

실제 잠금 해제, 계정·템플릿 편집, 자동완성, 백업·복원 흐름을 웹 E2E와 Android 테스트로 검증합니다. 파일 형식 호환과 잠금·인증 규칙의 회귀도 검사합니다. 지원 범위는 Android 자동완성 API 26 이상, 패스키는 Android 14 이상 주요 브라우저와 지원 앱에 한정됩니다. 테스트는 독립 보안 감사를 의미하지 않습니다.

## 기술 구성

- **화면:** React, TypeScript, Vite, Tailwind CSS, Zustand
- **저장·보안:** Dexie(IndexedDB), Web Crypto, Android SQLCipher·Keystore
- **네이티브 연동:** Capacitor, Kotlin, Android AutofillService
- **검증:** Vitest, Playwright, Robolectric, Espresso
