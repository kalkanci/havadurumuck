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
## API Error Handling Refactoring
- Created `src/utils/errors.ts` to define custom `ApiError` and `NetworkError` classes.
- Updated `fetchWithRetry` in `src/utils/api.ts` to throw `ApiError` on non-ok HTTP responses and `NetworkError` on repeated network failures.
- Replaced native `fetch()` calls with `fetchWithRetry` in `src/services/imageService.ts`, `src/services/translationService.ts`, and `src/services/astronomyService.ts` for robust error handling.
- Added comprehensive unit tests for `fetchWithRetry` in `src/utils/__tests__/api.test.ts`.
