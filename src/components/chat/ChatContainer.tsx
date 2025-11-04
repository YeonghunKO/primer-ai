'use client';

import React, { useState } from 'react';
import { useChat } from 'ai/react';
import { MessageList } from './MessageList';
import { ChatInput } from './ChatInput';
import { Message as ChatMessage } from '@/types';
import { saveMessages, loadMessages, clearMessages } from '@/lib/chat-storage';

export function ChatContainer() {
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const { messages, handleInputChange, handleSubmit, isLoading, setMessages } = useChat({
    api: '/api/chat',
    onError: (error) => {
      console.error('Chat error:', error);
      setErrorMessage(
        'API 키가 설정되지 않았거나 오류가 발생했습니다. .env.local 파일에 GOOGLE_GENERATIVE_AI_API_KEY를 설정해주세요.'
      );
    },
    onFinish: () => {
      setErrorMessage(null);
    },
  });

  // Save messages to localStorage whenever messages change
  React.useEffect(() => {
    if (messages.length > 0) {
      const chatMessages: ChatMessage[] = messages.map((msg) => ({
        id: msg.id,
        role: msg.role as 'user' | 'assistant',
        content: msg.content,
        timestamp: Date.now(),
      }));
      saveMessages(chatMessages);
    }
  }, [messages]);

  // Load messages from localStorage on mount
  React.useEffect(() => {
    const savedMessages = loadMessages();
    if (savedMessages.length > 0) {
      setMessages(
        savedMessages.map((msg) => ({
          id: msg.id,
          role: msg.role,
          content: msg.content,
        }))
      );
    }
  }, [setMessages]);

  const handleSend = (messageText: string) => {
    setErrorMessage(null);
    handleInputChange({
      target: { value: messageText },
    } as React.ChangeEvent<HTMLInputElement>);

    setTimeout(() => {
      handleSubmit({
        preventDefault: () => {},
      } as React.FormEvent);
    }, 0);
  };

  const handleClearHistory = () => {
    if (confirm('대화 기록을 모두 삭제하시겠습니까?')) {
      clearMessages();
      setMessages([]);
    }
  };

  const chatMessages: ChatMessage[] = messages.map((msg) => ({
    id: msg.id,
    role: msg.role as 'user' | 'assistant',
    content: msg.content,
    timestamp: Date.now(),
  }));

  return (
    <div className="flex flex-col h-screen bg-chat-bg">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <span className="text-white text-xl font-bold">AI</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">개발의신</h1>
              <p className="text-sm text-gray-500">소프트웨어 개발 AI 어시스턴트</p>
            </div>
          </div>
          {messages.length > 0 && (
            <button
              onClick={handleClearHistory}
              className="text-sm text-gray-600 hover:text-red-600 transition-colors px-3 py-1.5 rounded-lg hover:bg-gray-100"
            >
              기록 삭제
            </button>
          )}
        </div>
      </header>

      {/* Error Message */}
      {errorMessage && (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 mx-4 mt-4">
          <div className="flex items-start">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-500" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-red-700">{errorMessage}</p>
              <p className="text-xs text-red-600 mt-1">
                <a
                  href="https://aistudio.google.com/app/apikey"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-red-800"
                >
                  여기에서 API 키 발급받기 →
                </a>
              </p>
            </div>
            <button
              onClick={() => setErrorMessage(null)}
              className="ml-auto flex-shrink-0 text-red-500 hover:text-red-700"
            >
              <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* Messages */}
      <MessageList messages={chatMessages} isLoading={isLoading} />

      {/* Input */}
      <ChatInput onSend={handleSend} disabled={isLoading} />
    </div>
  );
}
