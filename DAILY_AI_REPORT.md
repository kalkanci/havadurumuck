# Daily AI Report

## Refactoring
- **TodayView Extraction:** Extracted the "Today" tab rendering logic from `App.tsx` into a new `src/components/TodayView.tsx` component. This reduced `App.tsx` size by ~100 lines and improved modularity.

## Features
- **API Error Management:** Improved error handling across external services.
    - Added a `.catch()` block to the secondary Air Quality (AQI) fetch in `weatherService.ts` to prevent the core weather payload from failing if the AQI API goes down.
    - Replaced native `fetch()` calls in `imageService.ts`, `astronomyService.ts`, and `translationService.ts` with the robust `fetchWithRetry` utility from `src/utils/api.ts` to enforce exponential backoff and reliable error handling.
- **Temperature Unit Support:** Implemented Celsius/Fahrenheit toggle.
    - Added `temperatureUnit` to `AppSettings`.
    - Added toggle switch in `SettingsModal`.
    - Implemented `convertTemperature` helper in `src/utils/helpers.ts`.
    - Updated `TodayView`, `HourlyForecast`, `DailyForecast`, and `DetailsGrid` to respect the selected unit.
- **Wind Speed Unit Support:** Implemented km/h vs mph toggle.
    - Added `windSpeedUnit` to `AppSettings` type.
    - Added toggle switch to `SettingsModal`.
    - Implemented `convertWindSpeed` helper in `src/utils/helpers.ts`.
    - Updated `TodayView`, `HourlyForecast`, `DailyForecast`, and `DetailsGrid` to pass and display wind speed in the selected unit.
    - Corrected the static metric unit from `km/s` to `km/h` in helper functions (`checkWeatherAlerts`).

## Testing
- **API Unit Tests:** Added `src/services/__tests__/weatherService.test.ts` to verify that `fetchWeather` properly handles AQI fetch failures, successful fetches, and core weather fetch errors without crashing.
- **Unit Tests:** Added unit tests for `convertTemperature` and `convertWindSpeed` helpers using `vitest`.
