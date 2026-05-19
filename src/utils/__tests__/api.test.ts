import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { fetchWithRetry } from '../api';
import { ApiError, NetworkError } from '../errors';

// Mock the global fetch
const globalFetchMock = vi.fn();
global.fetch = globalFetchMock;

describe('api.ts - fetchWithRetry', () => {
    beforeEach(() => {
        globalFetchMock.mockReset();
        vi.useFakeTimers();
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    it('should return successful response immediately', async () => {
        const mockResponse = new Response(JSON.stringify({ data: 'ok' }), { status: 200, statusText: 'OK' });
        globalFetchMock.mockResolvedValueOnce(mockResponse);

        const res = await fetchWithRetry('http://test.com');
        expect(res.ok).toBe(true);
        expect(globalFetchMock).toHaveBeenCalledTimes(1);
    });

    it('should throw ApiError without retry for client errors (4xx other than 429)', async () => {
        const mockResponse = new Response(null, { status: 404, statusText: 'Not Found' });
        globalFetchMock.mockResolvedValueOnce(mockResponse);

        await expect(fetchWithRetry('http://test.com')).rejects.toThrow(ApiError);
        expect(globalFetchMock).toHaveBeenCalledTimes(1);
    });

    it('should retry on server errors (500) and eventually succeed', async () => {
        const errorResponse = new Response(null, { status: 500, statusText: 'Internal Server Error' });
        const successResponse = new Response(JSON.stringify({ data: 'ok' }), { status: 200, statusText: 'OK' });

        globalFetchMock
            .mockResolvedValueOnce(errorResponse)
            .mockResolvedValueOnce(successResponse);

        const promise = fetchWithRetry('http://test.com', {}, 3, 100);

        await vi.runAllTimersAsync();

        const res = await promise;
        expect(res.ok).toBe(true);
        expect(globalFetchMock).toHaveBeenCalledTimes(2);
    });

    it('should throw ApiError after exhausting retries on server errors (500)', async () => {
        const errorResponse = new Response(null, { status: 500, statusText: 'Internal Server Error' });

        // Return 500 for all attempts
        globalFetchMock.mockResolvedValue(errorResponse);

        const promise = fetchWithRetry('http://test.com', {}, 2, 100);

        // Fast-forward timers for both retries and handle rejection concurrently
        await Promise.all([promise.catch(() => {}), vi.runAllTimersAsync()]);

        await expect(promise).rejects.toThrow(ApiError);
        expect(globalFetchMock).toHaveBeenCalledTimes(3); // 1 initial + 2 retries
    });

    it('should retry on network error and eventually succeed', async () => {
        const successResponse = new Response(JSON.stringify({ data: 'ok' }), { status: 200, statusText: 'OK' });

        globalFetchMock
            .mockRejectedValueOnce(new TypeError('Failed to fetch'))
            .mockResolvedValueOnce(successResponse);

        const promise = fetchWithRetry('http://test.com', {}, 3, 100);

        await Promise.all([promise.catch(() => {}), vi.runAllTimersAsync()]);

        const res = await promise;
        expect(res.ok).toBe(true);
        expect(globalFetchMock).toHaveBeenCalledTimes(2);
    });

    it('should throw NetworkError after exhausting retries on network errors', async () => {
        globalFetchMock.mockRejectedValue(new TypeError('Failed to fetch'));

        const promise = fetchWithRetry('http://test.com', {}, 1, 100);

        await Promise.all([promise.catch(() => {}), vi.runAllTimersAsync()]);

        await expect(promise).rejects.toThrow(NetworkError);
        expect(globalFetchMock).toHaveBeenCalledTimes(2); // 1 initial + 1 retry
    });
});
