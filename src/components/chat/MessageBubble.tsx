import React from 'react';
import { Message } from '@/types';
import { formatTime, cn } from '@/lib/utils';
import { MarkdownRenderer } from '../markdown/MarkdownRenderer';

interface MessageBubbleProps {
  message: Message;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === 'user';

  return (
    <div
      className={cn(
        'flex gap-2 mb-3 items-end',
        isUser ? 'flex-row-reverse' : 'flex-row'
      )}
    >
      {/* Avatar */}
      <div className="flex-shrink-0">
        <div
          className={cn(
            'w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold text-sm',
            isUser ? 'bg-yellow-500' : 'bg-blue-500'
          )}
        >
          {isUser ? '나' : 'AI'}
        </div>
      </div>

      {/* Message Content */}
      <div className={cn('flex flex-col', isUser ? 'items-end' : 'items-start', 'max-w-[70%]')}>
        <div
          className={cn(
            'rounded-2xl px-4 py-2.5 shadow-sm',
            isUser
              ? 'bg-kakao-yellow text-gray-900 rounded-br-sm'
              : 'bg-white text-gray-900 rounded-bl-sm'
          )}
        >
          {isUser ? (
            <p className="whitespace-pre-wrap break-words leading-relaxed">{message.content}</p>
          ) : (
            <MarkdownRenderer content={message.content} />
          )}
        </div>

        {/* Timestamp */}
        <span className="text-xs text-gray-500 mt-1 px-1">
          {formatTime(message.timestamp)}
        </span>
      </div>
    </div>
  );
}
