export type MessageRole = 'user' | 'assistant' | 'system';

export interface RelatedLesson {
  id: string;
  title: string;
}

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: Date;
  confidence?: number; // 0-1
  suggestions?: string[];
  relatedLessons?: RelatedLesson[];
  relatedTerms?: string[];
  showPracticeButton?: boolean;
  showQuizButton?: boolean;
  isError?: boolean;
}

export interface ConversationSession {
  id: string;
  startedAt: Date;
  messages: ChatMessage[];
}

export interface KnowledgeEntry {
  id: string;
  topic: string;
  keywords: string[];
  shortAnswer: string;
  fullAnswer: string;
  examples?: string[];
  relatedLessons: RelatedLesson[];
  relatedTerms: string[];
  suggestions: string[];
  showPracticeButton: boolean;
  showQuizButton: boolean;
}
