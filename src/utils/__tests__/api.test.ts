import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { fetchWithRetry } from '../api';
import { ApiError, NetworkError } from '../errors';

// Mock the global fetch
const originalFetch = global.fetch;

describe('fetchWithRetry', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    global.fetch = vi.fn();
    // Prevent console.warn and console.error from cluttering the test output
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
    global.fetch = originalFetch;
  });

  it('should return successful response on first try', async () => {
    const mockResponse = new Response('OK', { status: 200 });
    (global.fetch as any).mockResolvedValueOnce(mockResponse);

    const promise = fetchWithRetry('https://example.com');

    // Fast forward any timers if they exist
    await vi.runAllTimersAsync();

    const res = await promise;
    expect(res).toBe(mockResponse);
    expect(global.fetch).toHaveBeenCalledTimes(1);
  });

  it('should retry on 5xx errors and eventually succeed', async () => {
    const errorResponse = new Response('Server Error', { status: 500 });
    const successResponse = new Response('OK', { status: 200 });

    (global.fetch as any)
      .mockResolvedValueOnce(errorResponse)
      .mockResolvedValueOnce(successResponse);

    const promise = fetchWithRetry('https://example.com', {}, 1, 100);

    // Wait for the delay inside fetchWithRetry
    await vi.runAllTimersAsync();

    const res = await promise;
    expect(res).toBe(successResponse);
    expect(global.fetch).toHaveBeenCalledTimes(2);
  });

  it('should throw ApiError after retries are exhausted for 5xx errors', async () => {
    const errorResponse = new Response('Server Error', { status: 500, statusText: 'Internal Server Error' });

    (global.fetch as any).mockResolvedValue(errorResponse);

    const promise = fetchWithRetry('https://example.com', {}, 2, 100);

    // Exhaust all timers (2 retries)
    await Promise.all([
      promise.catch(() => {}), // Handle rejection to prevent unhandled promise
      vi.runAllTimersAsync()
    ]);

    await expect(promise).rejects.toThrow(ApiError);
    await expect(promise).rejects.toMatchObject({
      status: 500,
      statusText: 'Internal Server Error'
    });

    expect(global.fetch).toHaveBeenCalledTimes(3); // 1 initial + 2 retries
  });

  it('should throw ApiError immediately for 4xx errors other than 429', async () => {
    const errorResponse = new Response('Not Found', { status: 404, statusText: 'Not Found' });

    (global.fetch as any).mockResolvedValueOnce(errorResponse);

    const promise = fetchWithRetry('https://example.com', {}, 2, 100);

    // Prevent unhandled promise rejection while advancing timers
    promise.catch(() => {});
    await vi.runAllTimersAsync();

    await expect(promise).rejects.toThrow(ApiError);
    await expect(promise).rejects.toMatchObject({
      status: 404,
      statusText: 'Not Found'
    });

    // Should NOT retry on 404
    expect(global.fetch).toHaveBeenCalledTimes(1);
  });

  it('should retry on network error and eventually throw NetworkError if retries exhausted', async () => {
    const networkError = new Error('Failed to fetch');
    (global.fetch as any).mockRejectedValue(networkError);

    const promise = fetchWithRetry('https://example.com', {}, 2, 100);

    // Exhaust all timers (2 retries)
    await Promise.all([
      promise.catch(() => {}),
      vi.runAllTimersAsync()
    ]);

    await expect(promise).rejects.toThrow(NetworkError);
    await expect(promise).rejects.toMatchObject({
      message: 'Failed to fetch'
    });

    expect(global.fetch).toHaveBeenCalledTimes(3); // 1 initial + 2 retries
  });
});
