export enum ViewState {
  LOGIN = 'LOGIN',
  HOME = 'HOME',
  CHALLENGE = 'CHALLENGE',
  PROFILE = 'PROFILE'
}

export enum ChallengeType {
  TRANSLATE_TO_TARGET = 'TRANSLATE_TO_TARGET',
  TRANSLATE_TO_SOURCE = 'TRANSLATE_TO_SOURCE',
  SELECT_MATCH = 'SELECT_MATCH',
  FILL_BLANK = 'FILL_BLANK'
}

export interface Option {
  id: string;
  text: string;
  image?: string;
}

export interface Challenge {
  id: string;
  type: ChallengeType;
  question: string;
  options: Option[];
  correctOptionId: string; // For single select
  correctOrder?: string[]; // For sentence builder
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  isLocked: boolean;
  isCompleted: boolean;
  totalStars: number;
  earnedStars: number;
  color: string;
  icon: string;
}

export interface User {
  streak: number;
  hearts: number;
  gems: number;
  xp: number;
  currentLanguage: string;
}
