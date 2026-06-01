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
- **Unit Support for Smart Advice & Weather Alerts:**
    - Updated `src/utils/helpers.ts` so `generateSmartAdvice`, `generateFallbackAdvice`, and `checkWeatherAlerts` now properly take `unit` ('celsius' | 'fahrenheit') and `windSpeedUnit` ('kmh' | 'mph') variables.
    - Updated `src/utils/__tests__/helpers.test.ts` to include unit tests confirming correctly formatted output for unit/wind speed configuration variations.
    - Added `unit` argument usage into `src/components/AdviceCard.tsx`.
    - Passed unit configurations down inside `src/components/TodayView.tsx` and updated variables passed down to it from `src/App.tsx`.
    - Included a `useEffect` inside `src/App.tsx` that ensures alerts are dynamically recomputed if temperature or wind speed settings change, preventing the need for an API refetch.
