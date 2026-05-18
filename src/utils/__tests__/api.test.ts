import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { fetchWithRetry } from '../api';
import { ApiError, NetworkError } from '../errors';

// Mock the global fetch
const originalFetch = global.fetch;

describe('fetchWithRetry', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    global.fetch = vi.fn();
    vi.spyOn(console, 'warn').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
    global.fetch = originalFetch;
    vi.useRealTimers();
  });

  it('should return successful response without retrying', async () => {
    const mockResponse = { ok: true, status: 200, json: async () => ({}) } as Response;
    vi.mocked(global.fetch).mockResolvedValueOnce(mockResponse);

    const response = await fetchWithRetry('http://test.com');

    expect(global.fetch).toHaveBeenCalledTimes(1);
    expect(response).toBe(mockResponse);
  });

  it('should throw ApiError without retrying for 404', async () => {
    const mockResponse = { ok: false, status: 404, statusText: 'Not Found' } as Response;
    vi.mocked(global.fetch).mockResolvedValue(mockResponse);

    await expect(fetchWithRetry('http://test.com')).rejects.toThrow(ApiError);
    expect(global.fetch).toHaveBeenCalledTimes(1);
  });

  it('should retry for 500 and then throw ApiError if retries exhausted', async () => {
    const mockResponse = { ok: false, status: 500, statusText: 'Internal Server Error' } as Response;
    vi.mocked(global.fetch).mockResolvedValue(mockResponse);

    const promise = fetchWithRetry('http://test.com', {}, 2, 100);

    // Fast forward through retries
    await Promise.all([
      promise.catch(() => {}),
      vi.runAllTimersAsync()
    ]);

    await expect(promise).rejects.toThrow(ApiError);
    expect(global.fetch).toHaveBeenCalledTimes(3); // Initial + 2 retries
  });

  it('should retry for network error and then throw NetworkError if retries exhausted', async () => {
    const networkError = new TypeError('Failed to fetch');
    vi.mocked(global.fetch).mockRejectedValue(networkError);

    const promise = fetchWithRetry('http://test.com', {}, 1, 100);

    // Fast forward through retries
    await Promise.all([
      promise.catch(() => {}),
      vi.runAllTimersAsync()
    ]);

    await expect(promise).rejects.toThrow(NetworkError);
    expect(global.fetch).toHaveBeenCalledTimes(2); // Initial + 1 retry
  });

  it('should succeed if a retry works after an initial failure', async () => {
    const mockFailResponse = { ok: false, status: 500, statusText: 'Internal Server Error' } as Response;
    const mockSuccessResponse = { ok: true, status: 200 } as Response;

    vi.mocked(global.fetch)
      .mockResolvedValueOnce(mockFailResponse)
      .mockResolvedValueOnce(mockSuccessResponse);

    const promise = fetchWithRetry('http://test.com', {}, 2, 100);

    // Let the first failure process and start the timeout
    await vi.runOnlyPendingTimersAsync();

    const response = await promise;

    expect(response).toBe(mockSuccessResponse);
    expect(global.fetch).toHaveBeenCalledTimes(2);
  });
});
