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

## Refactoring (Continued)
- **Dynamic Unit Formatting for Alerts & Advice:**
  - Refactored `checkWeatherAlerts`, `generateSmartAdvice`, and `generateFallbackAdvice` in `src/utils/helpers.ts` to accept optional `unit` and `windSpeedUnit` parameters.
  - Implemented unit conversion logic within the helper functions ensuring internal thresholds are checked using API standard metrics but format output strings according to user preferences.
  - Updated `AdviceCard.tsx` and `TodayView.tsx` to relay the currently active `unit` property down to the advice generation functions.

## Performance Improvements
- **Optimized Setting Changes:**
  - Modified `App.tsx` to decouple dynamic alert recalulation from initial API loading hook.
  - Added a dedicated secondary `useEffect` hook to specifically handle updates to `settings.temperatureUnit` and `settings.windSpeedUnit`. This actively prevents redundant API requests while still keeping weather alerts properly formatted when user toggles metrics.

## Testing (Continued)
- **Unit Tests:** Appended unit tests covering the updated `checkWeatherAlerts` and `generateSmartAdvice` methods inside `src/utils/__tests__/helpers.test.ts` to enforce correctness.
