import { describe, it, expect, vi, beforeEach } from 'vitest';
import { translateToTurkish } from '../translationService';
import * as api from '../../utils/api';

describe('translationService', () => {
    beforeEach(() => {
        vi.restoreAllMocks();
    });

    it('uses fetchWithRetry instead of native fetch', async () => {
        const fetchSpy = vi.spyOn(api, 'fetchWithRetry').mockResolvedValue({
            ok: true,
            json: async () => ({
                responseStatus: 200,
                responseData: {
                    translatedText: 'Merhaba'
                }
            })
        } as any);

        const result = await translateToTurkish('Hello');

        expect(fetchSpy).toHaveBeenCalled();
        const callArgs = fetchSpy.mock.calls[0][0];
        expect(callArgs).toContain('api.mymemory.translated.net');
        expect(result).toBe('Merhaba');
    });
});
