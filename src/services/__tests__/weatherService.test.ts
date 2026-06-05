import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { fetchWeather } from '../weatherService';
import * as apiUtils from '../../utils/api';

describe('weatherService', () => {
  beforeEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('should return weather data even if AQI fetch fails', async () => {
    // Mock the fetchWithRetry utility
    const fetchWithRetryMock = vi.spyOn(apiUtils, 'fetchWithRetry').mockImplementation(async (url: string) => {
      if (url.includes('api.open-meteo.com/v1/forecast')) {
        return {
          ok: true,
          json: async () => ({ current: { temperature_2m: 20 } })
        } as unknown as Response;
      }
      if (url.includes('air-quality-api.open-meteo.com')) {
        throw new Error('Network error');
      }
      return { ok: false } as unknown as Response;
    });

    const result = await fetchWeather(40.7128, -74.0060);

    // Weather data should be returned successfully
    expect(result.current.temperature_2m).toBe(20);
    // AQI data should be undefined, not throwing an error
    expect(result.air_quality).toBeUndefined();

    expect(fetchWithRetryMock).toHaveBeenCalledTimes(2);
  });

  it('should return combined weather and AQI data on success', async () => {
    const fetchWithRetryMock = vi.spyOn(apiUtils, 'fetchWithRetry').mockImplementation(async (url: string) => {
      if (url.includes('api.open-meteo.com/v1/forecast')) {
        return {
          ok: true,
          json: async () => ({ current: { temperature_2m: 25 } })
        } as unknown as Response;
      }
      if (url.includes('air-quality-api.open-meteo.com')) {
        return {
          ok: true,
          json: async () => ({ current: { european_aqi: 42 } })
        } as unknown as Response;
      }
      return { ok: false } as unknown as Response;
    });

    const result = await fetchWeather(40.7128, -74.0060);

    expect(result.current.temperature_2m).toBe(25);
    expect(result.air_quality?.european_aqi).toBe(42);

    expect(fetchWithRetryMock).toHaveBeenCalledTimes(2);
  });

  it('should throw an error if weather fetch fails', async () => {
    vi.spyOn(apiUtils, 'fetchWithRetry').mockImplementation(async (url: string) => {
      if (url.includes('api.open-meteo.com/v1/forecast')) {
        return {
          ok: false,
          status: 500,
          text: async () => 'Internal Server Error'
        } as unknown as Response;
      }
      if (url.includes('air-quality-api.open-meteo.com')) {
        return {
          ok: true,
          json: async () => ({ current: { european_aqi: 42 } })
        } as unknown as Response;
      }
      return { ok: false } as unknown as Response;
    });

    await expect(fetchWeather(40.7128, -74.0060)).rejects.toThrow('Weather fetch failed: 500');
  });
});
