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

## Feature Improvements
- **Dynamic Alert Formatting:** Updated `checkWeatherAlerts` to accept and format temperatures and wind speeds using the user's selected unit settings instead of hardcoded metric units.
- **Dynamic Smart Advice Formatting:** Updated `generateSmartAdvice` and `generateFallbackAdvice` to accept an optional `unit` parameter so the advice functions can generate formatted string outputs with accurate unit conversions in the future.
- **Client-Side Reactive Updates:** Hooked up a `useEffect` inside `App.tsx` that triggers an instant recalculation of alerts whenever the user toggles temperature or wind speed unit settings without needing to hit the external API again.

## Testing
- Added unit tests checking the correct string output in `checkWeatherAlerts` when formatted to Fahrenheit and mph.
- Verified components build correctly after updating props interfaces.
