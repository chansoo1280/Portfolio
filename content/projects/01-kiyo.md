---
number: '01'
year: '2026'
status: 'In Progress'
title: 'KIYO — Offline Password Manager'
desc: '개인정보 보호를 중심으로 설계한 Android 비밀번호 관리 애플리케이션입니다. 로컬 우선 오프라인 동작과 암호화된 볼트 저장을 지원합니다.'
tech: ['React', 'TypeScript', 'Capacitor', 'SQLCipher']
preview: 'KIYO 앱 프리뷰 (실제 화면 / 동작 영상 / 아키텍처 다이어그램)'
caseStudy: '#'
---

# KIYO — 오프라인 비밀번호 관리자

KIYO는 개인정보 보호를 최우선으로 설계한 Android 비밀번호 관리 애플리케이션입니다.

## 주요 기능

- **로컬 우선 (Local-First):** 모든 데이터는 기기 내에 로컬로 저장되며, 네트워크 연결 없이도 사용할 수 있습니다.
- **암호화된 볼트 저장:** SQLCipher를 사용해 비밀번호 볼트를 암호화하여 저장합니다.
- **오프라인 동작:** 서버 의존성 없이 완전한 오프라인 환경에서 동작합니다.

## 기술 스택

React, TypeScript, Capacitor, SQLCipher를 기반으로 구축되었으며, Android 네이티브 브리지를 통해 기기 수준의 보안 기능을 활용합니다.
