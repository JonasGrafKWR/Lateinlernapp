// Shared data models between frontend and backend
// This ensures type safety across the full stack

export interface User {
  id: string;
  email: string;
  passwordHash: string; // Only in backend
  name: string;
  class: string;
  goalLevel: 'befriedigend' | 'gut' | 'sehr gut';
  avatarUrl?: string;
  xp: number;
  level: number;
  streak: number;
  createdAt: Date;
  lastLoginAt: Date;
}

// Public user data (without sensitive fields like passwordHash)
export interface PublicUser {
  id: string;
  email: string;
  name: string;
  class: string;
  goalLevel: 'befriedigend' | 'gut' | 'sehr gut';
  avatarUrl?: string;
  xp: number;
  level: number;
  streak: number;
  createdAt: Date;
  lastLoginAt: Date;
}

export interface VocabItem {
  id: string;
  latin: string;
  german: string;
  wordType: 'noun' | 'verb' | 'adjective' | 'adverb' | 'preposition' | 'conjunction';
  lesson: string;
  book: string;
  chapter: number;
  difficulty: 1 | 2 | 3 | 4 | 5;
  tags: string[];
  // Cosmos DB partition key and metadata
  partitionKey: string; // Usually book name for efficient queries
}

export interface GrammarItem {
  id: string;
  title: string;
  description: string;
  examples: GrammarExample[];
  lesson: string;
  book: string;
  chapter: number;
  difficulty: 1 | 2 | 3 | 4 | 5;
  category: 'case' | 'verb' | 'syntax' | 'participle' | 'subjunctive';
  partitionKey: string;
}

export interface GrammarExample {
  latin: string;
  german: string;
  explanation: string;
}

export interface UserProgress {
  id: string;
  userId: string;
  itemId: string;
  itemType: 'vocab' | 'grammar';
  strength: number; // 0.0 to 1.0
  correctCount: number;
  wrongCount: number;
  lastSeen: Date;
  nextReview: Date;
  isWeak: boolean;
  partitionKey: string; // userId for efficient user queries
}

export interface LearningTask {
  id: string;
  type: 'vocab_latin_to_german' | 'vocab_german_to_latin' | 'grammar_identify' | 'grammar_translate' | 'text_analysis';
  itemId: string;
  itemType: 'vocab' | 'grammar';
  question: string;
  possibleAnswers?: string[];
  correctAnswer: string;
  aiEvaluated: boolean;
}

export interface LearningPlan {
  id: string;
  userId: string;
  type: 'daily' | 'stehgreif' | 'schulaufgabe';
  title: string;
  description: string;
  tasks: LearningTask[];
  estimatedMinutes: number;
  createdAt: Date;
  completedAt?: Date;
  score?: number;
  partitionKey: string; // userId
}

// API Request/Response types
export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
  class: string;
  goalLevel: 'befriedigend' | 'gut' | 'sehr gut';
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: PublicUser;
  token: string;
}

export interface CheckAnswerRequest {
  taskId: string;
  userAnswer: string;
  correctAnswer: string;
  aiEvaluated: boolean;
}

export interface CheckAnswerResponse {
  isCorrect: boolean;
  feedback?: string; // AI-generated feedback
  score: number; // 0-100
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

// Spaced repetition algorithm parameters
export interface SpacedRepetitionData {
  strength: number;
  interval: number; // Days until next review
  easinessFactor: number;
  repetitions: number;
}