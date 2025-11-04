import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '개발의신 - AI 챗봇',
  description: 'Gemini API 기반 소프트웨어 개발 AI 어시스턴트',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
