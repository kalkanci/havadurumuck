import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { fetchWithRetry } from '../api';
import { ApiError, NetworkError } from '../errors';

describe('fetchWithRetry', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it('should return response on success', async () => {
    const mockResponse = new Response(JSON.stringify({ data: 'test' }), {
      status: 200,
      headers: { 'Content-type': 'application/json' }
    });
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(mockResponse));

    const res = await fetchWithRetry('https://example.com');
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.data).toBe('test');
  });

  it('should throw ApiError on non-retryable status codes (e.g. 404)', async () => {
    const mockResponse = new Response(null, { status: 404 });
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(mockResponse));

    await expect(fetchWithRetry('https://example.com')).rejects.toThrowError(ApiError);
    await expect(fetchWithRetry('https://example.com')).rejects.toThrowError('API request failed with status 404');
  });

  it('should retry on 500 status and throw ApiError if retries run out', async () => {
    const mockResponse = new Response(null, { status: 500 });
    const fetchStub = vi.fn().mockResolvedValue(mockResponse);
    vi.stubGlobal('fetch', fetchStub);

    const fetchPromise = fetchWithRetry('https://example.com', {}, 2, 100);

    // Fast-forward timers for retries
    Promise.resolve().then(() => vi.runAllTimersAsync());

    await expect(fetchPromise).rejects.toThrowError(ApiError);
    expect(fetchStub).toHaveBeenCalledTimes(3); // 1 initial + 2 retries
  });

  it('should throw NetworkError on fetch rejection', async () => {
    const fetchStub = vi.fn().mockRejectedValue(new Error('Network disconnected'));
    vi.stubGlobal('fetch', fetchStub);

    const fetchPromise = fetchWithRetry('https://example.com', {}, 1, 100);

    Promise.resolve().then(() => vi.runAllTimersAsync());

    await expect(fetchPromise).rejects.toThrowError(NetworkError);
    await expect(fetchPromise).rejects.toThrowError('Network disconnected');
    expect(fetchStub).toHaveBeenCalledTimes(2); // 1 initial + 1 retry
  });
});
