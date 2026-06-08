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

## Refactoring (New)
- **SplashScreen Extraction:** Extracted the Splash Screen rendering logic from `App.tsx` into a new `src/components/SplashScreen.tsx` component to further improve modularity and reduce the size of `App.tsx`.

## Features (New)
- **Network Status Indicator:** Added a new global `NetworkStatusIndicator` component. It uses the `useNetworkStatus` hook from `src/utils/performance.ts` to display a fixed, offline banner when the user's internet connection drops.

## Testing (New)
- Added unit tests for `NetworkStatusIndicator` and `SplashScreen` using `vitest` and `@testing-library/react` to ensure they render correctly.
