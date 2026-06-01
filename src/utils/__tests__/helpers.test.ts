import { describe, it, expect } from 'vitest';
import { convertTemperature, convertWindSpeed, generateSmartAdvice, checkWeatherAlerts } from '../helpers';
import { WeatherData } from '../../types';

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

describe('generateSmartAdvice', () => {
  const mockWeather: WeatherData = {
    latitude: 0,
    longitude: 0,
    generationtime_ms: 0,
    utc_offset_seconds: 0,
    elevation: 0,
    current_units: {},
    current: {
      time: '2026-01-01T12:00',
      temperature_2m: 35, // > 32 Kavurucu
      relative_humidity_2m: 50,
      apparent_temperature: 35,
      is_day: 1,
      precipitation: 0,
      weather_code: 0,
      wind_speed_10m: 10,
      surface_pressure: 1000,
      cloud_cover: 0,
      wind_direction_10m: 0,
      dew_point_2m: 10,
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
      temperature_2m_max: [],
      temperature_2m_min: [],
      apparent_temperature_max: [],
      apparent_temperature_min: [],
      sunrise: [],
      sunset: [],
      uv_index_max: [5],
      precipitation_probability_max: [0],
      precipitation_sum: [],
      precipitation_hours: [],
      wind_speed_10m_max: [],
      wind_gusts_10m_max: [],
      wind_direction_10m_dominant: []
    }
  };

  it('should format advice in celsius by default', () => {
    const advice = generateSmartAdvice(mockWeather);
    expect(advice.mood).toBe("Kavurucu");
  });
});

describe('checkWeatherAlerts', () => {
  const mockWeather: WeatherData = {
    latitude: 0,
    longitude: 0,
    generationtime_ms: 0,
    utc_offset_seconds: 0,
    elevation: 0,
    current_units: {},
    current: {
      time: '2026-01-01T12:00',
      temperature_2m: 36, // > 35 alert
      relative_humidity_2m: 50,
      apparent_temperature: 36,
      is_day: 1,
      precipitation: 0,
      weather_code: 0,
      wind_speed_10m: 60, // > 50 alert
      surface_pressure: 1000,
      cloud_cover: 0,
      wind_direction_10m: 0,
      dew_point_2m: 10,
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
      temperature_2m_max: [],
      temperature_2m_min: [],
      apparent_temperature_max: [],
      apparent_temperature_min: [],
      sunrise: [],
      sunset: [],
      uv_index_max: [9], // > 8 alert
      precipitation_probability_max: [0],
      precipitation_sum: [],
      precipitation_hours: [],
      wind_speed_10m_max: [],
      wind_gusts_10m_max: [],
      wind_direction_10m_dominant: []
    }
  };

  it('should format alerts in celsius and km/h by default', () => {
    const alerts = checkWeatherAlerts(mockWeather);
    const heatAlert = alerts.find(a => a.type === 'heat');
    expect(heatAlert?.message).toContain("36°C");

    const windAlert = alerts.find(a => a.type === 'wind');
    expect(windAlert?.message).toContain("60 km/h");
  });

  it('should format alerts in fahrenheit and mph if specified', () => {
    const alerts = checkWeatherAlerts(mockWeather, 'fahrenheit', 'mph');
    const heatAlert = alerts.find(a => a.type === 'heat');
    expect(heatAlert?.message).toContain("97°F"); // 36 * 1.8 + 32 = 96.8 -> 97

    const windAlert = alerts.find(a => a.type === 'wind');
    expect(windAlert?.message).toContain("37 mph"); // 60 * 0.621371 = 37.28 -> 37
  });
});
