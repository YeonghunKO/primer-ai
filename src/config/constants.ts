export const COLORS = {
  USER_BUBBLE: '#FFE500',
  BOT_BUBBLE: '#FFFFFF',
  CHAT_BG: '#B2C7D9',
  TIMESTAMP: '#6B7280',
} as const;

export const STORAGE_KEYS = {
  CHAT_HISTORY: 'primer-ai-chat-history',
} as const;

export const MAX_MESSAGES_STORED = 100;

export const CHAT_CONFIG = {
  maxTokens: 2048,
  temperature: 0.7,
  topP: 0.95,
} as const;
