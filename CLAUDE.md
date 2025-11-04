# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A Gemini API-powered AI chatbot with a KakaoTalk-style UI for software development Q&A. Features real-time streaming responses with markdown support, client-side chat history persistence, and no authentication.

## Development Commands

```bash
# Install dependencies
npm install

# Run development server (http://localhost:3000)
npm run dev

# Build for production
npm run build

# Run production server
npm start

# Lint code
npm run lint
```

## Environment Setup

**Required**: Create `.env.local` with your Gemini API key:
```
GOOGLE_GENERATIVE_AI_API_KEY=your_api_key_here
```

Get API key from: https://aistudio.google.com/app/apikey

## Architecture

### API Integration Pattern

The app uses **@google/generative-ai SDK directly** (NOT @ai-sdk/google) for Gemini API calls:

- **Model**: `gemini-flash-latest` (use this exact string)
- **API Route**: `/src/app/api/chat/route.ts` (Edge runtime)
- **Streaming**: Custom implementation using ReadableStream with format `0:${JSON.stringify(text)}\n`
- **Chat History**: Converts Next.js messages format to Gemini format (`role: 'user' | 'model'`)

**Critical**: When modifying Gemini integration, always use the direct SDK approach, not the AI SDK wrapper, as v1beta API has limited model support.

### State Management Flow

1. **ChatContainer.tsx**: Main orchestrator using Vercel AI SDK's `useChat` hook
2. **localStorage**: Auto-saves after each message (max 100 messages via `MAX_MESSAGES_STORED`)
3. **Message Format**:
   ```typescript
   { id: string, role: 'user' | 'assistant', content: string, timestamp: number }
   ```
4. **On mount**: Loads history from localStorage and hydrates `useChat` state

### UI Component Hierarchy

```
ChatContainer (client component)
├── Header (with clear history button)
├── Error Banner (conditional)
├── MessageList
│   └── MessageBubble (per message)
│       └── MarkdownRenderer (for assistant messages)
└── ChatInput (textarea with auto-resize)
```

## Key Configuration Files

### System Prompt
`src/config/system-prompt.ts` - Defines AI assistant personality and behavior. Exported as `SYSTEM_PROMPT` constant.

### Visual Constants
`src/config/constants.ts`:
- `COLORS.USER_BUBBLE`: `#FFE500` (KakaoTalk yellow)
- `COLORS.BOT_BUBBLE`: `#FFFFFF`
- `COLORS.CHAT_BG`: `#B2C7D9`
- `MAX_MESSAGES_STORED`: 100

### Tailwind Theme
`tailwind.config.ts` extends theme with:
- `kakao-yellow`: `#FFE500`
- `chat-bg`: `#B2C7D9`

## Markdown Rendering

`MarkdownRenderer.tsx` uses:
- **react-markdown** with **remark-gfm** for GitHub-flavored markdown
- **react-syntax-highlighter** (vscDarkPlus theme) for code blocks
- Custom component overrides for consistent styling within chat bubbles

## localStorage Implementation

`lib/chat-storage.ts`:
- **Key**: `STORAGE_KEYS.CHAT_HISTORY`
- **Quota handling**: Auto-reduces to 50 messages if quota exceeded
- **Format**: JSON array of Message objects

## Error Handling

- API errors trigger `onError` callback in `useChat`
- Error banner displays with link to API key setup
- User messages persist even if API call fails
- Dismissible error UI

## Styling Patterns

- KakaoTalk-inspired speech bubbles with `rounded-br-sm` (user) / `rounded-bl-sm` (bot) tail effect
- User messages: right-aligned, yellow background
- Bot messages: left-aligned, white background, markdown content
- Avatar circles: 40x40px with role indicator
- Timestamps: relative time format (방금 전, N분 전, etc.) via `formatTime()` utility

## Deployment Notes

- Designed for Vercel deployment
- Set `GOOGLE_GENERATIVE_AI_API_KEY` in environment variables
- Edge runtime enabled for API route (optimal streaming performance)
- No database required - fully client-side history
