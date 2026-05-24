import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { fetchWithRetry } from '../api';
import { ApiError, NetworkError } from '../errors';

describe('fetchWithRetry', () => {
    beforeEach(() => {
        vi.useFakeTimers();
    });

    afterEach(() => {
        vi.useRealTimers();
        vi.restoreAllMocks();
    });

    it('should return successful response on first try', async () => {
        global.fetch = vi.fn().mockResolvedValue({
            ok: true,
            status: 200,
        });

        const res = await fetchWithRetry('http://test.com');
        expect(res.ok).toBe(true);
        expect(global.fetch).toHaveBeenCalledTimes(1);
    });

    it('should retry on 500 error and eventually succeed', async () => {
        global.fetch = vi.fn()
            .mockResolvedValueOnce({ ok: false, status: 500 })
            .mockResolvedValueOnce({ ok: true, status: 200 });

        const promise = fetchWithRetry('http://test.com', {}, 3, 10);
        await vi.runAllTimersAsync();
        const res = await promise;

        expect(res.ok).toBe(true);
        expect(global.fetch).toHaveBeenCalledTimes(2);
    });

    it('should throw ApiError after max retries on 500 error', async () => {
        global.fetch = vi.fn().mockResolvedValue({
            ok: false,
            status: 500,
            statusText: 'Internal Server Error'
        });

        const promise = fetchWithRetry('http://test.com', {}, 2, 10);

        await Promise.all([
            promise.catch(() => {}),
            vi.runAllTimersAsync(),
        ]);

        await expect(promise).rejects.toThrow(ApiError);
        expect(global.fetch).toHaveBeenCalledTimes(3); // Initial + 2 retries
    });

    it('should throw ApiError immediately on 404 error without retrying', async () => {
        global.fetch = vi.fn().mockResolvedValue({
            ok: false,
            status: 404,
            statusText: 'Not Found'
        });

        await expect(fetchWithRetry('http://test.com')).rejects.toThrow(ApiError);
        expect(global.fetch).toHaveBeenCalledTimes(1); // No retries for 404
    });

    it('should throw NetworkError on fetch failure', async () => {
        global.fetch = vi.fn().mockRejectedValue(new Error('Failed to fetch'));

        const promise = fetchWithRetry('http://test.com', {}, 1, 10);

        await Promise.all([
            promise.catch(() => {}),
            vi.runAllTimersAsync(),
        ]);

        await expect(promise).rejects.toThrow(NetworkError);
    });
});
