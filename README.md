## BlogAI

Next.js(App Router) 기반 블로그 콘텐츠 자동화 도구.

### 🚀 빠른 시작

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:3000` 접속.

### 🔑 환경 변수

프로젝트 루트에 `.env.local` 파일을 만들고 다음을 추가:

```
GOOGLE_API_KEY=your_api_key
```

### 📂 주요 경로

- 랜딩/내비: `app/layout.tsx`, `app/page.tsx`, `components/Nav.tsx`
- Gemini 유틸: `lib/gemini.ts`
- API 라우트: `app/api/*/route.ts`
- 기능 페이지: `app/image`, `app/rewrite`, `app/titles`, `app/seo`, `app/tags`

### 🧩 스크립트

- 개발: `npm run dev`
- 빌드: `npm run build`
- 시작: `npm run start`
- 린트: `npm run lint`
# blogai
