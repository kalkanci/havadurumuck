import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { fetchWithRetry } from '../api';
import { ApiError, NetworkError } from '../errors';

describe('fetchWithRetry', () => {
    beforeEach(() => {
        vi.useFakeTimers();
        // Clear mocks before each test
        vi.unstubAllGlobals();
    });

    afterEach(() => {
        vi.restoreAllMocks();
        vi.useRealTimers();
    });

    it('should return response on successful fetch', async () => {
        const mockResponse = new Response(JSON.stringify({ data: 'test' }), { status: 200, statusText: 'OK' });
        vi.stubGlobal('fetch', vi.fn().mockResolvedValue(mockResponse));

        const res = await fetchWithRetry('https://example.com');
        expect(res).toBe(mockResponse);
        expect(fetch).toHaveBeenCalledTimes(1);
    });

    it('should retry on 500 server error and eventually succeed', async () => {
        const errorResponse = new Response(null, { status: 500, statusText: 'Internal Server Error' });
        const successResponse = new Response(JSON.stringify({ data: 'test' }), { status: 200, statusText: 'OK' });

        const fetchMock = vi.fn()
            .mockResolvedValueOnce(errorResponse)
            .mockResolvedValueOnce(errorResponse)
            .mockResolvedValueOnce(successResponse);

        vi.stubGlobal('fetch', fetchMock);

        const promise = fetchWithRetry('https://example.com', {}, 3, 100);

        await Promise.all([
            promise.catch(() => {}),
            (async () => {
                await vi.runAllTimersAsync();
                await vi.runAllTimersAsync();
            })()
        ]);

        const res = await promise;

        expect(res).toBe(successResponse);
        expect(fetchMock).toHaveBeenCalledTimes(3);
    });

    it('should throw ApiError if retries are exhausted for 500 error', async () => {
        const errorResponse = new Response(null, { status: 500, statusText: 'Internal Server Error' });
        const fetchMock = vi.fn().mockResolvedValue(errorResponse);
        vi.stubGlobal('fetch', fetchMock);

        const promise = fetchWithRetry('https://example.com', {}, 2, 100);

        await Promise.all([
            promise.catch(() => {}),
            (async () => {
                await vi.runAllTimersAsync();
                await vi.runAllTimersAsync();
            })()
        ]);

        await expect(promise).rejects.toThrow(ApiError);
        expect(fetchMock).toHaveBeenCalledTimes(3); // Initial + 2 retries
    });

    it('should throw ApiError immediately for 404 error without retrying', async () => {
        const errorResponse = new Response(null, { status: 404, statusText: 'Not Found' });
        const fetchMock = vi.fn().mockResolvedValue(errorResponse);
        vi.stubGlobal('fetch', fetchMock);

        await expect(fetchWithRetry('https://example.com')).rejects.toThrow(ApiError);
        expect(fetchMock).toHaveBeenCalledTimes(1);
    });

    it('should retry on network error and eventually succeed', async () => {
        const successResponse = new Response(JSON.stringify({ data: 'test' }), { status: 200, statusText: 'OK' });

        const fetchMock = vi.fn()
            .mockRejectedValueOnce(new Error('Failed to fetch'))
            .mockResolvedValueOnce(successResponse);

        vi.stubGlobal('fetch', fetchMock);

        const promise = fetchWithRetry('https://example.com', {}, 3, 100);

        await Promise.all([
            promise.catch(() => {}),
            vi.runAllTimersAsync()
        ]);

        const res = await promise;

        expect(res).toBe(successResponse);
        expect(fetchMock).toHaveBeenCalledTimes(2);
    });

    it('should throw NetworkError if retries are exhausted for network error', async () => {
        const fetchMock = vi.fn().mockRejectedValue(new Error('Failed to fetch'));
        vi.stubGlobal('fetch', fetchMock);

        const promise = fetchWithRetry('https://example.com', {}, 1, 100);

        await Promise.all([
            promise.catch(() => {}),
            vi.runAllTimersAsync()
        ]);

        await expect(promise).rejects.toThrow(NetworkError);
        expect(fetchMock).toHaveBeenCalledTimes(2); // Initial + 1 retry
    });
});
