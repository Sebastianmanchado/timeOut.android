# TIME OUT — Especificación Técnica y Funcional

> Documento de contexto para implementación. Cubre **qué** hace la app, **cómo** se estructura técnicamente y **qué reglas** debe respetar. No cubre diseño visual (ver `DESIGN_SYSTEM.md` aparte).

---

## 1. Visión del producto

TIME OUT es una app mobile (iOS + Android) para control de tiempo en pantalla. El usuario define **modos** de bloqueo (ej. "Trabajo", "Estudio", "Dormir") y los activa/desactiva tocando un **tag NFC físico** con el teléfono. La fricción física es la propuesta de valor central: el tag suele estar en una ubicación distinta (oficina, cajón, otra habitación), así que el usuario tiene que decidir conscientemente ir a buscarlo para bloquear o desbloquear.

Apps de referencia directa: **Bloom**, **Foqos** (iOS, open source — https://github.com/awaseem/foqos), **Opal**.

### Principios fundacionales
- **Gratis, sin compras in-app, sin ads.**
- **Privacidad local primero**: todos los datos de uso del usuario quedan en el dispositivo. No hay backend de analytics ni tracking.
- **Fricción intencional**: la app debe ser fácil de *usar* pero deliberadamente difícil de *saltear*. Bypass trivial = app inservible.
- **Respeto por las APIs del sistema**: nada de hacks que pongan en riesgo la aprobación en Apple App Store o Google Play. Se usan los frameworks oficiales.

---

## 2. Arquitectura de proyectos

**Dos proyectos nativos independientes con sistema de diseño compartido.**

```
time-out-ios/       # Swift + SwiftUI
time-out-android/   # Kotlin + Jetpack Compose
design-system/      # tokens compartidos (colores, tipografía, spacing)
```

Se eligió nativo duplicado porque:
- El ~70% del código crítico vive en APIs nativas muy específicas (FamilyControls/ManagedSettings en iOS, AccessibilityService en Android) que no se benefician de un framework cross-platform.
- Foqos (referencia directa) es 100% Swift y nos sirve como mapa técnico.
- Claude Code es muy efectivo en Swift/SwiftUI y Kotlin/Compose nativos.

### 2.1 Stack iOS
- **Swift 5.9+ / SwiftUI**
- **iOS target mínimo: 17.0** (para Live Activities + Screen Time API estable)
- **SwiftData** para persistencia local
- **FamilyControls** — permiso del usuario + selección de apps vía `FamilyActivityPicker`
- **ManagedSettings** — aplicar shields (bloqueos efectivos)
- **DeviceActivity** — triggers por horario y thresholds de tiempo
- **Core NFC** — lectura/escritura de tags
- **ActivityKit** — Live Activities (estado en Lock Screen y Dynamic Island)
- **WidgetKit** — widgets en Home Screen
- **App Intents** — integración con Shortcuts del sistema
- **BackgroundTasks** — refresco en background

**Extensiones necesarias** (cada una es un target separado):
- `TimeOutShieldConfig` — define el contenido visual y textual del shield.
- `TimeOutShieldAction` — maneja los botones del shield (ej. "Usar break", "Volver").
- `TimeOutDeviceMonitor` — recibe callbacks de thresholds y cambios de horario.
- `TimeOutWidget` — widget + Live Activity.

**Entitlement requerido:** `com.apple.developer.family-controls`. Debe solicitarse a Apple manualmente vía https://developer.apple.com/contact/request/family-controls-distribution antes de poder publicar. **Trámite lento** (días o semanas). Cada extensión que use el API necesita el entitlement aprobado por separado.

**App Group compartido:** `group.com.timeout.shared` — imprescindible para que la app principal y las extensiones compartan datos (tokens de apps seleccionadas, estado de modos, etc.).

### 2.2 Stack Android
- **Kotlin 1.9+ / Jetpack Compose**
- **Min SDK: 26 (Android 8.0)** / Target SDK: 34
- **Room** para persistencia local
- **Hilt** para inyección de dependencias
- **DataStore** para preferencias simples
- **CameraX** (si en un futuro agregamos QR como fallback a NFC)

**Componentes Android clave:**
- **AccessibilityService** (`AppBlockingService`) — detecta la app en primer plano y dispara overlays de bloqueo.
- **Foreground Service** (`SessionForegroundService`) — mantiene viva la sesión de bloqueo con notificación persistente.
- **WindowManager overlay** con `TYPE_ACCESSIBILITY_OVERLAY` — equivalente al shield de iOS.
- **UsageStatsManager** — estadísticas de tiempo en pantalla y pickups.
- **NFC Foreground Dispatch** — lectura/escritura de tags NDEF.

**Permisos:**
- `BIND_ACCESSIBILITY_SERVICE` (servicio)
- `PACKAGE_USAGE_STATS` (special app access)
- `SYSTEM_ALERT_WINDOW` (overlay, fallback si accessibility overlay falla)
- `FOREGROUND_SERVICE` + `FOREGROUND_SERVICE_SPECIAL_USE`
- `POST_NOTIFICATIONS`
- `NFC`
- `QUERY_ALL_PACKAGES` (para listar apps instaladas — requiere justificación en Play Console)
- `RECEIVE_BOOT_COMPLETED` (reanudar sesiones al reiniciar)

**Declaración en Play Console:** Google Play requiere completar el Permission Declaration Form para apps que usan AccessibilityService. Hay que declarar `isAccessibilityTool="true"` en el XML del servicio y escribir una descripción clara del uso. Preparar un video demo del flujo completo ayuda a la aprobación.

---

## 3. Modelo de datos

### 3.1 Entidades principales

#### `Profile` (Modo)
Representa un modo de bloqueo creado por el usuario.
```
- id: UUID
- name: String                      // "Trabajo", "Dormir", etc.
- emoji: String                     // identificador visual
- blockingType: BlockingType        // TOTAL | TIME_LIMIT | SCHEDULE
- blockedAppTokens: [AppToken]      // tokens opacos de apps bloqueadas
- blockAdultContent: Bool
- blockGambling: Bool
- blockAppStore: Bool
- breakCount: Int                   // 0-6
- breakDurationMinutes: Int         // 1-10
- strictMode: Bool                  // si true, aplica App Uninstall Protection
- createdAt: Date
- updatedAt: Date

// Específicos de TIME_LIMIT
- dailyLimitMinutes: Int?
- blockBehavior: BlockBehavior?     // ALL_AT_ONCE | ONE_BY_ONE

// Específicos de SCHEDULE
- scheduleRules: [ScheduleRule]?

// NFC
- activationTagId: String?          // UID del tag que activa
- deactivationTagId: String?        // UID del tag que desactiva (opcional)
- deactivationMode: DeactivationMode // SAME_TAG | SPECIFIC_TAG | ANY_TAG
```

#### `ScheduleRule`
```
- id: UUID
- daysOfWeek: Set<DayOfWeek>        // LUN..DOM
- startTime: LocalTime
- endTime: LocalTime
```

#### `Session`
Una activación concreta de un modo.
```
- id: UUID
- profileId: UUID
- startedAt: Date
- endedAt: Date?                    // null si está activa
- breaksUsed: Int
- activationMethod: ActivationMethod // NFC | MANUAL | SCHEDULE
- endReason: EndReason?             // NFC_TAG | BREAK_EXPIRED | MANUAL | SCHEDULE | EMERGENCY_PASS
```

#### `UsageStats` (diario)
```
- date: LocalDate
- focusTimeSeconds: Int
- unblockedTimeSeconds: Int
- pickupsCount: Int
- notificationsCount: Int
- sessionsCount: Int
```

#### `HandbrakeCounter`
Registra el uso mensual de "frenos de mano" (emergency exits).
```
- month: YearMonth
- used: Int
- total: Int                        // default: 3
```

#### `NFCTag`
```
- id: String                        // UID del tag
- label: String                     // nombre amigable ("Tag oficina")
- createdAt: Date
```

#### `BlockedDomainList`
Lista remota de dominios de porno/apuestas (StevenBlack hosts).
```
- category: DomainCategory          // ADULT | GAMBLING
- domains: [String]
- lastUpdated: Date
```

### 3.2 Enums

```
BlockingType: TOTAL, TIME_LIMIT, SCHEDULE
BlockBehavior: ALL_AT_ONCE, ONE_BY_ONE
DeactivationMode: SAME_TAG, SPECIFIC_TAG, ANY_TAG
ActivationMethod: NFC, MANUAL, SCHEDULE
EndReason: NFC_TAG, BREAK_EXPIRED, MANUAL, SCHEDULE, EMERGENCY_PASS
DomainCategory: ADULT, GAMBLING
```

---

## 4. Estructura de navegación

La app tiene un **tab bar inferior con 4 tabs**: Home, Modos, Stats, Config.

```
TabBar
├── Home
├── Modos
│   ├── Lista de modos
│   ├── Detalle de modo
│   └── Crear/Editar modo
│       ├── Info básica (emoji, nombre)
│       ├── Tipo de bloqueo (Total | Límite | Calendario)
│       ├── Selector de apps (FamilyActivityPicker en iOS / lista en Android)
│       ├── Bloqueos especiales (porno, apuestas, app store)
│       ├── Breaks (cantidad y duración)
│       └── Asignación de tag NFC
├── Stats
│   ├── Resumen del día
│   ├── Gráfico diario/semanal/mensual
│   └── Detalle por métrica
└── Config
    ├── PIN
    ├── Strict Mode
    ├── Gestión de tags NFC
    ├── Listas de dominios (actualizar)
    ├── Tutoriales anti-bypass
    └── Sobre la app
```

---

## 5. Pantalla Home

### 5.1 Elementos
1. **Nombre de la app** (TIME OUT) en el tope.
2. **Banner de estado** — el elemento visual principal. Muestra el modo actualmente activo o "Inactivo".
3. **Contador de frenos de mano** disponibles en el mes.
4. **Accesos rápidos** (opcional, a definir en diseño): iniciar break, ver último modo usado.

### 5.2 Estados del banner

El banner cambia según el modo activo. Cada estado muestra información distinta:

| Estado | Contenido del banner |
|--------|---------------------|
| **Inactivo** | "Sin modo activo" + CTA "Tocá un tag para comenzar" |
| **Bloqueo Total** | Nombre del modo + emoji + tiempo transcurrido + apps bloqueadas (contador) + botón Break (si hay disponibles) |
| **Límite de Tiempo** | Nombre del modo + emoji + tiempo usado / tiempo restante + barra de progreso + apps bloqueadas |
| **Calendario** | Nombre del modo + emoji + ventana horaria actual ("Activo hasta 18:00") + próximo cambio |

### 5.3 Frenos de mano
Cada usuario tiene **3 frenos de mano por mes** por defecto (emergency exits). Se reinician el día 1 de cada mes. Usar un freno de mano:
- Desactiva la sesión actual inmediatamente sin requerir el tag NFC.
- Decrementa el contador mensual.
- Si el contador está en 0, el botón queda deshabilitado y muestra cuándo se renueva.
- Queda registrado en `Session.endReason = EMERGENCY_PASS`.

---

## 6. Pantalla Modos

### 6.1 Listado
- Muestra todos los modos creados por el usuario como cards.
- Cada card muestra: emoji, nombre, tipo de bloqueo (label), cantidad de apps afectadas.
- Al final del listado: botón **"+ Crear modo"**.
- Tap en un modo → pantalla de detalle/edición.
- Long-press en un modo → opciones (eliminar, duplicar).

### 6.2 Modo sin tags NFC (caso especial)
Si el usuario aún no asoció ningún tag NFC a la app:
- Solo puede tener **un único modo tipo Bloqueo Total**.
- Ese modo se activa/desactiva manualmente desde la Home.
- Las demás opciones (Límite de Tiempo, Calendario, crear más modos) aparecen **deshabilitadas visualmente** (grisadas) con un mensaje: "Asociá un tag NFC para desbloquear más modos".
- Lo mismo aplica al crear el primer modo: las opciones no disponibles aparecen grisadas.

### 6.3 Pantalla "Crear / Editar modo"

Secciones en orden:

#### 6.3.1 Información básica
- **Emoji picker** — el usuario elige un emoji del sistema.
- **Nombre** — input de texto, máx 30 caracteres.

#### 6.3.2 Tipo de bloqueo
Selector visual con 3 opciones mutuamente excluyentes:

**a) Bloqueo Total**
- Desde que se activa el modo, todas las apps seleccionadas quedan bloqueadas hasta que se desactive.
- No requiere configuración adicional.

**b) Límite de Tiempo**
- Input: minutos diarios (ej. 60 min).
- Toggle: **comportamiento al alcanzar el límite**
  - "Bloquear todas juntas" — al alcanzar el tiempo total, se bloquean todas las apps del grupo.
  - "Bloquear individualmente" — cada app tiene su propio contador.
- Nota: el tiempo se acumula cuando el modo está activo.

**c) Calendario**
- Lista editable de reglas de horario.
- Cada regla: selección de días (lun-dom) + hora de inicio + hora de fin.
- Se pueden crear múltiples reglas.
- Cuando la hora actual entra en alguna regla, el bloqueo se activa automáticamente.

#### 6.3.3 Selector de apps
- Botón "Elegir apps" → abre selector nativo.
- **iOS**: `FamilyActivityPicker` (el selector es del sistema, los tokens son opacos, no podemos mostrar nombres de apps).
- **Android**: lista de apps instaladas del usuario, buscable, con ícono y nombre (`PackageManager.getInstalledApplications`).
- Muestra contador: "X apps seleccionadas".

#### 6.3.4 Bloqueos de contenido
Tres toggles:
- **Bloquear pornografía** — activa filtro de dominios categoría ADULT.
- **Bloquear apuestas** — activa filtro de dominios categoría GAMBLING.
- **Bloquear App Store / Play Store** — impide instalar nuevas apps mientras el modo está activo (en iOS via `ManagedSettings.application.denyAppInstallation`; en Android se bloquea la app de la store con el mismo mecanismo que cualquier otra app).

#### 6.3.5 Breaks
Dos inputs:
- **Cantidad**: 0 a 6 (slider o stepper). 0 = sin breaks.
- **Duración por break**: 1 a 10 minutos.
- Los breaks se pueden activar **sin usar el tag NFC** (botón dentro de la app).
- Al iniciar un break, se desactiva el shield durante la duración; al finalizar, se reactiva automáticamente.

#### 6.3.6 Tag NFC (asignación)
- Botón "Escribir tag NFC".
- El usuario acerca el tag → la app escribe el UUID del modo en el tag (formato NDEF).
- Opciones avanzadas:
  - **Modo de desactivación**:
    - `SAME_TAG` — el mismo tag que activó desactiva (default).
    - `SPECIFIC_TAG` — requiere un tag específico distinto (mayor fricción, permite setups como "tag en otra habitación").
    - `ANY_TAG` — cualquier tag registrado en la app puede desactivar.

#### 6.3.7 Botón Guardar
- Valida que haya al menos 1 app seleccionada (o al menos un toggle de bloqueo de contenido activo).
- Persiste el modo.
- Si es edición, pregunta si aplicar cambios a la sesión activa (si la hubiera).

---

## 7. Pantalla Stats

### 7.1 Métricas a mostrar

**Resumen del día:**
- Tiempo en concentración (suma de duraciones de sesiones activas).
- Tiempo desbloqueado (tiempo con el teléfono usado fuera de sesiones).
- Pickups (cantidad de veces que se tomó el teléfono).
- Notificaciones recibidas.

**Gráfico diario:**
- Barras o línea mostrando el uso del teléfono por hora del día.
- Toggle para cambiar entre: Día / Semana / Mes.

**Detalle por modo (opcional para v1):**
- Cuántas sesiones de cada modo se activaron.
- Promedio de duración por modo.

### 7.2 Fuentes de datos
- **iOS**: `DeviceActivityReport` + datos locales de `Session`.
- **Android**: `UsageStatsManager.queryUsageStats` + `queryEvents` para pickups + `NotificationListenerService` para conteo de notificaciones.

---

## 8. Pantalla Config

Secciones:

### 8.1 Seguridad
- **PIN code** — el usuario configura un PIN de 4 dígitos que se requiere para:
  - Desactivar un modo en strict mode sin tag NFC.
  - Modificar configuración de strict mode.
  - Eliminar modos durante una sesión activa.
- **Strict Mode global** — toggle que aplica App Uninstall Protection durante sesiones.

### 8.2 Tags NFC
- Lista de tags registrados.
- Agregar nuevo tag.
- Eliminar tag.
- Renombrar tag.

### 8.3 Listas de dominios
- Última actualización de lista ADULT / GAMBLING.
- Botón "Actualizar ahora" — descarga desde StevenBlack hosts.

### 8.4 Tutoriales anti-bypass (opcional, avanzado)
- **iOS**: guía paso a paso para configurar Shortcut Automation "Al abrir Ajustes → iniciar sesión TIME OUT".
- **iOS**: guía para configurar Screen Time Passcode del sistema.
- **Android**: guía para habilitar Device Owner vía ADB (con comandos exactos).

### 8.5 Sobre la app
- Versión, licencias, links a código fuente.

---

## 9. Mecánica de bloqueo

### 9.1 iOS — Shields vía Screen Time API

El flujo completo:

1. **Onboarding**: al abrir la app por primera vez, pedir autorización de Family Controls con `AuthorizationCenter.shared.requestAuthorization(for: .individual)`.
2. **Selección de apps**: presentar `FamilyActivityPicker` al usuario dentro del flujo de crear modo. Guardar el `FamilyActivitySelection` resultante (contiene tokens opacos).
3. **Activar modo**: cuando el usuario toca un tag NFC:
   - Resolver qué profile corresponde al UUID del tag.
   - `ManagedSettingsStore().shield.applications = profile.selection.applicationTokens`
   - `ManagedSettingsStore().shield.webDomainCategories = ...` (para adult/gambling)
   - Si es tipo SCHEDULE o TIME_LIMIT: registrar `DeviceActivitySchedule` o `DeviceActivityEvent` en `DeviceActivityCenter`.
   - Iniciar Live Activity con `ActivityKit`.
4. **Mientras está activo**: el sistema muestra el shield de TIME OUT cuando el usuario abre una app bloqueada. El shield se configura en `TimeOutShieldConfig` extension.
5. **Desactivar modo**: al tocar el tag de desactivación:
   - `ManagedSettingsStore().clearAllSettings()`
   - `DeviceActivityCenter().stopMonitoring()`
   - Finalizar Live Activity.

### 9.2 Android — Overlays vía AccessibilityService

El flujo:

1. **Onboarding**: pedir al usuario habilitar el AccessibilityService de TIME OUT en Ajustes → Accesibilidad → TIME OUT. Deep link: `Settings.ACTION_ACCESSIBILITY_SETTINGS`.
2. **Selección de apps**: mostrar lista de apps instaladas con `PackageManager.getInstalledApplications(MATCH_ALL)`.
3. **Activar modo**: al tocar el tag NFC, el profile queda marcado como activo en la DB. El `AppBlockingService` lee el estado actual.
4. **Detección**: el servicio escucha `TYPE_WINDOW_STATE_CHANGED`. Cuando detecta que la app en primer plano está en la lista de bloqueadas del modo activo:
   - Infla un overlay con `WindowManager.addView()` usando `TYPE_ACCESSIBILITY_OVERLAY`.
   - El overlay cubre la pantalla con el "shield" (equivalente al de iOS).
   - El overlay tiene botones "Volver", "Usar break" (si disponible), "Freno de mano".
5. **Bloqueo de URLs**: cuando se detecta un navegador (Chrome, Firefox, etc.), leer el nodo del URL bar con `canRetrieveWindowContent`, matchear contra `BlockedDomainList`, y si hay match, mostrar overlay.
6. **Foreground Service**: mientras hay un modo activo, mantener un `SessionForegroundService` con notificación persistente tipo `FOREGROUND_SERVICE_TYPE_SPECIAL_USE`.

### 9.3 Detección de intento de desinstalación (Strict Mode)

**iOS:**
- `ManagedSettingsStore().application.denyAppRemoval = true` durante la sesión.
- `ManagedSettingsStore().dateAndTime.requireAutomaticDateAndTime = true` para que no pueda saltarse schedules cambiando la hora.

**Android:**
- En el AccessibilityService, detectar cuando se abre `com.android.settings` y el contenido de la pantalla hace referencia a TIME OUT (buscar el package name en los nodos).
- Al detectarlo, lanzar un overlay que requiere PIN para continuar.
- Mismo mecanismo para detectar cuando el usuario intenta desactivar el AccessibilityService mismo.

---

## 10. Mecánica de NFC

### 10.1 Formato del tag
Los tags usan **NDEF** con un registro de tipo URI:
```
https://timeout.app/profile/<UUID-DEL-MODO>
```

Esto tiene doble beneficio:
- Si la app está instalada, se captura vía URL scheme y activa el modo correspondiente.
- Si la app no está instalada, el usuario ve un link que lo puede llevar a la App Store / Play Store.

### 10.2 Escritura de tags
- **iOS**: `NFCNDEFReaderSession` con `beginTagReading()`, escritura con `writeNDEF`. Requiere entitlement `com.apple.developer.nfc.readerSession.formats`.
- **Android**: `NfcAdapter.ACTION_NDEF_DISCOVERED` en un intent-filter de una Activity dedicada a escritura, o `enableForegroundDispatch` para escritura controlada.

### 10.3 Lectura pasiva (activación)
- **iOS**: `NFCNDEFReaderSession` se puede lanzar desde el background solo si la app registra un URL scheme. En iOS 13+ el sistema puede lanzar la app automáticamente al leer un tag NDEF con URL que matchea el Associated Domain.
- **Android**: la app declara un `intent-filter` con `ACTION_NDEF_DISCOVERED` para el dominio `timeout.app`, así Android lanza automáticamente TIME OUT cuando se lee un tag sin necesidad de que la app esté abierta.

### 10.4 Validación de tag
Antes de aceptar un tag como válido para activar/desactivar:
1. Parsear el UUID del NDEF.
2. Resolver el profile asociado en la DB local.
3. Según `DeactivationMode`, validar que el tag leído sea el correcto.
4. Si falla la validación, mostrar mensaje al usuario y no hacer nada.

---

## 11. Listas de dominios bloqueados

### 11.1 Fuente
**StevenBlack/hosts** — https://github.com/StevenBlack/hosts. Se usan dos listas específicas:
- `alternates/gambling/hosts` — apuestas.
- `alternates/porn/hosts` — contenido adulto.

### 11.2 Actualización
- Al primer lanzamiento: descargar ambas listas y persistirlas en DB.
- Actualización automática **semanal** en background (silencioso).
- Botón manual en Config → "Actualizar listas".
- Las listas son texto plano con formato hosts: `0.0.0.0 domain.com`. Parsear extrayendo solo el dominio.

### 11.3 Aplicación del filtro
- **iOS**: `ManagedSettingsStore().webContent.blockedByFilter = .specific(domains)` para el conjunto activo. **Nota importante**: para Safari, el modo `.all(except:)` funciona mejor que `.specific()`.
- **Android**: el AccessibilityService lee la URL del navegador activo desde los nodos de accesibilidad y matchea contra la lista. Si matchea, lanza overlay.

---

## 12. Live Activities (solo iOS)

Mientras hay un modo activo, se muestra una Live Activity en:
- Lock Screen (card expandida).
- Dynamic Island (vista compacta y expandida en iPhones 14 Pro+).

Contenido:
- Emoji + nombre del modo.
- Tiempo transcurrido.
- Tiempo restante (si aplica, para TIME_LIMIT o SCHEDULE).
- Botón para iniciar break (si hay disponibles).

Se implementa con `ActivityKit` + un widget target. El estado se actualiza desde el Device Activity Monitor extension o desde la app principal cuando corresponde.

---

## 13. Reglas de negocio clave

### 13.1 Un solo modo activo a la vez
No pueden coexistir dos sesiones activas. Si el usuario activa un modo mientras otro está corriendo, el primero se cierra automáticamente con `endReason = MANUAL` antes de iniciar el segundo.

### 13.2 Estado de breaks
- Los breaks consumidos se registran en `Session.breaksUsed`.
- Al finalizar un break, el shield se reactiva automáticamente (iOS: re-aplicar ManagedSettings; Android: overlay vuelve a dispararse).
- Si no quedan breaks disponibles, el botón se deshabilita.
- Los breaks se resetean al iniciar una nueva sesión (no son globales).

### 13.3 Strict Mode + desactivación
Cuando `profile.strictMode = true`:
- No se puede editar el modo mientras la sesión está activa.
- No se puede desinstalar TIME OUT (iOS: via `denyAppRemoval`).
- Cambiar la configuración requiere PIN.
- La sesión solo puede terminarse con el tag NFC correspondiente o con un freno de mano.

### 13.4 Frenos de mano
- 3 por mes, por usuario.
- Se resetean el día 1 de cada mes a las 00:00 hora local.
- El contador persiste en `HandbrakeCounter`.
- Al usarlos, termina la sesión actual inmediatamente y desactiva todos los shields.

### 13.5 Condiciones "grisadas" (estado inicial)
El usuario NO tiene tags NFC registrados →
- Solo puede crear **un único modo**.
- Ese modo solo puede ser **Bloqueo Total**.
- Las opciones TIME_LIMIT, SCHEDULE, "crear otro modo" aparecen visualmente deshabilitadas con un tooltip/mensaje explicativo.

Al registrar el primer tag → se desbloquean todas las opciones.

### 13.6 Migración / upgrade de tags
Si el usuario elimina un tag que estaba asignado a un modo, el modo se marca como "sin tag" y vuelve a la restricción anterior hasta reasignarse.

---

## 14. Anti-bypass (seguridad por capas)

Técnicas implementadas, ordenadas de más simple a más avanzada:

### Capa 1 — Built-in
- **PIN propio** para cambios sensibles.
- **Frenos de mano limitados** (3/mes).
- **Tag NFC físico** como fricción base.

### Capa 2 — Strict Mode (opt-in por modo)
- **iOS**: App Uninstall Protection + bloqueo de cambio de hora/fecha.
- **Android**: detección de Ajustes → overlay con PIN.
- Solo se puede desactivar fuera de sesión.

### Capa 3 — Nuclear (tutoriales guiados, opcional)
- **iOS**: usuario configura Shortcuts Automation para que al abrir Ajustes se active automáticamente una sesión.
- **iOS**: usuario configura Screen Time Passcode del sistema.
- **Android**: usuario ejecuta `adb shell dpm set-device-owner` una sola vez (requiere PC + cable).

Ninguna de estas capas garantiza protección 100%. iOS siempre permite revocar el permiso de Screen Time desde Ajustes. Android permite reinicio en modo seguro. Documentar esto honestamente al usuario.

---

## 15. Reglas de desarrollo

### 15.1 Naming
- Swift: `UpperCamelCase` para tipos, `lowerCamelCase` para propiedades y métodos.
- Kotlin: idem Swift. Composables en `UpperCamelCase`.
- Archivos: un tipo principal por archivo, nombre del archivo = nombre del tipo.

### 15.2 Estructura iOS
```
Foqos/
├── Views/              # SwiftUI views por pantalla
├── Components/         # Componentes reusables
├── Models/             # Entidades SwiftData
│   └── Strategies/     # Estrategias de bloqueo (una por tipo)
├── Managers/           # Servicios singleton (BlockingManager, NFCManager, etc.)
├── Utils/              # Helpers
├── Intents/            # App Intents para Shortcuts
└── Extensions/         # Extensions de tipos del sistema
```

### 15.3 Estructura Android
```
app/src/main/kotlin/com/timeout/
├── ui/                 # Composables
│   ├── home/
│   ├── modes/
│   ├── stats/
│   └── config/
├── data/
│   ├── db/             # Room entities + DAOs
│   ├── repository/
│   └── remote/         # descargas StevenBlack hosts
├── domain/             # Modelos de dominio + use cases
├── service/            # AccessibilityService + Foreground Service
├── nfc/                # NFCManager
├── blocking/           # Lógica de bloqueo (overlay, detección)
└── util/
```

### 15.4 Testing
- Tests unitarios para lógica de dominio (cálculo de schedules, validación de tags, conteo de frenos).
- Tests de integración para flujos críticos (crear modo, activar modo, aplicar shield).
- **Testing manual requerido** en dispositivo físico para NFC, AccessibilityService, Screen Time API.

### 15.5 Privacidad y datos
- **Cero analytics de terceros**. Ni Firebase, ni Amplitude, ni nada.
- **Cero backend propio** en v1. Todo local.
- La única conexión externa permitida es descargar StevenBlack hosts desde GitHub.
- En el futuro, si se agrega sincronización, debe ser end-to-end encrypted.

---

## 16. Hitos de desarrollo sugeridos

**Fase 1 — Scaffolding**
- Setup de ambos proyectos con stack base.
- Navegación de 4 tabs con pantallas placeholder.
- Modelo de datos + persistencia local.

**Fase 2 — Modos (sin bloqueo real)**
- CRUD de modos completo.
- Selector de apps funcional.
- UI de los 3 tipos de bloqueo.
- Lógica de estados grisados.

**Fase 3 — NFC**
- Lectura y escritura de tags.
- Asociación de tag a modo.
- Deep links desde tags.

**Fase 4 — Bloqueo Android**
- AccessibilityService + overlay.
- Foreground Service.
- UsageStatsManager para stats.

**Fase 5 — Bloqueo iOS**
- Autorización Family Controls.
- ManagedSettings + shield extensions.
- DeviceActivity para horarios y límites.

**Fase 6 — Live Activities + Widget (iOS)**
- ActivityKit setup.
- Widget de Home Screen.

**Fase 7 — Filtros de contenido**
- Descarga de StevenBlack hosts.
- Filtro de URLs en ambos OS.

**Fase 8 — Anti-bypass**
- PIN code.
- Strict Mode.
- Tutoriales guiados.

**Fase 9 — Stats completas**
- Gráficos diario/semanal/mensual.
- Historial por modo.

**Fase 10 — Pulido**
- Onboarding completo.
- Manejo de edge cases (tag perdido, permisos revocados, etc.).
- Copy final.

---

## 17. Infraestructura y costos

### 17.1 Principio

TIME OUT es una app **local-first sin backend propio**. Todos los datos del usuario viven en el dispositivo. No hay cuentas de usuario, no hay sincronización en la nube, no hay analytics. Esto hace que los costos operativos sean casi nulos y escalen de forma plana: 100 o 100.000 usuarios cuestan lo mismo.

### 17.2 Qué vive dónde

| Componente | Dónde vive | Costo |
|---|---|---|
| Datos del usuario (modos, sesiones, stats) | Dispositivo (SwiftData / Room) | $0 |
| Bloqueo de apps | SO (ManagedSettings / AccessibilityService) | $0 |
| Tags NFC (lectura/escritura) | Dispositivo | $0 |
| Listas de dominios (StevenBlack hosts) | GitHub público (descarga directa) | $0 |
| Landing web de deep links | Servidor propio o GitHub Pages | $0 |
| Distribución de la app | App Store + Google Play | Incluido en membresía de developer |

### 17.3 Descarga de StevenBlack hosts

La app descarga las listas directamente desde GitHub raw:
```
https://raw.githubusercontent.com/StevenBlack/hosts/master/alternates/gambling/hosts
https://raw.githubusercontent.com/StevenBlack/hosts/master/alternates/porn/hosts
```

- Frecuencia: actualización semanal en background + botón manual en Config.
- Cada usuario hace ~8 requests/mes a GitHub. GitHub raw es gratis.
- No requiere proxy intermedio.

### 17.4 Landing web de deep links

Los tags NFC escriben URLs del tipo `https://<dominio>/profile/<UUID>`. Cuando se escanea un tag:
- **Con la app instalada**: el SO abre TIME OUT directamente (Universal Links en iOS, App Links en Android). No hay request HTTP al servidor.
- **Sin la app instalada**: el navegador carga la URL, que debe mostrar una landing estática explicando qué es TIME OUT con links a App Store y Google Play.

**Hosting**: servidor propio existente del emprendimiento. La landing es estática (HTML + CSS + imágenes), no necesita lógica server-side ni conoce el UUID. Como fallback o alternativa: GitHub Pages (gratis, ilimitado).

**Archivos imprescindibles en la raíz del dominio** para que funcionen los deep links:
- `/.well-known/apple-app-site-association` (sin extensión, JSON, servido como `application/json`) — para iOS Universal Links.
- `/.well-known/assetlinks.json` — para Android App Links.

Ambos son archivos estáticos que se generan una sola vez con los bundle IDs y team IDs correspondientes, y se suben al servidor. No requieren mantenimiento.

### 17.5 Dominio

Requerido. Costo recurrente único.
- Opción preferida: algo corto y relacionado (ej. `timeoutapp.io`, `gettimeout.app`).
- Registro en Cloudflare o Namecheap.
- Costo: **~$15 USD/año** según TLD (`.app` y `.io` están en ese rango; `.com` ~$10).

### 17.6 Membresías de publicación

- **Apple Developer Program**: $99 USD/año. Obligatorio para publicar en App Store, TestFlight, y para solicitar el entitlement `com.apple.developer.family-controls`.
- **Google Play Developer**: $25 USD, pago único de por vida.

### 17.7 Resumen de costos

| Concepto | Año 1 | Año 2+ |
|---|---|---|
| Dominio | $15 | $15 |
| Landing estática | $0 (servidor propio existente) | $0 |
| Backend / bases de datos | $0 | $0 |
| Apple Developer | $99 | $99 |
| Google Play | $25 | $0 |
| **Total** | **~$139 USD** | **~$114 USD** |

Los costos son **fijos e independientes del número de usuarios**.

### 17.8 Qué NO se usa (explícitamente)

Para mantener el modelo sin costos por usuario, en v1 **no se implementa** nada de lo siguiente:
- Cuentas de usuario / sistema de auth.
- Sincronización entre dispositivos.
- Analytics de terceros (Firebase, Amplitude, Mixpanel, etc.).
- Crash reporting de terceros (Sentry, Bugsnag). Si se necesita más adelante, preferir herramientas con tier gratuito generoso.
- Push notifications vía servidor propio (si en el futuro se necesitan notifs programadas, se usan notificaciones locales, que no requieren servidor).
- Backend para features sociales (streaks compartidos, accountability partners, leaderboards).

Si en el futuro se quiere agregar sincronización entre dispositivos del mismo usuario, la opción sin costos es:
- **iOS**: CloudKit (Apple hostea, gratis para el developer).
- **Android**: Google Drive API con scope de app-specific storage (gratis).

Evitar en todos los casos bases de datos gestionadas o backends propios hasta que haya una razón comercial clara.

### 17.9 Modelo de monetización

La app es **100% gratis, sin compras in-app, sin anuncios**. Esto se documenta explícitamente en la App Store y Play Store para alinear expectativas.

Fuentes opcionales de ingreso compatibles con el principio anterior:
- **Donaciones voluntarias** (Buy Me a Coffee, GitHub Sponsors). Link visible en Config → Sobre la app, nunca como interstitial ni pop-up.
- **Venta opcional de tags NFC brandeados**. Tags NTAG213 con logo + tarjeta, vendidos en packs (3 o 5 unidades). La app funciona con cualquier tag genérico del mercado: los tags de marca son un producto físico opcional, no una feature gate.

Ninguna feature de la app está detrás de paywall. El modelo es el mismo que Foqos.

---

## 18. Referencias técnicas

- **Foqos (iOS, open source, MIT)**: https://github.com/awaseem/foqos — referencia directa.
- **Foqos Android port**: https://github.com/nish261/foqos-android
- **StevenBlack hosts**: https://github.com/StevenBlack/hosts
- **Apple FamilyControls docs**: https://developer.apple.com/documentation/familycontrols
- **Apple ManagedSettings docs**: https://developer.apple.com/documentation/managedsettings
- **Apple DeviceActivity docs**: https://developer.apple.com/documentation/deviceactivity
- **Android AccessibilityService**: https://developer.android.com/guide/topics/ui/accessibility/service
- **Request Family Controls entitlement**: https://developer.apple.com/contact/request/family-controls-distribution
- **Google Play AccessibilityService policy**: https://support.google.com/googleplay/android-developer/answer/10964491

---

## 19. Notas finales para Claude Code

- **Prioridad absoluta**: privacidad del usuario, respeto por APIs oficiales, cero hacks que pongan en riesgo la aprobación en stores.
- Cuando una API del sistema tenga bugs conocidos (ej. tokens aleatorios en Shield extensions de iOS), documentarlo en comentarios + manejar el error gracefully.
- Preferir **código legible y modular** sobre código clever. Este proyecto va a tener mucho mantenimiento por diferencias entre versiones de OS.
- Ningún texto de UI hardcodeado en código — toda string va a un archivo de localización (Localizable.strings en iOS, strings.xml en Android). Idiomas iniciales: **español** e **inglés**.
- Commits pequeños, mensajes descriptivos en español o inglés (consistente).
- Sin dependencias opinadas cuando el estándar de la plataforma alcanza: usar `URLSession` antes que Alamofire, `OkHttp` antes que Retrofit si el uso es simple, SwiftData antes que Realm, Room antes que cualquier otra cosa.
