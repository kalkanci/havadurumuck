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

        // If it's a 4xx error (other than 429) or retries are exhausted, throw ApiError
        throw new ApiError(
          res.status,
          res.statusText,
          `API request failed with status ${res.status}`
        );
    }
    return res;
  } catch (err) {
    // If it's already an ApiError, we just rethrow it instead of retrying as a network error
    if (err instanceof ApiError) {
      throw err;
    }

    // Retry on network errors
    if (retries > 0) {
        console.warn(`Request failed with network error. Retrying in ${backoff}ms... (${retries} attempts left)`, err);
        await new Promise(r => setTimeout(r, backoff));
        return fetchWithRetry(url, options, retries - 1, backoff * 2);
    }

    throw new NetworkError(err instanceof Error ? err.message : 'Network failure or timeout.');
  }
}
