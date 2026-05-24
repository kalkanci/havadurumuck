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

## Refactoring - API Error Handling
- **Custom Error Types:** Added `ApiError` and `NetworkError` to `src/utils/errors.ts`.
- **fetchWithRetry Update:** Updated `src/utils/api.ts` to properly throw custom errors for HTTP failures instead of blindly returning the unhandled response or generic Error.
- **Service Integration:** Updated `fetchWeather` in `src/services/weatherService.ts` to catch custom errors and report failure gracefully, while protecting the fallback for failing Air Quality secondary API payloads using `.catch(() => undefined)`.
- **Testing:** Implemented test suite covering 200, 404, 500, and Network failure conditions in `src/utils/__tests__/api.test.ts`. All checks passed.
