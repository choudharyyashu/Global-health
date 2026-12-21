/**
 * AI-processing consent, stored on this device only.
 * Nothing may be sent to the AI service until hasAiConsent() is true.
 * Bump CONSENT_VERSION whenever the notice text changes so users are asked again.
 */
const KEY = 'health2app_ai_consent';
const HISTORY_KEY = 'health2app_consent_history';
export const CONSENT_VERSION = '1';
export const CONSENT_EVENT = 'health2app:consent-changed';

function appendConsentHistory(entry) {
  try {
    const prev = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
    const list = Array.isArray(prev) ? prev : [];
    const next = [{ ...entry, at: entry.at || new Date().toISOString() }, ...list].slice(0, 20);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
  } catch {
    // ignore storage errors
  }
}

export function getConsentHistory() {
  try {
    const parsed = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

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
    appendConsentHistory({ action: 'given', ...record });
  } catch {
    // Storage blocked: consent cannot be recorded, so AI stays locked.
  }
  notify();
  return hasAiConsent();
}

export function withdrawConsent() {
  const prev = getConsent();
  try {
    localStorage.removeItem(KEY);
    if (prev) {
      appendConsentHistory({
        action: 'withdrawn',
        version: CONSENT_VERSION,
        adult: Boolean(prev.adult),
        processing: false,
        marketing: false,
      });
    }
  } catch {
    // ignore
  }
  notify();
}
