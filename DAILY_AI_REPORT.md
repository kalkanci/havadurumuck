# Daily AI Report

## Refactoring
- **TodayView Extraction:** Extracted the "Today" tab rendering logic from `App.tsx` into a new `src/components/TodayView.tsx` component. This reduced `App.tsx` size by ~100 lines and improved modularity.

## Features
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
- **Unit Tests:** Added unit tests for `convertTemperature` and `convertWindSpeed` helpers using `vitest`.

## Refactoring (API Error Handling)
- **API Error Classes:** Created `ApiError` and `NetworkError` domain-specific error classes in `src/utils/errors.ts`.
- **fetchWithRetry Update:** Updated `fetchWithRetry` in `src/utils/api.ts` to properly throw `ApiError` and `NetworkError` after exhausting retries or encountering un-retryable HTTP statuses.
- **Service Updates:** Migrated all `fetch` calls in `astronomyService.ts` and `translationService.ts` to use `fetchWithRetry`. Updated `weatherService.ts`, `astronomyService.ts`, and `translationService.ts` to gracefully catch and handle the new custom errors, maintaining fallback states for maximum resilience.
- **Unit Tests:** Added extensive unit tests in `src/utils/__tests__/api.test.ts` to verify exponential backoff, retry logic, and proper error throwing.
