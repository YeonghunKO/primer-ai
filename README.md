# 개발의신 - AI 챗봇

Gemini API를 활용한 소프트웨어 개발 전문 AI 챗봇입니다. 카카오톡 스타일의 UI로 실시간 스트리밍 응답을 제공합니다.

## 주요 기능

- 🤖 **Gemini API 통합**: Google의 최신 AI 모델을 활용한 지능형 대화
- 💬 **카카오톡 스타일 UI**: 친숙한 채팅 인터페이스
- ⚡ **실시간 스트리밍**: 응답이 실시간으로 생성되어 표시
- 📝 **마크다운 지원**: 코드 블록, 테이블, 리스트 등 다양한 마크다운 형식 렌더링
- 💾 **로컬 저장소**: 대화 기록이 브라우저의 localStorage에 자동 저장
- 🎨 **반응형 디자인**: 모바일과 데스크톱 모두 최적화

## 기술 스택

- **Next.js 14** - React 프레임워크
- **TypeScript** - 타입 안전성
- **Tailwind CSS** - 유틸리티 우선 CSS
- **Vercel AI SDK** - AI 통합 및 스트리밍
- **react-markdown** - 마크다운 렌더링
- **react-syntax-highlighter** - 코드 하이라이팅

## 시작하기

### 1. Gemini API 키 발급

1. [Google AI Studio](https://aistudio.google.com/app/apikey)에 접속
2. API 키를 생성
3. 생성된 API 키를 복사

### 2. 환경 변수 설정

프로젝트 루트에 `.env.local` 파일을 생성하고 다음 내용을 추가:

```bash
GOOGLE_GENERATIVE_AI_API_KEY=your_api_key_here
```

### 3. 의존성 설치 및 실행

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

## 프로젝트 구조

```
src/
├── app/
│   ├── api/chat/route.ts      # Gemini API 스트리밍 엔드포인트
│   ├── layout.tsx             # 루트 레이아웃
│   ├── page.tsx               # 메인 페이지
│   └── globals.css            # 글로벌 스타일
├── components/
│   ├── chat/
│   │   ├── ChatContainer.tsx  # 메인 채팅 컨테이너
│   │   ├── ChatInput.tsx      # 메시지 입력
│   │   ├── MessageBubble.tsx  # 메시지 말풍선
│   │   └── MessageList.tsx    # 메시지 목록
│   └── markdown/
│       └── MarkdownRenderer.tsx # 마크다운 렌더러
├── config/
│   ├── constants.ts           # 상수 정의
│   └── system-prompt.ts       # AI 시스템 프롬프트
├── lib/
│   ├── chat-storage.ts        # localStorage 유틸리티
│   └── utils.ts               # 유틸리티 함수
└── types/
    └── chat.ts                # TypeScript 타입 정의
```

## 커스터마이징

### 시스템 프롬프트 변경

`src/config/system-prompt.ts` 파일을 수정하여 AI의 성격과 답변 스타일을 변경할 수 있습니다.

### 색상 테마 변경

`tailwind.config.ts` 파일에서 `kakao-yellow`와 `chat-bg` 색상을 수정하여 테마를 변경할 수 있습니다.

### 저장되는 메시지 개수 제한

`src/config/constants.ts` 파일에서 `MAX_MESSAGES_STORED` 값을 조정할 수 있습니다.

## 빌드 및 배포

```bash
# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm start
```

### Vercel 배포

1. GitHub에 프로젝트를 푸시
2. [Vercel](https://vercel.com)에 로그인
3. 프로젝트 import
4. 환경 변수에 `GOOGLE_GENERATIVE_AI_API_KEY` 추가
5. 배포!

## 라이선스

MIT
