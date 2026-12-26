const rawBaseUrl = (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? '';
const API_BASE_URL = rawBaseUrl.replace(/\/+$/, '');

/**
 * Resolves API endpoint paths cleanly for both web (relative /api/*)
 * and standalone Capacitor Android APKs (VITE_API_BASE_URL + /api/*).
 */
export function apiUrl(path: string): string {
  return `${API_BASE_URL}${path}`;
}
