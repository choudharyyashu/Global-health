import { useCallback } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { translateText } from './uiText';

/** tx('English text', { name }) returns the text in the chosen language, or the English text if none exists. */
export function useTx() {
  const { currentLang } = useLanguage();
  return useCallback((text, vars) => translateText(currentLang, text, vars), [currentLang]);
}

/** Translates every string inside plain data (arrays and objects), leaving ids and other values alone. */
export function translateData(tx, value) {
  if (typeof value === 'string') return tx(value);
  if (Array.isArray(value)) return value.map((item) => translateData(tx, item));
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, key === 'id' || key === 'key' ? item : translateData(tx, item)]));
  }
  return value;
}
