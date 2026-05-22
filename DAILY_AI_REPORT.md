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

## API Error Management Improvement
- **Custom Errors**: Created `src/utils/errors.ts` providing `ApiError` and `NetworkError` classes.
- **Enhanced `fetchWithRetry`**: Updated `src/utils/api.ts` to throw custom errors (`ApiError`, `NetworkError`) on failed API calls and handle exponential backoffs.
- **Service Refactoring**: Refactored `imageService.ts`, `astronomyService.ts`, and `translationService.ts` to replace direct `fetch()` calls with `fetchWithRetry()`, enhancing resiliency and gracefully handling failures.
- **Tests**: Added tests for error classes and `fetchWithRetry` verifying retries, status checks, and failure flows (`src/utils/errors.test.ts`, `src/utils/api.test.ts`).
