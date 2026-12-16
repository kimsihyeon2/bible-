# 유아부(0~4세) 종합 학습 자료 · Bible Learning for Kids

> 0~4세 유아부 예배와 가정 학습, 영어 학습을 한곳에서 쓰도록 만든 **커리큘럼 문서 + 인터랙티브 웹 앱** 저장소입니다.

이 저장소에는 두 가지가 함께 들어 있습니다.

1. **학습 자료 (Markdown)** — 예배 챈트·설교·활동, 가정 복습·부모 가이드, 영어 수업·활동 원고와 교사용 체크리스트
2. **웹 애플리케이션 (`index.html`)** — 위 자료를 아이들과 교사가 화면에서 바로 보며 예배 시간에 사용할 수 있는 정적(static) SPA

## 📚 자료 구성

### 1. 예배 자료 (`worship/`)
- **챈트** (`worship/chants/`) — 0~4세 아이들이 따라 부를 수 있는 짧은 찬양의 가사와 멜로디 안내
- **설교 자료** (`worship/sermons/`) — 아이 눈높이에 맞춘 성경 이야기
- **팡팡바이블 활동** (`worship/activities/`) — 설교 후 이어지는 놀이 활동
- **챈트 영상** (`worship/video/`) — 예배 시간에 재생하는 MP4. 영상 교체 방법은 [`VIDEO_UPDATE_GUIDE.md`](VIDEO_UPDATE_GUIDE.md) 참고

### 2. 가정 학습 자료 (`home-learning/`)
- **복습 자료** (`home-learning/review/`) — 이번 주 배운 내용을 집에서 다시 볼 수 있는 자료
- **부모 가이드** (`home-learning/parent-guide/`) — 가정에서 활용하는 방법 안내

### 3. 영어 학습 자료 (`english/`)
- **영어 수업** (`english/lessons/`) — 한글로 배운 내용을 영어 단어·문장으로 다시 익히는 수업안
- **영어 활동** (`english/activities/`) — 영어로 하는 놀이와 활동

### 4. 교사용 자료 (`assets/`)
- **사용 체크리스트** (`assets/checklist.md`) — 주간 준비, 예배 시간, 주차별 학습 목표 체크리스트

## 🌟 웹 앱 기능

`index.html`을 열면 바로 사용할 수 있는 단일 페이지 앱입니다. 빌드 도구나 서버 코드 없이 HTML/CSS/JS만으로 동작합니다.

- **섹션 내비게이션** — 예배 자료 / 가정 학습 / 영어 학습 / 가이드 탭 전환, 모바일 햄버거 메뉴
- **모달 콘텐츠** — 카드의 버튼을 누르면 챈트·설교·활동·복습·부모 가이드·영어 수업·체크리스트 내용이 모달로 열림 (`js/modal.js`의 `contentData`)
- **오디오 플레이어** — 챈트 오디오 재생·일시정지, 진행 바 탐색, 하단 플레이어 (`js/audio.js`)
- **챈트 영상** — `worship/video/`의 영상을 재생하고 전체화면·다시 시도 컨트롤 제공 (`js/video.js`)
- **GSAP 애니메이션** — 로딩 화면, 카드 호버, 모달 전환, 스크롤 트리거 효과 (`js/animations.js`)
- **영어 놀이 모듈** — 단어 카드 클릭, 문장 조립, 단어 매칭/창조 순서 게임의 UI 뼈대 (`js/english-games.js`)
- **알림(토스트)** — 클립보드 복사·동작 피드백 (`styles/notifications.css`)

> 참고: `js/english-games.js`의 게임 시작 함수(`startWordMatchingGame`, `startCreationOrderGame`)는 현재 UI 안내와 시작 애니메이션까지 구현된 뼈대 상태이며, 실제 게임 로직은 아직 자리만 잡혀 있습니다.

## 🚀 실행 방법

정적 파일이므로 서버에 올리거나 로컬 정적 서버로 열면 됩니다.

```bash
# 저장소 루트에서
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000 접속

# 또는
npx serve .
```

`index.html`을 파일로 직접 열어도 대부분 동작하지만, 영상·오디오 상대 경로 때문에 로컬 서버 실행을 권장합니다.

## 📁 폴더 구조

```
bible-/
├── index.html                  # 웹 앱 진입점 (마크업 + 섹션 + 모달/오디오/비디오 UI)
├── styles/
│   ├── main.css                # 레이아웃·테마 (CSS 변수)
│   ├── components.css          # 카드·버튼·모달 등 컴포넌트
│   ├── animations.css          # 키프레임 애니메이션
│   └── notifications.css       # 토스트 알림
├── js/
│   ├── app.js                  # 섹션 전환, 내비게이션, 공통 유틸
│   ├── modal.js                # 모달 + contentData (자료 본문 HTML)
│   ├── audio.js                # 오디오 플레이어
│   ├── video.js                # 챈트 영상 소스 관리·재생
│   ├── animations.js           # GSAP + ScrollTrigger 애니메이션
│   └── english-games.js        # 영어 단어 카드·문장 조립·게임 뼈대
├── worship/                    # 예배 자료 (chants, sermons, activities, video)
├── home-learning/              # 가정 학습 자료 (review, parent-guide)
├── english/                    # 영어 학습 자료 (lessons, activities)
├── assets/checklist.md         # 교사·부모용 체크리스트
├── README-WEB.md               # 웹 앱 상세 문서
└── VIDEO_UPDATE_GUIDE.md       # 챈트 영상 교체 가이드
```

## 🛠 기술 스택

- **HTML5 / CSS3 / 바닐라 JavaScript (ES6+)** — 클래스 기반 컴포넌트(`EnglishGames`, `AudioPlayer`, `VideoManager`, `AnimationManager`)
- **GSAP 3 + ScrollTrigger** (CDN) — 애니메이션
- **Font Awesome 6** (CDN), **Google Fonts** (Noto Sans KR, Fredoka One)
- 빌드·번들러 없음 — 파일을 열면 바로 실행

## ✏️ 콘텐츠 수정·확장

- **자료 본문 수정**: `js/modal.js`의 `contentData` 항목(`chant-01`, `sermon-01`, `activity-01`, `week-01-review`, `parent-guide-01`, `lesson-01`, `english-activity-01`, `checklist`) 또는 같은 내용의 Markdown 파일을 수정합니다.
- **새 자료 추가**: `js/modal.js`의 `contentData`에 새 키를 추가하고, `index.html`에 `onclick="openModal('새-키')"` 버튼을 연결합니다.
- **챈트 영상 교체**: [`VIDEO_UPDATE_GUIDE.md`](VIDEO_UPDATE_GUIDE.md) 절차에 따라 `worship/video/`의 mp4를 교체하고 `js/video.js`의 `videoFiles` 목록을 갱신합니다.
- **색상 테마**: `styles/main.css`의 `:root` CSS 변수(`--primary-color` 등)를 바꿉니다.

## 🎨 디자인 특징

- 0~4세 아동과 교사를 위한 밝고 따뜻한 색감, 큰 터치 영역
- 데스크톱·태블릿·모바일 반응형 레이아웃 (768px 기준 브레이크포인트)
- 키보드 조작 지원: `ESC` 모달 닫기, `Space` 오디오 재생/일시정지

## 📖 관련 문서

- [`README-WEB.md`](README-WEB.md) — 웹 앱 기능·커스터마이징·문제 해결 상세 문서
- [`VIDEO_UPDATE_GUIDE.md`](VIDEO_UPDATE_GUIDE.md) — 챈트 영상 업데이트 방법
- [`assets/checklist.md`](assets/checklist.md) — 교사·부모용 체크리스트

## 🎯 사용 대상

- **연령**: 0~4세 유아
- **장소**: 교회 유아부 예배실, 가정
- **목적**: 신앙 교육, 언어 발달, 전인적 성장

## 📄 라이선스

이 프로젝트는 교회 유아부 사역과 가정 교육을 위해 교육 목적으로 제작되었습니다.

---

# English Overview

**Bible Learning for Kids** is a repository of Korean church curriculum materials (worship chants, sermons, activities, home-learning guides, English lessons) for children aged 0–4, packaged alongside a dependency-free single-page web app (`index.html`) that presents the content in modals with audio/video playback, GSAP animations, and mobile-responsive navigation. No build step: serve the folder with any static file server.
