export interface Subscriber {
  id: number;
  telegramId: string;
  username: string;
  firstName: string;
  joinedAt: string;
  receivedMessages: number;
}

export interface BroadcastMessage {
  id: number;
  type: 'password' | 'announcement' | 'custom';
  content: string;
  sentAt: string;
  sentTo: number;
  emoji?: string;
}

export interface BotSettings {
  botName: string;
  brandChannel: string;
  welcomeText: string;
  passwordText: string;
  currentPassword: string | null;
  dropActive: boolean;
}

export type TabType = 'dashboard' | 'subscribers' | 'broadcast' | 'bot' | 'preview' | 'setup';
