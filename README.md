# ⛽ 최고의 주유소 플랫폼

실시간 유가 정보와 편의시설을 한눈에 비교할 수 있는 최고의 주유소 플랫폼입니다.

## 🌐 실시간 배포 및 운영 자동화

- **Vercel 프로덕션 배포:**
	- 최신 코드는 Vercel에 자동 배포됩니다.
	- 실제 서비스 URL: [https://fuel-project-05-cnkffvn3c-dongyeol-jungs-projects.vercel.app](https://fuel-project-05-cnkffvn3c-dongyeol-jungs-projects.vercel.app)
	- 로컬에서 직접 배포하려면:
		```bash
		vercel --prod
		```

- **CI/CD 자동화 (GitHub Actions):**
	- `.github/workflows/ci-cd.yml`에서 빌드/테스트/배포가 자동화됩니다.
	- 커밋/푸시 시 자동으로 테스트 및 Vercel 배포가 실행됩니다.

- **환경변수 관리:**
	- Vercel 대시보드 또는 `.env` 파일에서 환경변수 설정 가능
	- 예시: `VITE_API_URL`, `VITE_MAP_KEY` 등

## 🧪 테스트 및 품질 관리

- **테스트 자동화:**
	- Jest, React Testing Library 기반 유닛/통합 테스트
	- 커버리지 확인: `npm run test:coverage`
	- 테스트 자동 실행: `npm run test:watch`

- **접근성 검사:**
	- Axe Core React로 접근성 자동 테스트
	- 주요 컴포넌트/페이지 접근성 보장

## 🛡️ 운영 및 모니터링

- **에러/이벤트 모니터링:**
	- Vercel Analytics 및 GitHub Actions 로그 활용
	- 운영 환경에서 실시간 모니터링 가능


## 🚀 주요 기능

- **실시간 유가 정보**: 주변 주유소의 최신 연료 가격 정보
- **편의시설 검색**: 세차장, 편의점, ATM 등 편의시설 필터링
- **평점 시스템**: 사용자 리뷰 기반 주유소 평점
- **반응형 디자인**: 모바일과 데스크톱 모든 환경에서 최적화
- **부드러운 애니메이션**: Framer Motion을 활용한 직관적인 UI/UX

## 🛠 기술 스택

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **스타일링**: Tailwind CSS + PostCSS
- **애니메이션**: Framer Motion
- **상태관리**: Zustand
- **테스팅**: Jest + React Testing Library
- **접근성**: Axe Core React

## 📦 설치 및 실행

### 필수 조건
- Node.js 18.0.0 이상
- npm 또는 yarn

### 설치
```bash
# 의존성 설치
npm install
```

### 개발 서버 실행
```bash
# 개발 서버 시작 (http://localhost:5173)
npm run dev
```

### 빌드
```bash
# 프로덕션 빌드
npm run build

# 빌드 결과 미리보기
npm run preview
```

### 테스트
```bash
# 테스트 실행
npm run test

# 테스트 파일 변경 감지
npm run test:watch

# 테스트 커버리지 확인
npm run test:coverage
```

## 📁 프로젝트 구조

```
src/
├── components/           # React 컴포넌트
│   ├── GasStationCard.tsx
│   └── SearchBar.tsx
├── store/               # Zustand 상태 관리
│   └── gasStationStore.ts
├── __tests__/           # 테스트 파일
│   └── App.test.tsx
├── App.tsx              # 메인 앱 컴포넌트
├── main.tsx            # 앱 진입점
├── index.css           # 글로벌 스타일
└── vite-env.d.ts       # Vite 타입 정의
```

## 🌟 주요 컴포넌트

### GasStationCard
주유소 정보를 카드 형태로 표시하는 컴포넌트
- 주유소 이름, 주소, 영업상태
- 연료별 가격 정보 (휘발유, 경유)
- 편의시설 목록
- 평점 표시

### SearchBar
주유소 검색을 위한 입력 컴포넌트
- 실시간 검색 기능
- 이름 및 주소 기반 필터링

### GasStationStore (Zustand)
전역 상태 관리를 위한 스토어
- 주유소 목록 관리
- 검색 및 필터링 상태
- 로딩 및 에러 상태

## 🔧 개발 도구

- **ESLint**: 코드 품질 관리
- **PostCSS**: CSS 후처리
- **TypeScript**: 타입 안정성
- **Vite**: 빠른 개발 서버와 빌드

## 📱 반응형 디자인

- **Mobile First**: 모바일 우선 설계
- **Breakpoints**: Tailwind CSS 반응형 유틸리티 활용
- **Touch Friendly**: 터치 기반 인터페이스 최적화

## ♿ 접근성

- **Axe Core**: 접근성 테스트 자동화
- **Semantic HTML**: 의미있는 HTML 구조
- **Keyboard Navigation**: 키보드 네비게이션 지원
- **Screen Reader**: 스크린 리더 호환성

## 🚀 배포

```bash
# 프로덕션 빌드
npm run build

# dist/ 폴더의 파일들을 웹서버에 배포
```

## 📝 라이선스

이 프로젝트는 MIT 라이선스를 따릅니다.

## 👥 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

**Made with ❤️ using React + TypeScript + Vite**