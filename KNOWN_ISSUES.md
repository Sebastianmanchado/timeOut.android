# Known Issues — Time Out Android

Este archivo trackea comportamientos raros de Android que afectan apps de control de tiempo. Cada entrada tiene **síntoma**, **causa** y **workaround**.

## OEMs agresivos matan el ForegroundService

**Síntoma:** Tras X minutos sin interacción, el `BlockingForegroundService` desaparece y los modos dejan de aplicarse.

**OEMs afectados:** Xiaomi (MIUI), Huawei (EMUI), Oppo (ColorOS), Vivo (Funtouch OS), Samsung (One UI con "Adaptive Battery"), OnePlus (OxygenOS antiguos).

**Causa:** Cada fabricante implementa una capa propia de battery optimization que ignora el contrato estándar de foreground services y mata procesos en background "no esenciales".

**Workaround (a implementar en F2):**
- Detectar el OEM al primer arranque (`Build.MANUFACTURER`).
- Mostrar pantalla dedicada en onboarding pidiendo al usuario que:
  - Desactive optimización de batería para Time Out (intent `ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS`).
  - En Xiaomi: Settings → Apps → Time Out → "Autostart" + "No restrictions" en battery saver.
  - En Huawei: "Protected apps" + manage power manually.
  - En Samsung: "Never sleeping apps".
- Linkear a `https://dontkillmyapp.com` para que el usuario vea el detalle por OEM.
- Agregar un `JobScheduler` heartbeat cada 15 min como fallback para re-arrancar el service si fue matado.

## Permiso de Accessibility se revoca al cerrar el proceso

**Síntoma:** En algunos OEMs, al hacer "force stop" o tras un OOM, el permiso de Accessibility queda en "off" pese a estar activado por el usuario.

**Causa:** Comportamiento conocido de Xiaomi y Oppo principalmente.

**Workaround (a implementar en F2):**
- Desde el `BootReceiver` y al abrir la app, chequear `AccessibilityManager.isEnabled` + presencia del componente en `getEnabledAccessibilityServiceList`.
- Si está desactivado y hay modos activos persistidos → notificación de alta prioridad llevando al usuario a Settings.

## Latencia de UsageStatsManager

**Síntoma:** El conteo de tiempo por app llega con 1–10 segundos de delay vía `queryEvents` o `queryUsageStats`.

**Causa:** Diseño del API — Android batchea los eventos por performance.

**Workaround:** Usar el AccessibilityService para detección instantánea de cambio de foreground (TYPE_WINDOW_STATE_CHANGED). UsageStats se reserva exclusivamente para acumular tiempo total por día (donde la latencia no importa). Esta decisión es la justificación principal del uso de Accessibility para Play Console — ver `README.md`.

## NFC en background con la pantalla apagada

**Síntoma:** Cuando la pantalla está apagada o bloqueada, apoyar la tarjeta NFC no dispara nada.

**Causa:** Android requiere pantalla encendida y desbloqueada para `NDEF_DISCOVERED`. No se puede sortear sin permisos de sistema (que no nos van a dar).

**Decisión de producto:** Aceptamos esta limitación. El flujo correcto es: usuario despierta el teléfono → apoya tarjeta → la app se abre o procesa el tag.

## SYSTEM_ALERT_WINDOW deprecado para apps nuevas en Play

**Síntoma:** Apps publicadas tras 2020 enfrentan revisión adicional para `SYSTEM_ALERT_WINDOW`. En Android 12+ las restricciones se endurecieron (overlay solo cuando la app está en foreground).

**Workaround (a implementar en F2):**
- Justificar uso en Play Console: enforcement de bloqueos definidos por el usuario.
- Asegurar que el overlay se muestra ÚNICAMENTE como respuesta a un evento de Accessibility — nunca proactivamente desde un service en background sin trigger.
- Plan B si Google rechaza: usar `Activity` con tema transparente lanzada como tarea propia, en lugar de `WindowManager` overlay.

## Doze Mode + App Standby afectan AlarmManager para SCHEDULE

**Síntoma:** Las ventanas de schedule no entran/salen exactamente al minuto definido bajo Doze.

**Causa:** Doze pospone alarmas inexactas y agrupa exactas.

**Workaround (a implementar en F2):**
- Usar `setExactAndAllowWhileIdle` para bordes de ventana (necesita permiso `SCHEDULE_EXACT_ALARM` o `USE_EXACT_ALARM`).
- Combinar con `WorkManager` periódico cada 15 min como red de seguridad.
