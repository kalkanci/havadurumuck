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

## Resilience and Error Handling
- **Global Error Boundary:** Added a global `ErrorBoundary` component in `src/components/ErrorBoundary.tsx` to catch unhandled React runtime errors and show a user-friendly fallback UI, wrapping the entire app in `src/index.tsx`.
- **Graceful Degradation:** Updated the concurrent API fetches in `src/services/weatherService.ts`. Now, if the Air Quality (AQI) API call fails, the promise handles the error by returning `undefined` and logs a warning. This prevents a single external API failure from crashing the entire weather dashboard.
- **TypeScript Fixes:** Resolved strict null-checking issues in `src/utils/performance.ts` and `src/components/DetailsGrid.tsx` to improve the overall type safety of the codebase.

## Refactoring & Improvements
- **PWA Setup:** Programmatically registered the service worker (`/sw.js`) in `src/index.tsx` to ensure PWA features (caching, offline support) are activated for end users.

## Testing
- **ErrorBoundary Tests:** Wrote Vitest unit tests in `src/components/ErrorBoundary.test.tsx` to ensure that the error boundary correctly catches errors and renders the fallback UI.
