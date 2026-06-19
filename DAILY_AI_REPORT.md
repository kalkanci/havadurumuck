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
- **Network Status Indicator**: Added a visual warning (`NetworkStatusIndicator` component) that uses the `useNetworkStatus` hook to notify users immediately when the internet connection is lost.
- **PWA Install Button**: Extended `SettingsModal` to include an "Install App" button which triggers the deferred install prompt, providing a fallback option for PWA installation via settings. Added the `Download` icon from `lucide-react`.

## Testing
- **NetworkStatusIndicator Unit Tests**: Created `NetworkStatusIndicator.test.tsx` verifying offline display logic using vitest and jsdom.
- **Offline E2E Verification**: Tested offline PWA install behavior and UI responses with a custom Playwright script.
