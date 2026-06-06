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

## Bug Fixes
- **API Error Handling:** Improved robust error handling in `src/services/weatherService.ts`. Replaced `Promise.all` strict failure mechanism with an appended `.catch` for the Air Quality API (AQI) fetch to ensure AQI fetch failures don't block core weather data operations.

## Robustness
- **Global Error Boundary:** Created `src/components/ErrorBoundary.tsx` to handle and catch unexpected React runtime errors, displaying a user-friendly fallback UI with a retry mechanism, and integrated it by wrapping the `<App />` component in `src/index.tsx`.

## Testing Update
- **Error Boundary Tests:** Authored unit tests in `src/components/__tests__/ErrorBoundary.test.tsx` to verify component rendering logic during normal operation and fallback states when an error is thrown.
