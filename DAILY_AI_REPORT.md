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

## Features Added Today
- **API Error Handling:** Created custom `ApiError` and `NetworkError` classes. Refactored `fetchWithRetry` in `src/utils/api.ts` to throw these on failures, making API error management predictable across services.
- **Global ErrorBoundary:** Implemented a global React `<ErrorBoundary>` component in `src/components/ErrorBoundary.tsx` that catches unhandled exceptions and displays a fallback UI instead of crashing the app. Integrated this wrapper around the `<App />` inside `src/index.tsx`.
- **PWA Registration:** Added initialization code in `src/index.tsx` to programmatically register `public/sw.js` via the navigator service worker API, fulfilling the PWA support feature.

## Technical Refactoring & Improvements
- **Typing Fixes:** Addressed minor TypeScript linting errors in `DetailsGrid` and `performance.ts` hooks for a cleaner build process.
- **Clean Code & Defensive Programming:** The error boundary ensures 100% React standard defensive design.

## Testing
- **Unit Tests:** Added unit tests for `convertTemperature` and `convertWindSpeed` helpers using `vitest`.
- **Unit Tests:** Added tests for the refactored `fetchWithRetry` handling logic using `vitest` with fake timers.
- **Unit Tests:** Added tests for the new `ErrorBoundary` component to verify it safely catches UI-blocking exceptions.
