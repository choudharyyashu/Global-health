/**
 * AI-processing consent, stored on this device only.
 * Nothing may be sent to the AI service until hasAiConsent() is true.
 * Bump CONSENT_VERSION whenever the notice text changes so users are asked again.
 */
const KEY = 'health2app_ai_consent';
export const CONSENT_VERSION = '1';
export const CONSENT_EVENT = 'health2app:consent-changed';

const notify = () => {
  if (typeof window !== 'undefined') window.dispatchEvent(new Event(CONSENT_EVENT));
};

const AGE_KEY = 'healthorbit_age_verified';

/** 'adult' | 'under18' | null. Self-declared only: the app does not verify age. */
export function getAgeOption() {
  try {
    return JSON.parse(localStorage.getItem(AGE_KEY) || 'null')?.option || null;
  } catch {
    return null;
  }
}

export function saveAgeOption(option) {
  try {
    localStorage.setItem(AGE_KEY, JSON.stringify({ option, timestamp: new Date().toISOString() }));
  } catch {
    // ignore
  }
  if (option === 'under18') withdrawConsent();
}

export function getConsent() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
    return saved && saved.version === CONSENT_VERSION ? saved : null;
  } catch {
    return null;
  }
}

export function hasAiConsent() {
  const c = getConsent();
  return Boolean(getAgeOption() !== 'under18' && c && c.adult === true && c.processing === true);
}

export function saveConsent({ adult, processing, marketing }) {
  const record = {
    version: CONSENT_VERSION,
    adult: adult === true,
    processing: processing === true,
    marketing: marketing === true,
    at: new Date().toISOString(),
  };
  try {
    localStorage.setItem(KEY, JSON.stringify(record));
  } catch {
    // Storage blocked: consent cannot be recorded, so AI stays locked.
  }
  notify();
  return hasAiConsent();
}

export function withdrawConsent() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // ignore
  }
  notify();
}
