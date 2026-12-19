import { withdrawConsent } from './consent';

const PERSONAL_PREFIXES = [
  ['globalhealth_conversations_', 'chats'],
  ['globalhealth_reports_', 'reports'],
  ['globalhealth_profile_', 'profile'],
  ['globalhealth_settings_', 'settings'],
  ['globalhealth_auth', 'account'],
  ['health2app_ai_consent', 'consent'],
  ['healthorbit_age_verified', 'age'],
];

const read = (key) => {
  const raw = localStorage.getItem(key);
  try {
    return JSON.parse(raw);
  } catch {
    return raw;
  }
};

/** Personal information this app has saved in the browser, grouped for display and export. */
export function listDeviceData() {
  try {
    return Object.keys(localStorage)
      .map((key) => {
        const type = PERSONAL_PREFIXES.find(([prefix]) => key.startsWith(prefix))?.[1];
        return type ? { key, type, value: read(key) } : null;
      })
      .filter(Boolean);
  } catch {
    return [];
  }
}

export function downloadDeviceData() {
  const body = Object.fromEntries(listDeviceData().map(({ key, value }) => [key, value]));
  const url = URL.createObjectURL(new Blob([JSON.stringify(body, null, 2)], { type: 'application/json' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = 'health2app-my-data.json';
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function deleteDeviceData() {
  listDeviceData().forEach(({ key }) => localStorage.removeItem(key));
  withdrawConsent();
}
