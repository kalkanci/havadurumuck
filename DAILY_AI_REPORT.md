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

## Refactoring - API Error Handling (Latest)
- **Api Error Handling:** Created `ApiError` and `NetworkError` classes to standardize error handling. Updated `fetchWithRetry` to throw these specific errors instead of generic ones.
- **Service API Calls:** Updated `imageService`, `translationService`, and `astronomyService` to use the robust `fetchWithRetry` instead of native `fetch`. This ensures retries and proper exponential backoff on all API calls as per operational protocols.

## Features - Centralized Error Classes
- **Centralized Error Classes:** Introduced `src/utils/errors.ts` for clean API error definition and handling across the application.

## Testing - API Error Handling
- **Unit Tests:** Maintained existing test suites by ensuring backward compatibility of api error formats.
