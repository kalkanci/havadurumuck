import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { fetchAstronomyPicture } from '../astronomyService';
import * as api from '../../utils/api';
import * as translationService from '../translationService';

describe('astronomyService', () => {
    beforeEach(() => {
        vi.restoreAllMocks();
    });

    it('uses fetchWithRetry instead of native fetch', async () => {
        const fetchSpy = vi.spyOn(api, 'fetchWithRetry').mockResolvedValue({
            ok: true,
            json: async () => ({
                title: 'Test Title',
                explanation: 'Test Explanation',
                url: 'http://test.com/image.jpg',
                media_type: 'image',
                date: '2023-01-01'
            })
        } as any);

        vi.spyOn(translationService, 'translateToTurkish').mockImplementation(async (text) => text + ' TR');

        const result = await fetchAstronomyPicture();

        expect(fetchSpy).toHaveBeenCalled();
        const callArgs = fetchSpy.mock.calls[0][0];
        expect(callArgs).toContain('api.nasa.gov');
        expect(result?.title).toBe('Test Title TR');
    });

    it('returns fallback data when fetch fails', async () => {
        vi.spyOn(api, 'fetchWithRetry').mockRejectedValue(new Error('Network error'));

        const result = await fetchAstronomyPicture();

        expect(result?.title).toContain('Yıldızlı Gece (Yedek Görünüm)');
    });
});
