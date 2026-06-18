import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { fetchWeather } from '../weatherService';
import * as api from '../../utils/api';

vi.mock('../../utils/api', () => ({
  fetchWithRetry: vi.fn(),
}));

describe('fetchWeather', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should fetch weather and AQI successfully', async () => {
    const mockWeatherRes = {
      ok: true,
      json: async () => ({ temperature: 20 }),
    };
    const mockAqiRes = {
      ok: true,
      json: async () => ({ current: { pm10: 5 } }),
    };

    vi.mocked(api.fetchWithRetry)
      .mockResolvedValueOnce(mockWeatherRes as any)
      .mockResolvedValueOnce(mockAqiRes as any);

    const data = await fetchWeather(41, 29);

    expect(data.temperature).toBe(20);
    expect(data.air_quality).toEqual({ pm10: 5 });
  });

  it('should gracefully handle AQI failure', async () => {
    const mockWeatherRes = {
      ok: true,
      json: async () => ({ temperature: 20 }),
    };

    vi.mocked(api.fetchWithRetry)
      .mockResolvedValueOnce(mockWeatherRes as any)
      .mockRejectedValueOnce(new Error('AQI failed'));

    const data = await fetchWeather(41, 29);

    expect(data.temperature).toBe(20);
    expect(data.air_quality).toBeUndefined();
  });
});
