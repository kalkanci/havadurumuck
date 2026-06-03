import { describe, it, expect } from 'vitest';
import { convertTemperature, convertWindSpeed, checkWeatherAlerts, generateSmartAdvice } from '../helpers';
import { WeatherData } from '../../types';

const mockWeather: WeatherData = {
  latitude: 0,
  longitude: 0,
  generationtime_ms: 0,
  utc_offset_seconds: 0,
  elevation: 0,
  current_units: {},
  current: {
    time: "2023-10-27T10:00",
    temperature_2m: 36, // Hot!
    relative_humidity_2m: 50,
    apparent_temperature: 38,
    is_day: 1,
    precipitation: 0,
    weather_code: 0,
    wind_speed_10m: 60, // Windy!
    surface_pressure: 1000,
    cloud_cover: 0,
    wind_direction_10m: 180,
    dew_point_2m: 10
  },
  hourly: {
    time: [],
    temperature_2m: [],
    weather_code: [],
    is_day: [],
    wind_speed_10m: [],
    wind_direction_10m: [],
    precipitation_probability: []
  },
  daily: {
    time: [],
    weather_code: [],
    temperature_2m_max: [38],
    temperature_2m_min: [20],
    apparent_temperature_max: [],
    apparent_temperature_min: [],
    sunrise: [],
    sunset: [],
    uv_index_max: [5], // Not high UV
    precipitation_probability_max: [0],
    precipitation_sum: [],
    precipitation_hours: [],
    wind_speed_10m_max: [],
    wind_gusts_10m_max: [],
    wind_direction_10m_dominant: []
  }
};

describe('convertTemperature', () => {
  it('should return celsius as is', () => {
    expect(convertTemperature(25, 'celsius')).toBe(25);
    expect(convertTemperature(0, 'celsius')).toBe(0);
    expect(convertTemperature(-10, 'celsius')).toBe(-10);
  });

  it('should convert celsius to fahrenheit', () => {
    expect(convertTemperature(0, 'fahrenheit')).toBe(32);
    expect(convertTemperature(100, 'fahrenheit')).toBe(212);
    expect(convertTemperature(-40, 'fahrenheit')).toBe(-40);
    expect(convertTemperature(25, 'fahrenheit')).toBe(77);
  });
});

describe('checkWeatherAlerts', () => {
  it('should use celsius and kmh by default', () => {
    const alerts = checkWeatherAlerts(mockWeather);
    const heatAlert = alerts.find(a => a.type === 'heat');
    const windAlert = alerts.find(a => a.type === 'wind');

    expect(heatAlert?.message).toContain('36°C');
    expect(windAlert?.message).toContain('60 km/h');
  });

  it('should format alerts using fahrenheit and mph', () => {
    const alerts = checkWeatherAlerts(mockWeather, 'fahrenheit', 'mph');
    const heatAlert = alerts.find(a => a.type === 'heat');
    const windAlert = alerts.find(a => a.type === 'wind');

    // 36 C -> ~97 F
    expect(heatAlert?.message).toContain('97°F');

    // 60 kmh -> ~37 mph
    expect(windAlert?.message).toContain('37 mph');
  });

  it('should logic correctly against original thresholds but output converted values', () => {
      // Create a mock where it's 36C (which is > 35C triggering the alert)
      // Even if fahrenheit is passed, the logic should still use the 36C against 35C threshold.
      const alerts = checkWeatherAlerts(mockWeather, 'fahrenheit', 'mph');
      expect(alerts.some(a => a.type === 'heat')).toBe(true);
  });
});

describe('generateSmartAdvice', () => {
    it('should generate advice regardless of unit passed', () => {
        const adviceC = generateSmartAdvice(mockWeather, 'celsius');
        const adviceF = generateSmartAdvice(mockWeather, 'fahrenheit');

        // Since it's 36C, it should fall into Kavurucu mood
        expect(adviceC.mood).toBe('Kavurucu');
        expect(adviceF.mood).toBe('Kavurucu');

        // Ensure formatting unit didn't break returning data
        expect(adviceC.activities.length).toBeGreaterThan(0);
    });
});

describe('convertWindSpeed', () => {
  it('should return kmh as is', () => {
    expect(convertWindSpeed(10, 'kmh')).toBe(10);
    expect(convertWindSpeed(0, 'kmh')).toBe(0);
    expect(convertWindSpeed(50, 'kmh')).toBe(50);
  });

  it('should convert kmh to mph', () => {
    // 10 km/h = 6.21371 mph
    expect(convertWindSpeed(10, 'mph')).toBeCloseTo(6.21371, 5);
    // 0 km/h = 0 mph
    expect(convertWindSpeed(0, 'mph')).toBe(0);
    // 100 km/h = 62.1371 mph
    expect(convertWindSpeed(100, 'mph')).toBeCloseTo(62.1371, 4);
  });
});
