import { Message } from '@/types';
import { STORAGE_KEYS, MAX_MESSAGES_STORED } from '@/config/constants';

export function saveMessages(messages: Message[]): void {
  try {
    // Keep only the last MAX_MESSAGES_STORED messages
    const messagesToStore = messages.slice(-MAX_MESSAGES_STORED);
    localStorage.setItem(STORAGE_KEYS.CHAT_HISTORY, JSON.stringify(messagesToStore));
  } catch (error) {
    console.error('Failed to save messages to localStorage:', error);
    // If quota exceeded, try removing old messages
    if (error instanceof DOMException && error.name === 'QuotaExceededError') {
      try {
        const reducedMessages = messages.slice(-Math.floor(MAX_MESSAGES_STORED / 2));
        localStorage.setItem(STORAGE_KEYS.CHAT_HISTORY, JSON.stringify(reducedMessages));
      } catch (retryError) {
        console.error('Failed to save reduced messages:', retryError);
      }
    }
  }
}

export function loadMessages(): Message[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.CHAT_HISTORY);
    if (!stored) return [];

    const messages = JSON.parse(stored);
    return Array.isArray(messages) ? messages : [];
  } catch (error) {
    console.error('Failed to load messages from localStorage:', error);
    return [];
  }
}

export function clearMessages(): void {
  try {
    localStorage.removeItem(STORAGE_KEYS.CHAT_HISTORY);
  } catch (error) {
    console.error('Failed to clear messages from localStorage:', error);
  }
}
