# Daily AI Report

## Refactoring
- **TodayView Extraction:** Extracted the "Today" tab rendering logic from `App.tsx` into a new `src/components/TodayView.tsx` component. This reduced `App.tsx` size by ~100 lines and improved modularity.
- **API Error Management:** Refactored `fetchWithRetry` to utilize dedicated `ApiError` and `NetworkError` classes.
    - Consolidated HTTP and network error handling within `fetchWithRetry`.
    - Simplified error handling logic within `astronomyService.ts` and `weatherService.ts`.

## Features
- **API Error Classes:** Created custom classes in `src/utils/errors.ts` for handling specific API request scenarios.
- **Graceful Fallbacks:** Improved AQI fetch reliability by using an isolated `.catch()` returning `undefined` within `Promise.all` inside `weatherService.ts`.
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
- **API Tests:** Added comprehensive unit test coverage for `fetchWithRetry`, testing its behavior for `ApiError`, `NetworkError`, retries, and concurrent timers handling using `vitest`.
