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
- **Network Status Indicator:** Added a global `NetworkStatusIndicator` component that conditionally renders a banner when the user loses internet connection, utilizing the `useNetworkStatus` hook from `src/utils/performance.ts`.
- **PWA Settings Install:** Updated `SettingsModal` to include an "Uygulamayı Yükle" button that leverages the PWA `deferredPrompt` to allow users to install the app directly from the settings menu.

## Testing
- **Unit Tests:** Added unit tests for `NetworkStatusIndicator` testing online/offline rendering using `@testing-library/react` and `vitest`. All 6 tests passing.
- **Frontend Verification:** Simulated offline/online events and PWA installation state in a Playwright script to verify correct UI rendering.
