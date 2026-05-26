import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { fetchWithRetry } from '../api';
import { ApiError, NetworkError } from '../errors';

// Mock the global fetch
const originalFetch = global.fetch;

describe('fetchWithRetry', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    global.fetch = originalFetch;
    vi.restoreAllMocks();
  });

  it('should return successful response on first attempt', async () => {
    const mockResponse = { ok: true, status: 200 } as Response;
    global.fetch = vi.fn().mockResolvedValue(mockResponse);

    const promise = fetchWithRetry('https://example.com');
    await vi.runAllTimersAsync();
    const result = await promise;

    expect(result).toBe(mockResponse);
    expect(global.fetch).toHaveBeenCalledTimes(1);
  });

  it('should throw ApiError for non-retryable status codes (e.g. 404)', async () => {
    const mockResponse = { ok: false, status: 404 } as Response;
    global.fetch = vi.fn().mockResolvedValue(mockResponse);

    const promise = fetchWithRetry('https://example.com');
    await Promise.all([promise.catch(() => {}), vi.runAllTimersAsync()]);

    await expect(promise).rejects.toThrow(ApiError);
    expect(global.fetch).toHaveBeenCalledTimes(1);
  });

  it('should retry on 500 status code and succeed', async () => {
    const mockFailResponse = { ok: false, status: 500 } as Response;
    const mockSuccessResponse = { ok: true, status: 200 } as Response;

    global.fetch = vi.fn()
      .mockResolvedValueOnce(mockFailResponse)
      .mockResolvedValueOnce(mockSuccessResponse);

    const promise = fetchWithRetry('https://example.com');
    await Promise.all([promise.catch(() => {}), vi.runAllTimersAsync()]);
    const result = await promise;

    expect(result).toBe(mockSuccessResponse);
    expect(global.fetch).toHaveBeenCalledTimes(2);
  });

  it('should throw ApiError after max retries for 500 status code', async () => {
    const mockFailResponse = { ok: false, status: 500 } as Response;

    global.fetch = vi.fn().mockResolvedValue(mockFailResponse);

    const promise = fetchWithRetry('https://example.com', {}, 2, 10);

    // Process all timers for retries
    await Promise.all([promise.catch(() => {}), vi.runAllTimersAsync()]);

    await expect(promise).rejects.toThrow(ApiError);
    expect(global.fetch).toHaveBeenCalledTimes(3); // 1 initial + 2 retries
  });

  it('should retry on network failure and throw NetworkError if still failing', async () => {
    global.fetch = vi.fn().mockRejectedValue(new Error('Network failure'));

    const promise = fetchWithRetry('https://example.com', {}, 1, 10);

    await Promise.all([promise.catch(() => {}), vi.runAllTimersAsync()]);

    await expect(promise).rejects.toThrow(NetworkError);
    expect(global.fetch).toHaveBeenCalledTimes(2); // 1 initial + 1 retry
  });
});
