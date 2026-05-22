import { describe, it, expect, vi, beforeEach } from 'vitest';
import { fetchWithRetry } from './api';
import { ApiError, NetworkError } from './errors';

describe('fetchWithRetry', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    global.fetch = vi.fn();
    vi.spyOn(console, 'warn').mockImplementation(() => {});
  });

  it('should return response on successful fetch', async () => {
    const mockResponse = new Response('success', { status: 200 });
    (global.fetch as any).mockResolvedValueOnce(mockResponse);

    const res = await fetchWithRetry('http://example.com');
    expect(res).toBe(mockResponse);
    expect(global.fetch).toHaveBeenCalledTimes(1);
  });

  it('should throw ApiError without retry on 404', async () => {
    const mockResponse = new Response('not found', { status: 404 });
    (global.fetch as any).mockResolvedValueOnce(mockResponse);

    await expect(fetchWithRetry('http://example.com')).rejects.toThrow(ApiError);
    expect(global.fetch).toHaveBeenCalledTimes(1);
  });

  it('should retry on 500 and eventually throw ApiError', async () => {
    vi.useFakeTimers();
    const mockResponse = new Response('server error', { status: 500 });
    (global.fetch as any).mockResolvedValue(mockResponse);

    const promise = fetchWithRetry('http://example.com', {}, 2, 10);

    await Promise.all([
      promise.catch(e => {
        expect(e).toBeInstanceOf(ApiError);
      }),
      vi.runAllTimersAsync()
    ]);

    expect(global.fetch).toHaveBeenCalledTimes(3); // Initial + 2 retries

    vi.useRealTimers();
  });

  it('should retry on network failure and eventually throw NetworkError', async () => {
    vi.useFakeTimers();
    (global.fetch as any).mockRejectedValue(new Error('Network failure'));

    const promise = fetchWithRetry('http://example.com', {}, 1, 10);

    await Promise.all([
      promise.catch(e => {
        expect(e).toBeInstanceOf(NetworkError);
      }),
      vi.runAllTimersAsync()
    ]);

    expect(global.fetch).toHaveBeenCalledTimes(2); // Initial + 1 retry

    vi.useRealTimers();
  });
});
