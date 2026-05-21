import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { fetchWithRetry } from '../api';
import { ApiError, NetworkError } from '../errors';

describe('fetchWithRetry', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  it('should return response on successful fetch', async () => {
    const mockResponse = new Response('ok', { status: 200 });
    global.fetch = vi.fn().mockResolvedValue(mockResponse);

    const result = await fetchWithRetry('http://example.com');
    expect(result).toBe(mockResponse);
    expect(global.fetch).toHaveBeenCalledTimes(1);
  });

  it('should throw ApiError without retry on 404', async () => {
    const mockResponse = new Response('Not Found', { status: 404 });
    global.fetch = vi.fn().mockResolvedValue(mockResponse);

    await expect(fetchWithRetry('http://example.com')).rejects.toThrow(ApiError);
    expect(global.fetch).toHaveBeenCalledTimes(1);
  });

  it('should retry on 500 error and eventually throw ApiError', async () => {
    const mockResponse = new Response('Internal Server Error', { status: 500 });
    global.fetch = vi.fn().mockResolvedValue(mockResponse);

    // Silence console.warn for tests
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});

    const promise = fetchWithRetry('http://example.com', {}, 2, 100);

    await Promise.all([
      promise.catch(() => {}),
      (async () => {
        // First attempt fails, wait for 100ms
        await vi.runAllTimersAsync();
        // Second attempt fails, wait for 200ms
        await vi.runAllTimersAsync();
      })()
    ]);

    await expect(promise).rejects.toThrow(ApiError);

    // Initial + 2 retries = 3 calls
    expect(global.fetch).toHaveBeenCalledTimes(3);

    warnSpy.mockRestore();
  });

  it('should retry on network error and eventually throw NetworkError', async () => {
    global.fetch = vi.fn().mockRejectedValue(new TypeError('Failed to fetch'));

    // Silence console.warn for tests
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});

    const promise = fetchWithRetry('http://example.com', {}, 2, 100);

    await Promise.all([
      promise.catch(() => {}),
      (async () => {
        // First attempt fails, wait for 100ms
        await vi.runAllTimersAsync();
        // Second attempt fails, wait for 200ms
        await vi.runAllTimersAsync();
      })()
    ]);

    await expect(promise).rejects.toThrow(NetworkError);

    // Initial + 2 retries = 3 calls
    expect(global.fetch).toHaveBeenCalledTimes(3);

    warnSpy.mockRestore();
  });
});
