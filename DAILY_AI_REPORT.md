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

## 30 Ocak 2026 - NetworkStatusIndicator Eklendi

**Görev:** Offline desteğini iyileştirmek için Ağ Durumu Göstergesi (NetworkStatusIndicator) bileşeni geliştirildi.

**Detaylar:**
- `src/components/NetworkStatusIndicator.tsx` oluşturuldu.
- `useNetworkStatus` hook'u kullanılarak uygulamanın internet bağlantısı durumu dinlendi.
- Bağlantı kesildiğinde kullanıcılara görsel uyarı (kırmızı banner) eklendi.
- Bağlantı geri geldiğinde 3 saniye ekranda kalıp kaybolan "Bağlantı tekrar sağlandı" (yeşil banner) bildirimi oluşturuldu.
- `App.tsx` içerisine global olarak entegre edildi ve UI hiyerarşisi (z-index, portal) doğru ayarlandı.

**Kazanım:** PWA uyumluluğu ve kullanıcı deneyimi artırıldı. İnternet kesintilerinde UI kopukluklarının önüne geçildi.
