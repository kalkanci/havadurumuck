import { describe, it, expect, vi, beforeEach } from 'vitest';
import { getCityImage } from '../imageService';
import * as api from '../../utils/api';

describe('imageService', () => {
    beforeEach(() => {
        vi.restoreAllMocks();
    });

    it('uses fetchWithRetry instead of native fetch', async () => {
        const fetchSpy = vi.spyOn(api, 'fetchWithRetry').mockResolvedValue({
            ok: true,
            json: async () => ({
                query: {
                    pages: {
                        '123': {
                            original: {
                                source: 'http://test.com/istanbul.jpg'
                            }
                        }
                    }
                }
            })
        } as any);

        const result = await getCityImage('Istanbul');

        expect(fetchSpy).toHaveBeenCalled();
        const callArgs = fetchSpy.mock.calls[0][0];
        expect(callArgs).toContain('wikipedia.org');
        expect(result).toBe('http://test.com/istanbul.jpg');
    });
});
