export type Page = 'home' | 'create' | 'saved' | 'share' | 'passion' | 'about' | 'login' | 'register' | 'contact';

export type ProverbMode = 'simple' | 'intermediate' | 'philosophical';

export interface ProverbResult {
  id: string;
  proverb: string;
  meaning: string;
  imageUrl: string;
  firestoreId?: string;
}

export interface User {
  id: string;
  username: string;
  email: string;
  passion: string;
}