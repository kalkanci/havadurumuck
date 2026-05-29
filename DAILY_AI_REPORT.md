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

- **API Error Management Refactoring:**
    - Modified `src/utils/api.ts` to utilize newly created `ApiError` and `NetworkError` classes to standardize error handling across network calls.
    - Updated `src/services/astronomyService.ts`, `src/services/imageService.ts`, and `src/services/translationService.ts` to use `fetchWithRetry` instead of native `fetch`, enforcing exponential backoff and enhancing resiliency to rate limits and timeouts.
    - Added comprehensive unit tests in `src/utils/__tests__/api.test.ts` to verify exponential backoff logic and error throw mechanisms (`vitest`).
