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

## Features (Network Status Indicator)
- **Offline Network Indicator:** Implemented a real-time visual indicator for PWA resilience and better error handling when the user's device goes offline.
    - Integrated the `useNetworkStatus` hook from `src/utils/performance.ts` into `App.tsx`.
    - Added a global offline banner at the top of the UI using the `WifiOff` icon from `lucide-react`.

## Testing
- **Network Status Tests:** Added unit tests for the `useNetworkStatus` hook in `src/utils/__tests__/performance.test.ts`.
- **Test Infrastructure:** Added `"test": "vitest run"` to `package.json` scripts to improve test automation.
