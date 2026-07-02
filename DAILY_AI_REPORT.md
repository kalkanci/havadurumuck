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

## Network Status Indicator Feature Added
- **Operations:**
  - Added the `NetworkStatusIndicator` component in `src/components/NetworkStatusIndicator.tsx` using `useNetworkStatus`.
  - Added unit tests for `NetworkStatusIndicator` in `src/components/__tests__/NetworkStatusIndicator.test.tsx` utilizing `vitest` and `@testing-library/react`.
  - Integrated `NetworkStatusIndicator` within `App.tsx` directly above the `Background` element.
  - Setup and configured `vitest.setup.ts` to implement tests globally alongside updated the `vite.config.ts`.
- **Reason:** To visibly alert users when they lose internet connection, which leverages the pre-existing `useNetworkStatus` hook from `src/utils/performance.ts` while preserving performance optimizations.
