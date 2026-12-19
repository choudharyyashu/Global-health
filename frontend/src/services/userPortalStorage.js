// Health2App - User Portal Persistent Storage Service
// Syncs conversations, saved reports, profile details, and user settings with backend /api/portal/*
import { apiUrl } from '../config/api';

function getPortalHeaders(email, extra = {}) {
  const token = sessionStorage.getItem('globalhealth_auth_token');
  const headers = {
    'x-portal-user': (email || 'user@gmail.com').toLowerCase().trim(),
    ...extra,
  };
  if (token) headers.Authorization = `Bearer ${token}`;
  return headers;
}

const STORAGE_KEYS = {
  CONVERSATIONS: 'globalhealth_conversations_',
  REPORTS: 'globalhealth_reports_',
  PROFILE: 'globalhealth_profile_',
  SETTINGS: 'globalhealth_settings_'
};

const getStorageKey = (prefix, email = 'user@gmail.com') => {
  const clean = (email || 'user@gmail.com').toLowerCase().trim();
  return `${prefix}${clean}`;
};

export const userPortalStorage = {
  async fetchFromBackend(email) {
    const cleanEmail = (email || 'user@gmail.com').toLowerCase().trim();
    try {
      const [convRes, repRes, profRes] = await Promise.all([
        fetch(apiUrl('/api/portal/conversations'), { headers: getPortalHeaders(cleanEmail) }),
        fetch(apiUrl('/api/portal/reports'), { headers: getPortalHeaders(cleanEmail) }),
        fetch(apiUrl('/api/portal/profile'), { headers: getPortalHeaders(cleanEmail) }),
      ]);
      let conversations = null;
      let reports = null;
      if (convRes.ok) {
        const cData = await convRes.json().catch(() => ({}));
        if (cData?.success && Array.isArray(cData.conversations)) {
          conversations = cData.conversations;
          localStorage.setItem(getStorageKey(STORAGE_KEYS.CONVERSATIONS, cleanEmail), JSON.stringify(conversations));
        }
      }
      if (repRes.ok) {
        const rData = await repRes.json().catch(() => ({}));
        if (rData?.success && Array.isArray(rData.reports)) {
          reports = rData.reports;
          localStorage.setItem(getStorageKey(STORAGE_KEYS.REPORTS, cleanEmail), JSON.stringify(reports));
        }
      }
      if (profRes.ok) {
        const pData = await profRes.json().catch(() => ({}));
        if (pData?.success && pData.profile) {
          localStorage.setItem(getStorageKey(STORAGE_KEYS.PROFILE, cleanEmail), JSON.stringify(pData.profile));
        }
        if (pData?.success && pData.settings) {
          localStorage.setItem(getStorageKey(STORAGE_KEYS.SETTINGS, cleanEmail), JSON.stringify(pData.settings));
        }
      }
      return {
        conversations,
        reports,
        ok: convRes.ok && repRes.ok && profRes.ok,
      };
    } catch {
      return { conversations: null, reports: null, ok: false };
    }
  },

  // --- Conversations ---
  getConversations(email) {
    try {
      const data = localStorage.getItem(getStorageKey(STORAGE_KEYS.CONVERSATIONS, email));
      if (!data) return [];
      const parsed = JSON.parse(data);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  },

  saveConversation(email, conversation, onError = null) {
    try {
      const list = this.getConversations(email);
      const existingIdx = list.findIndex(c => c.id === conversation.id);
      let updated;
      if (existingIdx >= 0) {
        updated = [...list];
        updated[existingIdx] = conversation;
      } else {
        updated = [conversation, ...list];
      }
      localStorage.setItem(getStorageKey(STORAGE_KEYS.CONVERSATIONS, email), JSON.stringify(updated));
      fetch(apiUrl('/api/portal/conversations'), {
        method: 'POST',
        headers: getPortalHeaders(email, { 'Content-Type': 'application/json' }),
        body: JSON.stringify({ conversation }),
      })
        .then(async (res) => {
          if (!res.ok) {
            const d = await res.json().catch(() => ({}));
            onError?.(d?.error || `Failed to sync conversation (${res.status}).`);
          }
        })
        .catch(() => {
          onError?.('Unable to reach server to save conversation history.');
        });
      return updated;
    } catch (e) {
      console.warn('Storage save error:', e);
      onError?.('Failed to save conversation.');
      return [];
    }
  },

  deleteConversation(email, conversationId, onError = null) {
    try {
      const list = this.getConversations(email);
      const updated = list.filter(c => c.id !== conversationId);
      localStorage.setItem(getStorageKey(STORAGE_KEYS.CONVERSATIONS, email), JSON.stringify(updated));
      fetch(apiUrl(`/api/portal/conversations/${encodeURIComponent(conversationId)}`), {
        method: 'DELETE',
        headers: getPortalHeaders(email),
      })
        .then(async (res) => {
          if (!res.ok) {
            const d = await res.json().catch(() => ({}));
            onError?.(d?.error || `Failed to delete conversation (${res.status}).`);
          }
        })
        .catch(() => {
          onError?.('Unable to reach server to delete conversation.');
        });
      return updated;
    } catch {
      onError?.('Failed to delete conversation.');
      return [];
    }
  },

  renameConversation(email, conversationId, newTitle, onError = null) {
    try {
      const list = this.getConversations(email);
      const updated = list.map(c => c.id === conversationId ? { ...c, title: newTitle } : c);
      localStorage.setItem(getStorageKey(STORAGE_KEYS.CONVERSATIONS, email), JSON.stringify(updated));
      const target = updated.find(c => c.id === conversationId);
      if (target) {
        fetch(apiUrl('/api/portal/conversations'), {
          method: 'POST',
          headers: getPortalHeaders(email, { 'Content-Type': 'application/json' }),
          body: JSON.stringify({ conversation: target }),
        })
          .then(async (res) => {
            if (!res.ok) {
              const d = await res.json().catch(() => ({}));
              onError?.(d?.error || `Failed to rename conversation (${res.status}).`);
            }
          })
          .catch(() => onError?.('Unable to reach server to rename conversation.'));
      }
      return updated;
    } catch {
      onError?.('Failed to rename conversation.');
      return [];
    }
  },

  // --- Saved Reports ---
  getReports(email) {
    try {
      const data = localStorage.getItem(getStorageKey(STORAGE_KEYS.REPORTS, email));
      if (!data) return [];
      const parsed = JSON.parse(data);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  },

  saveReport(email, report, onError = null) {
    try {
      const list = this.getReports(email);
      const updated = [report, ...list];
      localStorage.setItem(getStorageKey(STORAGE_KEYS.REPORTS, email), JSON.stringify(updated));
      fetch(apiUrl('/api/portal/reports'), {
        method: 'POST',
        headers: getPortalHeaders(email, { 'Content-Type': 'application/json' }),
        body: JSON.stringify({ report }),
      })
        .then(async (res) => {
          if (!res.ok) {
            const d = await res.json().catch(() => ({}));
            onError?.(d?.error || `Failed to save report (${res.status}).`);
          }
        })
        .catch(() => onError?.('Unable to reach server to save report.'));
      return updated;
    } catch (e) {
      console.warn(e);
      onError?.('Failed to save report.');
      return [];
    }
  },

  deleteReport(email, reportId, onError = null) {
    try {
      const list = this.getReports(email);
      const updated = list.filter(r => r.id !== reportId);
      localStorage.setItem(getStorageKey(STORAGE_KEYS.REPORTS, email), JSON.stringify(updated));
      fetch(apiUrl(`/api/portal/reports/${encodeURIComponent(reportId)}`), {
        method: 'DELETE',
        headers: getPortalHeaders(email),
      })
        .then(async (res) => {
          if (!res.ok) {
            const d = await res.json().catch(() => ({}));
            onError?.(d?.error || `Failed to delete report (${res.status}).`);
          }
        })
        .catch(() => onError?.('Unable to reach server to delete report.'));
      return updated;
    } catch {
      onError?.('Failed to delete report.');
      return [];
    }
  },

  // --- Profile ---
  getProfile(email) {
    try {
      const data = localStorage.getItem(getStorageKey(STORAGE_KEYS.PROFILE, email));
      if (data) return JSON.parse(data);
    } catch {}
    return {
      fullName: '',
      email: email || 'user@gmail.com',
      preferredLanguage: 'English',
      emergencyContact: '',
      consentAccepted: false
    };
  },

  saveProfile(email, profileData, onError = null) {
    try {
      localStorage.setItem(getStorageKey(STORAGE_KEYS.PROFILE, email), JSON.stringify(profileData));
      fetch(apiUrl('/api/portal/profile'), {
        method: 'PUT',
        headers: getPortalHeaders(email, { 'Content-Type': 'application/json' }),
        body: JSON.stringify({ profile: profileData, settings: this.getSettings(email) }),
      })
        .then(async (res) => {
          if (!res.ok) {
            const d = await res.json().catch(() => ({}));
            onError?.(d?.error || `Failed to save profile (${res.status}).`);
          }
        })
        .catch(() => {
          onError?.('Unable to reach server to save profile.');
        });
    } catch (e) {
      console.warn(e);
      onError?.('Failed to save profile.');
    }
  },

  async saveProfileAsync(email, profileData) {
    try {
      const res = await fetch(apiUrl('/api/portal/profile'), {
        method: 'PUT',
        headers: getPortalHeaders(email, { 'Content-Type': 'application/json' }),
        body: JSON.stringify({ profile: profileData, settings: this.getSettings(email) }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.success) {
        return { ok: false, error: data?.error || `Failed to save profile (${res.status})` };
      }
      localStorage.setItem(getStorageKey(STORAGE_KEYS.PROFILE, email), JSON.stringify(profileData));
      return { ok: true };
    } catch {
      return { ok: false, error: 'Unable to reach server to save profile.' };
    }
  },

  // --- Settings ---
  getSettings(email) {
    try {
      const data = localStorage.getItem(getStorageKey(STORAGE_KEYS.SETTINGS, email));
      if (data) return JSON.parse(data);
    } catch {}
    return {
      language: 'English',
      responseStyle: 'Simple',
      notificationsEnabled: true,
      voiceSpeed: '1.0x',
      highContrast: false,
      privacyShareConsent: false,
      saveChatHistory: true
    };
  },

  saveSettings(email, settingsData) {
    try {
      localStorage.setItem(getStorageKey(STORAGE_KEYS.SETTINGS, email), JSON.stringify(settingsData));
      fetch(apiUrl('/api/portal/profile'), {
        method: 'PUT',
        headers: getPortalHeaders(email, { 'Content-Type': 'application/json' }),
        body: JSON.stringify({ profile: this.getProfile(email), settings: settingsData }),
      }).catch(() => {});
    } catch (e) {
      console.warn(e);
    }
  }
};
