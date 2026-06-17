import { describe, it, expect } from 'vitest';
import { convertTemperature, convertWindSpeed } from '../helpers';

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

describe('checkWeatherAlerts', () => {
  const baseWeather = {
    current: {
      temperature_2m: 20,
      wind_speed_10m: 10,
      weather_code: 0,
      relative_humidity_2m: 50,
      apparent_temperature: 20,
      is_day: 1,
      precipitation: 0,
      surface_pressure: 1000,
      cloud_cover: 0,
      wind_direction_10m: 0,
      dew_point_2m: 10,
      time: '2023-01-01T12:00',
    },
    daily: {
      uv_index_max: [5],
      precipitation_probability_max: [0],
      time: ['2023-01-01'],
      weather_code: [0],
      temperature_2m_max: [25],
      temperature_2m_min: [15],
      apparent_temperature_max: [25],
      apparent_temperature_min: [15],
      sunrise: ['2023-01-01T06:00'],
      sunset: ['2023-01-01T18:00'],
      precipitation_sum: [0],
      precipitation_hours: [0],
      wind_speed_10m_max: [15],
      wind_gusts_10m_max: [20],
      wind_direction_10m_dominant: [0]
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
    latitude: 0,
    longitude: 0,
    generationtime_ms: 0,
    utc_offset_seconds: 0,
    elevation: 0,
    current_units: {}
  };

  it('should return no alerts for normal weather', () => {
    const alerts = checkWeatherAlerts(baseWeather as any);
    expect(alerts).toHaveLength(0);
  });

  it('should format heat alert in celsius by default', () => {
    const weather = { ...baseWeather, current: { ...baseWeather.current, temperature_2m: 38 } };
    const alerts = checkWeatherAlerts(weather as any);
    expect(alerts).toHaveLength(1);
    expect(alerts[0].type).toBe('heat');
    expect(alerts[0].message).toContain('38°C');
  });

  it('should format heat alert in fahrenheit', () => {
    const weather = { ...baseWeather, current: { ...baseWeather.current, temperature_2m: 38 } };
    const alerts = checkWeatherAlerts(weather as any, 'fahrenheit');
    expect(alerts).toHaveLength(1);
    expect(alerts[0].type).toBe('heat');
    expect(alerts[0].message).toContain('100°F'); // 38 * 1.8 + 32 = 100.4 -> 100
  });

  it('should format wind alert in kmh by default', () => {
    const weather = { ...baseWeather, current: { ...baseWeather.current, wind_speed_10m: 60 } };
    const alerts = checkWeatherAlerts(weather as any);
    expect(alerts).toHaveLength(1);
    expect(alerts[0].type).toBe('wind');
    expect(alerts[0].message).toContain('60 km/h');
  });

  it('should format wind alert in mph', () => {
    const weather = { ...baseWeather, current: { ...baseWeather.current, wind_speed_10m: 60 } };
    const alerts = checkWeatherAlerts(weather as any, 'celsius', 'mph');
    expect(alerts).toHaveLength(1);
    expect(alerts[0].type).toBe('wind');
    expect(alerts[0].message).toContain('37 mph'); // 60 * 0.621371 = 37.28 -> 37
  });
});
