import { ApiError, NetworkError } from './errors';

/**
 * Enhanced fetch with retry logic and exponential backoff
 */
export async function fetchWithRetry(url: string, options: RequestInit = {}, retries = 3, backoff = 500): Promise<Response> {
  try {
    const res = await fetch(url, options);
    // Retry on server errors (5xx) or rate limits (429)
    if (!res.ok) {
        if ((res.status >= 500 || res.status === 429) && retries > 0) {
            console.warn(`Request failed with status ${res.status}. Retrying in ${backoff}ms... (${retries} attempts left)`);
            await new Promise(r => setTimeout(r, backoff));
            return fetchWithRetry(url, options, retries - 1, backoff * 2);
        }
        throw new ApiError(res.status, `Request failed with status: ${res.status} ${res.statusText}`);
    }
    return res;
  } catch (err) {
    // Retry on network errors
    if (err instanceof TypeError && err.message === 'Failed to fetch' || err instanceof NetworkError) {
        if (retries > 0) {
            console.warn(`Request failed with network error. Retrying in ${backoff}ms... (${retries} attempts left)`, err);
            await new Promise(r => setTimeout(r, backoff));
            return fetchWithRetry(url, options, retries - 1, backoff * 2);
        }
        throw new NetworkError(err instanceof Error ? err.message : 'Network failure');
    }
    throw err;
  }
}
