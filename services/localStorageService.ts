import type { ProverbResult } from '../types';

const getStorageKey = (userId: string) => `savedProverbs_${userId}`;

export const getSavedProverbs = (userId: string): ProverbResult[] => {
  if (!userId) return [];
  try {
    const saved = window.localStorage.getItem(getStorageKey(userId));
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    console.error("Error reading proverbs from localStorage", error);
    return [];
  }
};

export const saveProverb = (proverb: ProverbResult, userId: string): void => {
  if (!userId) return;
  try {
    const proverbs = getSavedProverbs(userId);
    // Avoid duplicates
    if (!proverbs.some(p => p.id === proverb.id)) {
      const updatedProverbs = [...proverbs, proverb];
      window.localStorage.setItem(getStorageKey(userId), JSON.stringify(updatedProverbs));
    }
  } catch (error) {
    console.error("Error saving proverb to localStorage", error);
  }
};

export const deleteProverb = (proverbId: string, userId: string): void => {
  if (!userId) return;
  try {
    const proverbs = getSavedProverbs(userId);
    const updatedProverbs = proverbs.filter(p => p.id !== proverbId);
    window.localStorage.setItem(getStorageKey(userId), JSON.stringify(updatedProverbs));
  } catch (error) {
    console.error("Error deleting proverb from localStorage", error);
  }
};
