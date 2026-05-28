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

## Features
- **PWA Installation in Settings:** Added PWA install button utilizing the Download icon in `SettingsModal`, only rendered when the `onInstall` callback is provided. Wired `App.tsx`'s deferred prompt to this prop.
- **API Retry Logic:** Refactored `astronomyService`, `translationService`, and `imageService` to use `fetchWithRetry` for robust error handling and exponential backoffs instead of the native fetch API.

## Testing
- **SettingsModal:** Added Vitest tests ensuring the install button correctly renders only when `onInstall` is provided.
- **Service Refactoring Tests:** Added Vitest tests to mock and ensure `fetchWithRetry` is properly utilized across astronomy, translation, and image services.
