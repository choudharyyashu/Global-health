const rawBaseUrl = (import.meta.env.VITE_API_URL || '').trim().replace(/\/+$/, '');

// Frontend-only UI demo mode when no external backend URL is configured.
// Set VITE_API_URL (or flip this to false) to reconnect the live backend.
export const DEMO_FRONTEND_ONLY = !rawBaseUrl;

function installFrontendOnlyApiInterceptor() {
  if (typeof window === 'undefined' || !DEMO_FRONTEND_ONLY || window.__h2aApiInterceptorInstalled) {
    return;
  }
  window.__h2aApiInterceptorInstalled = true;
  const nativeFetch = window.fetch.bind(window);

  const jsonResponse = (payload, status = 200) =>
    Promise.resolve(
      new Response(JSON.stringify(payload), {
        status,
        headers: { 'Content-Type': 'application/json' },
      })
    );

  window.fetch = async (input, init = {}) => {
    const urlStr = typeof input === 'string' ? input : input?.url || '';
    if (!urlStr.startsWith('/api/')) {
      return nativeFetch(input, init);
    }

    const path = urlStr.split('?')[0];
    const method = String(init?.method || (typeof input === 'object' && input?.method) || 'GET').toUpperCase();

    if (path === '/api/auth/login' && method === 'POST') {
      try {
        const body = JSON.parse(init?.body || '{}');
        const email = String(body.email || '').trim().toLowerCase();
        const pass = String(body.password || '').trim();
        if (email === 'admin@gmail.com' && pass === '12345678') {
          return jsonResponse({
            success: true,
            user: { id: 'demo-admin', name: 'Dr. Pratap Madhukar', email: 'admin@gmail.com', role: 'admin' },
          });
        }
        if (email === 'demo@health2app.com' && pass === 'DemoUser@123') {
          return jsonResponse({
            success: true,
            user: { id: 'demo-patient', name: 'Demo Patient', email: 'demo@health2app.com', role: 'user' },
          });
        }
      } catch {
        // ignore JSON parse errors
      }
      return jsonResponse({
        success: false,
        error: 'Backend is disconnected in UI preview mode. Please use Demo Patient Login or Demo Admin Login.',
      });
    }

    if (path.startsWith('/api/auth/') || path.startsWith('/api/real-auth/')) {
      return jsonResponse({ success: false, user: null });
    }

    if (path === '/api/categories') {
      return jsonResponse({ success: false });
    }

    if (path.startsWith('/api/portal/')) {
      return jsonResponse({ success: false, conversations: [], reports: [], profile: null });
    }

    if (path.startsWith('/api/chat')) {
      return jsonResponse({
        success: false,
        error: 'Backend AI service is disconnected in UI preview mode.',
      });
    }

    // Admin / telemetry / feedback / documents / settings endpoints in UI preview mode
    return jsonResponse({
      success: true,
      documents: [],
      users: [],
      activities: [],
      feedback: [],
      categories: [],
    });
  };
}

installFrontendOnlyApiInterceptor();

/**
 * Resolves an API path against VITE_API_URL when configured,
 * falling back to relative paths for local Vite proxy / same-origin hosting.
 */
export function apiUrl(path) {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return rawBaseUrl ? `${rawBaseUrl}${normalizedPath}` : normalizedPath;
}
