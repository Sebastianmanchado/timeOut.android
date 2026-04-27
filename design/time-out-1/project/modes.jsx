// TIME OUT — Modes screen, 3 variants
// Depends on TOKENS, SPACE, RADIUS, TYPE from tokens.jsx and Icon from home.jsx

// ─── Extra icons for this screen ─────────────────────────────────────
const ModeIcon = {
  plus: (c) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M12 5v14M5 12h14" stroke={c} strokeWidth="1.6" strokeLinecap="round"/>
    </svg>
  ),
  chevron: (c) => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <path d="M9 6l6 6-6 6" stroke={c} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  dot: (c) => (
    <svg width="6" height="6" viewBox="0 0 6 6"><circle cx="3" cy="3" r="3" fill={c}/></svg>
  ),
  tag: (c) => (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
      <path d="M20 12l-8 8-9-9V3h8l9 9z" stroke={c} strokeWidth="1.4" strokeLinejoin="round"/>
      <circle cx="7.5" cy="7.5" r="1.3" fill={c}/>
    </svg>
  ),
  hand: (c) => (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
      <path d="M7 11V5a1.5 1.5 0 013 0v5M10 10V4a1.5 1.5 0 013 0v6M13 10V5a1.5 1.5 0 013 0v6M16 10V7a1.5 1.5 0 013 0v8a6 6 0 01-6 6h-1.5a5 5 0 01-3.8-1.7L4 16a1.8 1.8 0 012.5-2.5L7 14" stroke={c} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  search: (c) => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <circle cx="11" cy="11" r="7" stroke={c} strokeWidth="1.4"/>
      <path d="M20 20l-4-4" stroke={c} strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  ),
  sort: (c) => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path d="M3 6h18M6 12h12M10 18h4" stroke={c} strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  ),
};

// ─── Shared mode data ────────────────────────────────────────────────
// Each mode: { id, name, emoji, color, type, apps, trigger, triggerDetail, active }
// type: 'total' | 'limit' | 'schedule'
// trigger: 'nfc' | 'schedule' | 'manual'
const MODES = [
  {
    id: 'trabajo', name: 'Trabajo', emoji: '🎯', accentKey: 'primary',
    type: 'total', typeLabel: 'Bloqueo total',
    apps: 18, trigger: 'nfc', triggerDetail: 'Tag · Escritorio',
    active: true, elapsed: '2h 14m',
  },
  {
    id: 'estudio', name: 'Estudio', emoji: '📚', accentKey: 'accent',
    type: 'schedule', typeLabel: 'Calendario',
    apps: 24, trigger: 'schedule', triggerDetail: 'Lun–Vie · 08:00–18:00',
    active: false,
  },
  {
    id: 'redes', name: 'Redes sociales', emoji: '📱', accentKey: 'warning',
    type: 'limit', typeLabel: 'Límite · 60 min/día',
    apps: 6, trigger: 'manual', triggerDetail: 'Siempre activo',
    active: false,
  },
  {
    id: 'lectura', name: 'Lectura', emoji: '🌙', accentKey: 'accent',
    type: 'total', typeLabel: 'Bloqueo total',
    apps: 32, trigger: 'nfc', triggerDetail: 'Tag · Mesa de luz',
    active: false,
  },
  {
    id: 'gym', name: 'Gym', emoji: '🏋️', accentKey: 'primary',
    type: 'total', typeLabel: 'Bloqueo total · 90 min',
    apps: 14, trigger: 'nfc', triggerDetail: 'Tag · Locker',
    active: false,
  },
  {
    id: 'dormir', name: 'Dormir', emoji: '😴', accentKey: 'accent',
    type: 'schedule', typeLabel: 'Calendario',
    apps: 41, trigger: 'schedule', triggerDetail: 'Todos los días · 23:00–07:00',
    active: false,
  },
];

const TEMPLATES = [
  { emoji: '🧘', name: 'Meditación', desc: 'Todo salvo música' },
  { emoji: '🍽️', name: 'Comida', desc: 'Sin pantalla en la mesa' },
  { emoji: '✈️', name: 'Viaje', desc: 'Solo mapas y música' },
];

// ─── Reusable: screen chrome ─────────────────────────────────────────
function ScreenFrame({ t, dark, children }) {
  return (
    <div style={{
      width: 390, height: 844, borderRadius: 52, overflow: 'hidden',
      background: t.bg, position: 'relative', fontFamily: TYPE.sans,
      boxShadow: dark
        ? '0 40px 100px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.04)'
        : '0 40px 100px rgba(60,40,20,0.12), 0 0 0 1px rgba(0,0,0,0.05)',
      WebkitFontSmoothing: 'antialiased',
    }}>
      <div style={{
        position: 'absolute', top: 11, left: '50%', transform: 'translateX(-50%)',
        width: 122, height: 35, borderRadius: 20, background: '#000', zIndex: 50,
      }} />
      {children}
      <div style={{
        position: 'absolute', bottom: 6, left: '50%', transform: 'translateX(-50%)',
        width: 134, height: 5, borderRadius: 999,
        background: dark ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.2)',
      }} />
    </div>
  );
}

function StatusBarM({ t }) {
  const c = t.textPrimary;
  return (
    <div style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '14px 28px 6px', fontFamily: TYPE.sans, fontSize: 15, fontWeight: 600,
      color: c, letterSpacing: -0.2,
    }}>
      <span>9:41</span>
      <span style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
        <svg width="17" height="11" viewBox="0 0 17 11"><path d="M1 10h1.5V7.5H1V10zm3.5 0H6V5.5H4.5V10zM8 10h1.5V3H8v7zm3.5 0H13V.5h-1.5V10z" fill={c}/></svg>
        <svg width="14" height="11" viewBox="0 0 14 11" fill="none">
          <path d="M7 3.5c1.7 0 3.2.6 4.3 1.6l1-1A8 8 0 0 0 7 1.8 8 8 0 0 0 1.7 4l1 1A6 6 0 0 1 7 3.5z" fill={c}/>
          <circle cx="7" cy="8.2" r="1.3" fill={c}/>
        </svg>
        <div style={{ width: 24, height: 11, border: `1px solid ${c}`, borderRadius: 3, opacity: 0.4, position: 'relative' }}>
          <div style={{ position: 'absolute', inset: 1.5, width: 18, background: c, borderRadius: 1.5 }} />
        </div>
      </span>
    </div>
  );
}

function TabBarM({ t }) {
  const items = [
    { k: 'home', label: 'Home', icon: Icon.home, on: false },
    { k: 'modes', label: 'Modos', icon: Icon.modes, on: true },
    { k: 'stats', label: 'Stats', icon: Icon.stats, on: false },
    { k: 'config', label: 'Config', icon: Icon.config, on: false },
  ];
  return (
    <div style={{
      position: 'absolute', left: 16, right: 16, bottom: 20,
      background: t.surface, border: `1px solid ${t.border}`, borderRadius: RADIUS.xl,
      padding: '10px 8px', display: 'flex', justifyContent: 'space-around',
      boxShadow: '0 8px 24px rgba(0,0,0,0.04)',
    }}>
      {items.map(it => {
        const c = it.on ? t.textPrimary : t.textTertiary;
        return (
          <div key={it.k} style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            gap: 4, padding: '6px 14px', borderRadius: RADIUS.md,
            background: it.on ? t.surfaceAlt : 'transparent', minWidth: 58,
          }}>
            {it.icon(c)}
            <span style={{
              fontFamily: TYPE.sans, fontSize: 10, fontWeight: it.on ? 600 : 500,
              color: c, letterSpacing: 0.2,
            }}>{it.label}</span>
          </div>
        );
      })}
    </div>
  );
}

// Helper: get trigger icon + label
function triggerMeta(trigger) {
  if (trigger === 'nfc') return { icon: Icon.nfc, label: 'NFC' };
  if (trigger === 'schedule') return { icon: Icon.calendar, label: 'Horario' };
  return { icon: ModeIcon.hand, label: 'Manual' };
}

// Helper: type icon
function typeIcon(type, c) {
  if (type === 'total') {
    return <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="16" height="16" rx="3" fill={c}/></svg>;
  }
  if (type === 'limit') {
    return Icon.clock(c);
  }
  return Icon.calendar(c);
}

// ═══════════════════════════════════════════════════════════════════
// VARIANT 1 — Lista clásica, modo activo destacado
// ═══════════════════════════════════════════════════════════════════
function ModesV1({ t, dark }) {
  const active = MODES.find(m => m.active);
  const inactive = MODES.filter(m => !m.active);

  return (
    <ScreenFrame t={t} dark={dark}>
      <StatusBarM t={t} />

      {/* Header */}
      <div style={{ padding: '16px 24px 8px' }}>
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
          marginBottom: 4,
        }}>
          <div>
            <div style={{
              fontFamily: TYPE.sans, fontSize: 11, fontWeight: 500,
              letterSpacing: 2.5, textTransform: 'uppercase',
              color: t.textTertiary, marginBottom: 6,
            }}>Modos</div>
            <div style={{
              fontFamily: TYPE.serif, fontSize: 40, lineHeight: 1,
              color: t.textPrimary, letterSpacing: -1, fontStyle: 'italic',
            }}>Tus rutinas</div>
          </div>
          <div style={{
            width: 38, height: 38, borderRadius: RADIUS.pill,
            background: t.surface, border: `1px solid ${t.border}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            {ModeIcon.sort(t.textSecondary)}
          </div>
        </div>
        <div style={{
          fontFamily: TYPE.sans, fontSize: 13, color: t.textSecondary,
          marginTop: 10,
        }}>
          {MODES.length} modos · {MODES.filter(m => m.trigger === 'nfc').length} tags NFC
        </div>
      </div>

      {/* Scrollable body */}
      <div style={{
        position: 'absolute', top: 140, left: 0, right: 0, bottom: 100,
        overflow: 'hidden', padding: '4px 20px 20px',
      }}>
        {/* Active mode — large card */}
        {active && (
          <div style={{
            padding: '20px 20px 18px', borderRadius: RADIUS.xl,
            background: t.tintFocus, border: `1px solid ${t.border}`,
            position: 'relative', overflow: 'hidden', marginBottom: 16,
          }}>
            <div style={{
              position: 'absolute', top: -60, right: -60,
              width: 180, height: 180, borderRadius: '50%',
              background: `radial-gradient(circle, ${t.primary}18, transparent 70%)`,
            }} />
            <div style={{
              display: 'flex', alignItems: 'center', gap: 8, position: 'relative',
              marginBottom: 14,
            }}>
              <div style={{
                width: 8, height: 8, borderRadius: RADIUS.pill,
                background: t.primary,
                boxShadow: `0 0 0 4px ${t.primary}25`,
              }} />
              <span style={{
                fontFamily: TYPE.sans, fontSize: 10.5, fontWeight: 600,
                letterSpacing: 2, textTransform: 'uppercase', color: t.primary,
              }}>Activo ahora</span>
            </div>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 14, position: 'relative',
              marginBottom: 14,
            }}>
              <div style={{
                width: 52, height: 52, borderRadius: RADIUS.lg,
                background: t.surface, border: `1px solid ${t.border}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 26,
              }}>{active.emoji}</div>
              <div style={{ flex: 1 }}>
                <div style={{
                  fontFamily: TYPE.serif, fontSize: 26, lineHeight: 1.05,
                  color: t.textPrimary, fontStyle: 'italic', letterSpacing: -0.5,
                }}>{active.name}</div>
                <div style={{
                  fontFamily: TYPE.sans, fontSize: 12.5, color: t.textSecondary,
                  marginTop: 2,
                }}>{active.typeLabel} · {active.apps} apps</div>
              </div>
            </div>
            <div style={{
              display: 'flex', gap: 8, position: 'relative',
            }}>
              <div style={{
                flex: 1, padding: '10px 12px', borderRadius: RADIUS.md,
                background: t.surface, border: `1px solid ${t.border}`,
                display: 'flex', alignItems: 'center', gap: 8,
              }}>
                {Icon.clock(t.textSecondary)}
                <div>
                  <div style={{ fontSize: 10, color: t.textTertiary, letterSpacing: 1, textTransform: 'uppercase' }}>Transcurrido</div>
                  <div style={{ fontFamily: TYPE.serif, fontSize: 15, color: t.textPrimary, fontStyle: 'italic' }}>{active.elapsed}</div>
                </div>
              </div>
              <div style={{
                padding: '10px 16px', borderRadius: RADIUS.md,
                background: t.textPrimary, color: t.bg,
                display: 'flex', alignItems: 'center',
                fontFamily: TYPE.sans, fontSize: 12.5, fontWeight: 600,
              }}>
                Ver detalle
              </div>
            </div>
          </div>
        )}

        {/* Section label */}
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
          padding: '4px 4px 10px',
        }}>
          <div style={{
            fontFamily: TYPE.sans, fontSize: 11, fontWeight: 500,
            letterSpacing: 2.5, textTransform: 'uppercase',
            color: t.textTertiary,
          }}>Otros modos</div>
          <div style={{
            fontFamily: TYPE.sans, fontSize: 11, color: t.textTertiary,
          }}>{inactive.length}</div>
        </div>

        {/* List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {inactive.slice(0, 4).map(m => {
            const tm = triggerMeta(m.trigger);
            return (
              <div key={m.id} style={{
                padding: '14px 16px', borderRadius: RADIUS.lg,
                background: t.bgElevated, border: `1px solid ${t.border}`,
                display: 'flex', alignItems: 'center', gap: 12,
              }}>
                <div style={{
                  width: 40, height: 40, borderRadius: RADIUS.md,
                  background: t.surface, border: `1px solid ${t.border}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 20,
                }}>{m.emoji}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{
                    fontFamily: TYPE.sans, fontSize: 14.5, fontWeight: 500,
                    color: t.textPrimary, marginBottom: 3,
                  }}>{m.name}</div>
                  <div style={{
                    display: 'flex', alignItems: 'center', gap: 6,
                    fontFamily: TYPE.sans, fontSize: 11.5, color: t.textSecondary,
                  }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      {tm.icon(t.textTertiary)}
                      {m.triggerDetail}
                    </span>
                  </div>
                </div>
                <div style={{ color: t.textTertiary }}>
                  {ModeIcon.chevron(t.textTertiary)}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Floating + button */}
      <div style={{
        position: 'absolute', right: 20, bottom: 102,
        width: 54, height: 54, borderRadius: RADIUS.pill,
        background: t.textPrimary, color: t.bg,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: dark ? '0 10px 30px rgba(0,0,0,0.5)' : '0 10px 30px rgba(60,40,20,0.25)',
        zIndex: 40,
      }}>
        {ModeIcon.plus(t.bg)}
      </div>

      <TabBarM t={t} />
    </ScreenFrame>
  );
}

// ═══════════════════════════════════════════════════════════════════
// VARIANT 2 — Grid 2-col, tipo "deck de cartas"
// ═══════════════════════════════════════════════════════════════════
function ModesV2({ t, dark }) {
  const cardBg = (m) => {
    if (m.active) return t.tintFocus;
    if (m.trigger === 'schedule') return t.tintSchedule;
    if (m.trigger === 'nfc') return t.tintInactive;
    return t.tintLimit;
  };

  return (
    <ScreenFrame t={t} dark={dark}>
      <StatusBarM t={t} />

      {/* Header */}
      <div style={{ padding: '16px 24px 14px' }}>
        <div style={{
          fontFamily: TYPE.sans, fontSize: 11, fontWeight: 500,
          letterSpacing: 2.5, textTransform: 'uppercase',
          color: t.textTertiary, marginBottom: 6,
        }}>Modos</div>
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
        }}>
          <div style={{
            fontFamily: TYPE.serif, fontSize: 38, lineHeight: 1,
            color: t.textPrimary, letterSpacing: -1, fontStyle: 'italic',
          }}>Seis rutinas,<br/>una constante.</div>
        </div>
        {/* Search */}
        <div style={{
          marginTop: 18, padding: '10px 14px', borderRadius: RADIUS.lg,
          background: t.surface, border: `1px solid ${t.border}`,
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          {ModeIcon.search(t.textTertiary)}
          <span style={{ fontFamily: TYPE.sans, fontSize: 13, color: t.textTertiary }}>
            Buscar modo o app…
          </span>
        </div>
      </div>

      {/* Grid */}
      <div style={{
        position: 'absolute', top: 196, left: 0, right: 0, bottom: 100,
        overflow: 'hidden', padding: '0 20px',
      }}>
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10,
        }}>
          {MODES.slice(0, 6).map(m => {
            const tm = triggerMeta(m.trigger);
            return (
              <div key={m.id} style={{
                padding: '14px 14px 12px', borderRadius: RADIUS.lg,
                background: cardBg(m),
                border: m.active ? `1.5px solid ${t.primary}` : `1px solid ${t.border}`,
                position: 'relative', minHeight: 132,
                display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
              }}>
                {m.active && (
                  <div style={{
                    position: 'absolute', top: 10, right: 10,
                    display: 'flex', alignItems: 'center', gap: 4,
                    padding: '3px 7px', borderRadius: RADIUS.pill,
                    background: t.primary, color: t.bg,
                    fontFamily: TYPE.sans, fontSize: 9, fontWeight: 700,
                    letterSpacing: 1, textTransform: 'uppercase',
                  }}>
                    <div style={{ width: 5, height: 5, borderRadius: 999, background: t.bg }} />
                    ON
                  </div>
                )}
                <div>
                  <div style={{ fontSize: 28, marginBottom: 8 }}>{m.emoji}</div>
                  <div style={{
                    fontFamily: TYPE.serif, fontSize: 20, lineHeight: 1.1,
                    color: t.textPrimary, fontStyle: 'italic', letterSpacing: -0.3,
                    marginBottom: 3,
                  }}>{m.name}</div>
                  <div style={{
                    fontFamily: TYPE.sans, fontSize: 10.5, color: t.textSecondary,
                    letterSpacing: 0.2,
                  }}>{m.typeLabel}</div>
                </div>
                <div style={{
                  marginTop: 10, paddingTop: 10,
                  borderTop: `1px solid ${t.border}`,
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  fontFamily: TYPE.sans, fontSize: 10.5, color: t.textTertiary,
                }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    {tm.icon(t.textTertiary)} {tm.label}
                  </span>
                  <span>{m.apps} apps</span>
                </div>
              </div>
            );
          })}

          {/* Create card */}
          <div style={{
            gridColumn: 'span 2', padding: '16px', borderRadius: RADIUS.lg,
            background: 'transparent',
            border: `1.5px dashed ${t.borderStrong}`,
            display: 'flex', alignItems: 'center', gap: 14,
            minHeight: 64,
          }}>
            <div style={{
              width: 40, height: 40, borderRadius: RADIUS.pill,
              background: t.textPrimary, color: t.bg,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>{ModeIcon.plus(t.bg)}</div>
            <div>
              <div style={{
                fontFamily: TYPE.sans, fontSize: 14, fontWeight: 500,
                color: t.textPrimary,
              }}>Crear modo nuevo</div>
              <div style={{
                fontFamily: TYPE.sans, fontSize: 11.5, color: t.textSecondary,
              }}>Desde cero o con plantilla</div>
            </div>
          </div>
        </div>
      </div>

      <TabBarM t={t} />
    </ScreenFrame>
  );
}

// ═══════════════════════════════════════════════════════════════════
// VARIANT 3 — Agrupada por trigger, divisores editoriales
// ═══════════════════════════════════════════════════════════════════
function ModesV3({ t, dark }) {
  const grouped = {
    nfc: MODES.filter(m => m.trigger === 'nfc'),
    schedule: MODES.filter(m => m.trigger === 'schedule'),
    manual: MODES.filter(m => m.trigger === 'manual'),
  };

  const Row = ({ m, last }) => {
    const typeC = m.type === 'total' ? t.primary : m.type === 'limit' ? t.warning : t.accent;
    return (
      <div style={{
        padding: '14px 4px', display: 'flex', alignItems: 'center', gap: 14,
        borderBottom: last ? 'none' : `1px solid ${t.border}`,
      }}>
        <div style={{
          width: 42, height: 42, borderRadius: RADIUS.md,
          background: t.bgElevated, border: `1px solid ${t.border}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 22, position: 'relative',
        }}>
          {m.emoji}
          {m.active && (
            <div style={{
              position: 'absolute', top: -3, right: -3,
              width: 12, height: 12, borderRadius: 999,
              background: t.primary, border: `2px solid ${t.bg}`,
              boxShadow: `0 0 0 2px ${t.primary}30`,
            }} />
          )}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 2,
          }}>
            <span style={{
              fontFamily: TYPE.sans, fontSize: 14.5, fontWeight: 500,
              color: t.textPrimary,
            }}>{m.name}</span>
            {m.active && (
              <span style={{
                fontFamily: TYPE.sans, fontSize: 9.5, fontWeight: 700,
                letterSpacing: 1, textTransform: 'uppercase', color: t.primary,
              }}>· Activo</span>
            )}
          </div>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 10,
            fontFamily: TYPE.sans, fontSize: 11.5, color: t.textSecondary,
          }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              {typeIcon(m.type, typeC)} {m.typeLabel}
            </span>
            <span style={{ color: t.textTertiary }}>·</span>
            <span>{m.apps} apps</span>
          </div>
        </div>
        <div style={{ color: t.textTertiary }}>
          {ModeIcon.chevron(t.textTertiary)}
        </div>
      </div>
    );
  };

  const GroupHeader = ({ icon, title, count, sub }) => (
    <div style={{
      display: 'flex', alignItems: 'flex-end', gap: 12,
      padding: '20px 0 10px', borderBottom: `1px solid ${t.border}`,
      marginBottom: 4,
    }}>
      <div style={{
        width: 28, height: 28, borderRadius: RADIUS.sm,
        background: t.surfaceAlt,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>{icon}</div>
      <div style={{ flex: 1 }}>
        <div style={{
          fontFamily: TYPE.serif, fontSize: 22, lineHeight: 1,
          color: t.textPrimary, fontStyle: 'italic', letterSpacing: -0.4,
        }}>{title}</div>
        <div style={{
          fontFamily: TYPE.sans, fontSize: 11, color: t.textTertiary,
          marginTop: 3,
        }}>{sub}</div>
      </div>
      <div style={{
        fontFamily: TYPE.mono, fontSize: 11, color: t.textTertiary,
        letterSpacing: 1,
      }}>{String(count).padStart(2, '0')}</div>
    </div>
  );

  return (
    <ScreenFrame t={t} dark={dark}>
      <StatusBarM t={t} />

      {/* Header */}
      <div style={{
        padding: '14px 24px 10px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
      }}>
        <div>
          <div style={{
            fontFamily: TYPE.sans, fontSize: 11, fontWeight: 500,
            letterSpacing: 2.5, textTransform: 'uppercase',
            color: t.textTertiary, marginBottom: 4,
          }}>Modos</div>
          <div style={{
            fontFamily: TYPE.serif, fontSize: 34, lineHeight: 1,
            color: t.textPrimary, letterSpacing: -0.8, fontStyle: 'italic',
          }}>Por disparador</div>
        </div>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 6,
          padding: '8px 12px', borderRadius: RADIUS.pill,
          background: t.textPrimary, color: t.bg,
          fontFamily: TYPE.sans, fontSize: 12, fontWeight: 600,
        }}>
          {ModeIcon.plus(t.bg)} Nuevo
        </div>
      </div>

      {/* Scrollable body */}
      <div style={{
        position: 'absolute', top: 120, left: 0, right: 0, bottom: 100,
        overflow: 'hidden', padding: '0 24px 20px',
      }}>
        <GroupHeader
          icon={Icon.nfc(t.textPrimary)}
          title="NFC"
          count={grouped.nfc.length}
          sub="Tocar un tag para activar"
        />
        {grouped.nfc.map((m, i) => (
          <Row key={m.id} m={m} last={i === grouped.nfc.length - 1} />
        ))}

        <GroupHeader
          icon={Icon.calendar(t.textPrimary)}
          title="Horario"
          count={grouped.schedule.length}
          sub="Activos según calendario"
        />
        {grouped.schedule.slice(0, 2).map((m, i) => (
          <Row key={m.id} m={m} last={i === Math.min(grouped.schedule.length, 2) - 1} />
        ))}
      </div>

      <TabBarM t={t} />
    </ScreenFrame>
  );
}

// ══════════════════════════════════════════════════════════════════
// VARIANT 4 — Lista pura (sin card de activo). Punto naranja en el activo.
// ══════════════════════════════════════════════════════════════════
function ModesV4({ t, dark }) {
  return (
    <ScreenFrame t={t} dark={dark}>
      <StatusBarM t={t} />

      {/* Header */}
      <div style={{ padding: '16px 24px 8px' }}>
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
          marginBottom: 4,
        }}>
          <div>
            <div style={{
              fontFamily: TYPE.sans, fontSize: 11, fontWeight: 500,
              letterSpacing: 2.5, textTransform: 'uppercase',
              color: t.textTertiary, marginBottom: 6,
            }}>Modos</div>
            <div style={{
              fontFamily: TYPE.serif, fontSize: 40, lineHeight: 1,
              color: t.textPrimary, letterSpacing: -1, fontStyle: 'italic',
            }}>Tus rutinas</div>
          </div>
          <div style={{
            width: 38, height: 38, borderRadius: RADIUS.pill,
            background: t.surface, border: `1px solid ${t.border}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            {ModeIcon.sort(t.textSecondary)}
          </div>
        </div>
        <div style={{
          fontFamily: TYPE.sans, fontSize: 13, color: t.textSecondary,
          marginTop: 10,
        }}>
          {MODES.length} modos · {MODES.filter(m => m.trigger === 'nfc').length} tags NFC
        </div>
      </div>

      {/* Pure list — all modes equal weight */}
      <div style={{
        position: 'absolute', top: 140, left: 0, right: 0, bottom: 100,
        overflow: 'hidden', padding: '8px 20px 20px',
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {MODES.map(m => {
            const tm = triggerMeta(m.trigger);
            return (
              <div key={m.id} style={{
                padding: '14px 16px', borderRadius: RADIUS.lg,
                background: t.bgElevated, border: `1px solid ${t.border}`,
                display: 'flex', alignItems: 'center', gap: 12,
                position: 'relative',
              }}>
                <div style={{
                  width: 40, height: 40, borderRadius: RADIUS.md,
                  background: t.surface, border: `1px solid ${t.border}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 20, position: 'relative',
                }}>
                  {m.emoji}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{
                    display: 'flex', alignItems: 'center', gap: 7, marginBottom: 3,
                  }}>
                    <span style={{
                      fontFamily: TYPE.sans, fontSize: 14.5, fontWeight: 500,
                      color: t.textPrimary,
                    }}>{m.name}</span>
                    {m.active && (
                      <>
                        <span style={{
                          width: 6, height: 6, borderRadius: 999,
                          background: t.primary, display: 'inline-block',
                          boxShadow: `0 0 0 3px ${t.primary}22`,
                        }} />
                        <span style={{
                          fontFamily: TYPE.sans, fontSize: 9.5, fontWeight: 700,
                          letterSpacing: 1.2, textTransform: 'uppercase', color: t.primary,
                        }}>Activo</span>
                      </>
                    )}
                  </div>
                  <div style={{
                    display: 'flex', alignItems: 'center', gap: 6,
                    fontFamily: TYPE.sans, fontSize: 11.5, color: t.textSecondary,
                  }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      {tm.icon(t.textTertiary)}
                      {m.triggerDetail}
                    </span>
                  </div>
                </div>
                <div style={{ color: t.textTertiary }}>
                  {ModeIcon.chevron(t.textTertiary)}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Floating + button */}
      <div style={{
        position: 'absolute', right: 20, bottom: 102,
        width: 54, height: 54, borderRadius: RADIUS.pill,
        background: t.textPrimary, color: t.bg,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: dark ? '0 10px 30px rgba(0,0,0,0.5)' : '0 10px 30px rgba(60,40,20,0.25)',
        zIndex: 40,
      }}>
        {ModeIcon.plus(t.bg)}
      </div>

      <TabBarM t={t} />
    </ScreenFrame>
  );
}

Object.assign(window, { ModesV1, ModesV2, ModesV3, ModesV4 });
