# Time Out — Android

App de control de tiempo en pantalla con activación por tags NFC. Modo manual gratuito; al asociar la primera tarjeta NFC se desbloquean todas las features y los modos pasan a requerir tarjeta para activar/desactivar (excepto los breaks).

> Esta es la primera de dos apps (Android + iOS). El formato exacto de payload NFC, recovery code y blocklists está documentado en `SHARED_SPEC.md` (archivo local, no trackeado en git por contener la `secretKey`). La app iOS recibirá una copia idéntica para garantizar interoperabilidad bit-a-bit.

## Stack

- Kotlin 2.0.21, Jetpack Compose (Material 3)
- minSdk 26 · targetSdk 35 · compileSdk 35
- Hilt (DI) · Room (persistencia) · DataStore (preferences)
- Coroutines + Flow · WorkManager
- AccessibilityService + UsageStatsManager + ForegroundService + SYSTEM_ALERT_WINDOW overlay
- NFC nativo Android (NfcAdapter, NDEF)

## Módulos

```
.
├── app/                  # App Android (Compose)
└── cardwriter-cli/       # CLI JVM para escribir tarjetas TIME OUT (no se empaqueta en el APK)
```

## Build

Requiere JDK 17 y Android SDK con compileSdk 35.

```bash
# Bootstrap del wrapper (una sola vez si no está el .jar)
gradle wrapper --gradle-version 8.10.2

# App
./gradlew :app:assembleDebug

# CLI (escribir tarjetas)
./gradlew :cardwriter-cli:run --args="--uuid <uuid> --secret-key <base64>"
```

> **Wrapper jar:** `gradle/wrapper/gradle-wrapper.jar` no está commiteado en este punto. Corré `gradle wrapper` una vez con tu Gradle local para generarlo.

### secretKey

La secretKey HMAC compartida con iOS vive **fuera del repo**. Ver `.env.example` y `SHARED_SPEC.md`. Localmente, copiá `.env.example` a `.env` y completá. La key se inyecta al build vía `local.properties` o variable de entorno (mecanismo definitivo se decide en F1).

## Permisos

| Permiso | Por qué |
|---|---|
| `PACKAGE_USAGE_STATS` | Acumular tiempo de uso por app para `DAILY_TIME_LIMIT`. Se habilita desde Ajustes (no es runtime). |
| `SYSTEM_ALERT_WINDOW` | Overlay con el shield TIME OUT sobre la app bloqueada. Se habilita desde Ajustes. |
| `FOREGROUND_SERVICE` + `FOREGROUND_SERVICE_SPECIAL_USE` | Servicio persistente con notificación mientras hay un modo activo. |
| `RECEIVE_BOOT_COMPLETED` | Reactivar modos persistentes al reinicio. |
| `QUERY_ALL_PACKAGES` | Picker propio de apps instaladas. |
| `NFC` + `android.hardware.nfc` | Lectura de tarjetas TIME OUT. |
| `POST_NOTIFICATIONS` | Notificación del foreground service (Android 13+). |
| `BIND_ACCESSIBILITY_SERVICE` (en `<service>`) | Detectar la app en foreground en tiempo real. |

## Justificación de AccessibilityService para Play Console

Texto pensado para el formulario de Play Console (sección *Accessibility* en *App content*):

> Time Out is a screen-time and self-control app that lets users define "blocking modes" for specific apps and websites. The AccessibilityService is used solely to detect which app is currently in the foreground so the app can show a TIME OUT shield overlay over apps the user has explicitly chosen to block.
>
> We considered using only `UsageStatsManager`, but its event delivery latency (in the order of seconds) lets users open and use a blocked app for several seconds before any block is enforced — which defeats the purpose of the product. The AccessibilityService delivers `TYPE_WINDOW_STATE_CHANGED` events in real time, allowing the shield to appear immediately.
>
> The service does **not** record, transmit, sell or share any user data. It does not read text content from other apps, with the single exception of detecting the URL bar in major Android browsers (Chrome, Samsung Internet, Firefox, Brave, Edge) to enforce user-configured website blocks for porn and gambling categories. URL matching happens entirely on-device and the URL is never persisted, transmitted, or used for analytics.
>
> Users are informed of the AccessibilityService usage during onboarding and can disable it at any time from Android Settings → Accessibility.

Ver también [`KNOWN_ISSUES.md`](KNOWN_ISSUES.md) para el set de comportamientos OEM agresivos que documentamos.

## Documentación

- `SHARED_SPEC.md` (local, gitignored) — formato exacto de payload NFC, recovery code y blocklists. **Mantener al día con cada decisión que afecte iOS.** Se mantiene fuera del repo porque contiene la `secretKey` HMAC. Copia espejo en el repo iOS.
- [`KNOWN_ISSUES.md`](KNOWN_ISSUES.md) — comportamientos OEM agresivos y workarounds.

## Diseño

Bundle de Claude Design en `design/time-out-1/` (extraído de `https://api.anthropic.com/v1/design/h/_jfgMZ_wEudagCGRmyUlrQ`). Lectura completa diferida a Fase 4.

## Plan de fases

- **F0 — Setup**: Gradle multi-módulo, manifest, skeleton, docs. ✅
- **F1 — Core sin UI**: modelos, Room/DataStore, CardCrypto, cardwriter-cli, PermissionsManager, repositorios, tests.
- **F2 — Bloqueo**: ForegroundService, AccessibilityService, Overlay, lógica de los 3 BlockType, URL matching, BootReceiver.
- **F3 — NFC**: NfcReader, foreground dispatch, IntentFilter de tag, registro de primera tarjeta, recovery flow.
- **F4 — UI**: tema Material 3 según diseño, navegación, todas las pantallas conectadas.
- **F5 — Release**: signing, Play Console submission, Data Safety form.
# timeOut.android
