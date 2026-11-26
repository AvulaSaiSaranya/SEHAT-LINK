import { en } from './en';
import { kn } from './kn';
import type { Language } from '../types';

export const translations = {
  en,
  kn,
};

export function getTranslation(lang: Language) {
  return translations[lang] || translations.en;
}
