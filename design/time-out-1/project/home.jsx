// TIME OUT — Home screen with 4 banner states
// Depends on TOKENS, SPACE, RADIUS, TYPE from tokens.jsx

// ─── Icons (thin stroke, Lucide-inspired, original) ──────────────────────
const Icon = {
  home: (c) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7h-6v7H4a1 1 0 0 1-1-1V11z" stroke={c} strokeWidth="1.4" strokeLinejoin="round"/>
    </svg>
  ),
  modes: (c) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" stroke={c} strokeWidth="1.4"/>
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" stroke={c} strokeWidth="1.4"/>
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" stroke={c} strokeWidth="1.4"/>
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" stroke={c} strokeWidth="1.4"/>
    </svg>
  ),
  stats: (c) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M4 20V10M10 20V4M16 20v-8M22 20H2" stroke={c} strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  ),
  config: (c) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="3" stroke={c} strokeWidth="1.4"/>
      <path d="M12 2.5v3M12 18.5v3M21.5 12h-3M5.5 12h-3M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1M18.7 18.7l-2.1-2.1M7.4 7.4 5.3 5.3" stroke={c} strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  ),
  nfc: (c) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M4 8c3-3 9-3 12 0M7 11c2-2 6-2 8 0M10 14c.7-.7 2-.7 2.7 0" stroke={c} strokeWidth="1.4" strokeLinecap="round"/>
      <circle cx="12" cy="18" r="1.2" fill={c}/>
    </svg>
  ),
  play: (c) => (
    <svg width="14" height="14" viewBox="0 0 24 24"><path d="M6 4l14 8-14 8V4z" fill={c}/></svg>
  ),
  pause: (c) => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill={c}><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>
  ),
  handbrake: (c) => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path d="M5 19V9a7 7 0 0 1 14 0v10" stroke={c} strokeWidth="1.4" strokeLinecap="round"/>
      <path d="M9 19v-3M15 19v-3" stroke={c} strokeWidth="1.4" strokeLinecap="round"/>
      <rect x="3" y="19" width="18" height="2" rx="1" fill={c}/>
    </svg>
  ),
  clock: (c) => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke={c} strokeWidth="1.4"/>
      <path d="M12 7v5l3.5 2" stroke={c} strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  ),
  calendar: (c) => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <rect x="3.5" y="5.5" width="17" height="15" rx="2" stroke={c} strokeWidth="1.4"/>
      <path d="M3.5 10h17M8 3v4M16 3v4" stroke={c} strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  ),
  apps: (c) => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" stroke={c} strokeWidth="1.4"/>
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" stroke={c} strokeWidth="1.4"/>
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" stroke={c} strokeWidth="1.4"/>
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" stroke={c} strokeWidth="1.4"/>
    </svg>
  ),
  settings: (c) => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="2.8" stroke={c} strokeWidth="1.4"/>
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" stroke={c} strokeWidth="1.3"/>
    </svg>
  ),
};

// ─── Statusbar (minimal, warm-compatible) ────────────────────────────
function StatusBar({ t, dark }) {
  const c = dark ? t.textPrimary : t.textPrimary;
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

// ─── Header: TIME OUT wordmark + settings ────────────────────────────
function AppHeader({ t }) {
  return (
    <div style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '14px 24px 6px',
    }}>
      <div style={{
        fontFamily: TYPE.sans, fontSize: 12, fontWeight: 500,
        letterSpacing: 3, textTransform: 'uppercase',
        color: t.textSecondary,
      }}>TIME · OUT</div>
      <div style={{
        width: 36, height: 36, borderRadius: RADIUS.pill,
        background: t.surface, border: `1px solid ${t.border}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: t.textSecondary,
      }}>
        {Icon.settings(t.textSecondary)}
      </div>
    </div>
  );
}

// ─── Tab bar ─────────────────────────────────────────────────────────
function TabBar({ t, active = 'home' }) {
  const items = [
    { k: 'home', label: 'Home', icon: Icon.home },
    { k: 'modes', label: 'Modos', icon: Icon.modes },
    { k: 'stats', label: 'Stats', icon: Icon.stats },
    { k: 'config', label: 'Config', icon: Icon.config },
  ];
  return (
    <div style={{
      position: 'absolute', left: 16, right: 16, bottom: 20,
      background: t.surface,
      border: `1px solid ${t.border}`,
      borderRadius: RADIUS.xl,
      padding: '10px 8px',
      display: 'flex', justifyContent: 'space-around',
      boxShadow: '0 8px 24px rgba(0,0,0,0.04)',
    }}>
      {items.map(it => {
        const on = it.k === active;
        const c = on ? t.textPrimary : t.textTertiary;
        return (
          <div key={it.k} style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            gap: 4, padding: '6px 14px', borderRadius: RADIUS.md,
            background: on ? t.surfaceAlt : 'transparent',
            minWidth: 58,
          }}>
            {it.icon(c)}
            <span style={{
              fontFamily: TYPE.sans, fontSize: 10, fontWeight: on ? 600 : 500,
              color: c, letterSpacing: 0.2,
            }}>{it.label}</span>
          </div>
        );
      })}
    </div>
  );
}

// ─── Handbrake chip (shown beneath banner in all states) ─────────────
function HandbrakeChip({ t, used = 1, total = 3 }) {
  const remaining = total - used;
  return (
    <div style={{
      margin: '16px 20px 0',
      padding: '14px 18px',
      borderRadius: RADIUS.lg,
      background: t.bgElevated,
      border: `1px solid ${t.border}`,
      display: 'flex', alignItems: 'center', gap: 12,
    }}>
      <div style={{
        width: 32, height: 32, borderRadius: RADIUS.pill,
        background: t.surfaceAlt,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        {Icon.handbrake(t.textSecondary)}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{
          fontFamily: TYPE.sans, fontSize: 13, fontWeight: 500,
          color: t.textPrimary, marginBottom: 2,
        }}>Frenos de mano</div>
        <div style={{
          fontFamily: TYPE.sans, fontSize: 11.5, color: t.textSecondary,
        }}>
          {remaining === 0 ? 'Se renuevan el 1 de mayo' : `${remaining} de ${total} disponibles este mes`}
        </div>
      </div>
      <div style={{ display: 'flex', gap: 4 }}>
        {Array.from({ length: total }).map((_, i) => (
          <div key={i} style={{
            width: 8, height: 8, borderRadius: RADIUS.pill,
            background: i < remaining ? t.textPrimary : t.surfaceAlt,
            border: i < remaining ? 'none' : `1px solid ${t.border}`,
          }} />
        ))}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// BANNER STATES
// ═══════════════════════════════════════════════════════════════════

// ─── A. Inactivo ─────────────────────────────────────────────────────
function BannerInactive({ t }) {
  return (
    <div style={{
      margin: '8px 20px 0',
      padding: '36px 24px 30px',
      borderRadius: RADIUS.xl,
      background: t.tintInactive,
      border: `1px solid ${t.border}`,
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* decorative NFC ring */}
      <div style={{
        position: 'absolute', top: -40, right: -40,
        width: 180, height: 180, borderRadius: '50%',
        border: `1px dashed ${t.borderStrong}`,
        opacity: 0.6,
      }} />
      <div style={{
        position: 'absolute', top: -20, right: -20,
        width: 140, height: 140, borderRadius: '50%',
        border: `1px dashed ${t.borderStrong}`,
        opacity: 0.4,
      }} />

      <div style={{
        fontFamily: TYPE.sans, fontSize: 11, fontWeight: 500,
        letterSpacing: 2, textTransform: 'uppercase',
        color: t.textTertiary, marginBottom: 28,
      }}>Estado</div>

      <div style={{
        fontFamily: TYPE.serif, fontSize: 42, lineHeight: 1.05,
        color: t.textPrimary, letterSpacing: -1,
        marginBottom: 14, fontStyle: 'italic',
      }}>
        Sin modo <br/>activo
      </div>

      <div style={{
        fontFamily: TYPE.sans, fontSize: 14, lineHeight: 1.5,
        color: t.textSecondary, maxWidth: 280,
      }}>
        Iniciá una sesión y acercá tu teléfono al tag NFC para activar el modo.
      </div>
    </div>
  );
}

// ─── B. Bloqueo Total ────────────────────────────────────────────────
function BannerTotal({ t }) {
  return (
    <div style={{
      margin: '8px 20px 0',
      padding: '28px 24px',
      borderRadius: RADIUS.xl,
      background: t.tintFocus,
      border: `1px solid ${t.border}`,
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* soft radial accent */}
      <div style={{
        position: 'absolute', top: -80, right: -80,
        width: 240, height: 240, borderRadius: '50%',
        background: `radial-gradient(circle, ${t.primary}18, transparent 70%)`,
      }} />

      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        marginBottom: 20, position: 'relative',
      }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10,
          padding: '6px 12px 6px 8px',
          background: t.surface, border: `1px solid ${t.border}`,
          borderRadius: RADIUS.pill,
        }}>
          <span style={{ fontSize: 18 }}>🎯</span>
          <span style={{
            fontFamily: TYPE.sans, fontSize: 13, fontWeight: 600,
            color: t.textPrimary,
          }}>Trabajo</span>
        </div>
        <div style={{
          fontFamily: TYPE.sans, fontSize: 10.5, fontWeight: 500,
          letterSpacing: 1.5, textTransform: 'uppercase',
          color: t.textTertiary,
        }}>· Bloqueo total</div>
      </div>

      <div style={{ position: 'relative' }}>
        <div style={{
          fontFamily: TYPE.sans, fontSize: 11, fontWeight: 500,
          letterSpacing: 2, textTransform: 'uppercase',
          color: t.textTertiary, marginBottom: 8,
        }}>Transcurrido</div>

        <div style={{
          fontFamily: TYPE.serif, fontSize: 68, lineHeight: 1,
          color: t.textPrimary, letterSpacing: -2,
          display: 'flex', alignItems: 'baseline', gap: 4,
          marginBottom: 6,
        }}>
          <span>2</span>
          <span style={{ fontSize: 38, color: t.textSecondary, marginRight: 6, fontStyle: 'italic' }}>h</span>
          <span>14</span>
          <span style={{ fontSize: 38, color: t.textSecondary, fontStyle: 'italic' }}>m</span>
        </div>

        <div style={{
          display: 'flex', alignItems: 'center', gap: 6,
          fontFamily: TYPE.sans, fontSize: 13, color: t.textSecondary,
          marginBottom: 22,
        }}>
          {Icon.apps(t.textSecondary)}
          <span>18 apps bloqueadas</span>
        </div>

      </div>
    </div>
  );
}

// ─── C. Límite de Tiempo ─────────────────────────────────────────────
function BannerLimit({ t }) {
  const used = 42, total = 60;
  const pct = (used / total) * 100;
  return (
    <div style={{
      margin: '8px 20px 0',
      padding: '28px 24px',
      borderRadius: RADIUS.xl,
      background: t.tintLimit,
      border: `1px solid ${t.border}`,
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        marginBottom: 20,
      }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10,
          padding: '6px 12px 6px 8px',
          background: t.surface, border: `1px solid ${t.border}`,
          borderRadius: RADIUS.pill,
        }}>
          <span style={{ fontSize: 18 }}>📱</span>
          <span style={{
            fontFamily: TYPE.sans, fontSize: 13, fontWeight: 600,
            color: t.textPrimary,
          }}>Redes sociales</span>
        </div>
        <div style={{
          fontFamily: TYPE.sans, fontSize: 10.5, fontWeight: 500,
          letterSpacing: 1.5, textTransform: 'uppercase',
          color: t.textTertiary,
        }}>· Límite diario</div>
      </div>

      <div style={{
        display: 'flex', alignItems: 'flex-end', gap: 8,
        marginBottom: 4,
      }}>
        <div style={{
          fontFamily: TYPE.serif, fontSize: 62, lineHeight: 1,
          color: t.textPrimary, letterSpacing: -1.5,
        }}>{used}<span style={{ fontStyle: 'italic', color: t.textSecondary, fontSize: 36 }}>m</span></div>
        <div style={{
          fontFamily: TYPE.sans, fontSize: 15, color: t.textSecondary,
          paddingBottom: 10,
        }}>de {total}m</div>
      </div>

      <div style={{
        fontFamily: TYPE.sans, fontSize: 13, color: t.textSecondary,
        marginBottom: 18,
      }}>
        <span style={{ color: t.primary, fontWeight: 600 }}>18 min</span> restantes hoy
      </div>

      {/* progress */}
      <div style={{
        height: 6, borderRadius: RADIUS.pill,
        background: t.surfaceAlt, overflow: 'hidden',
        marginBottom: 20,
      }}>
        <div style={{
          width: `${pct}%`, height: '100%', background: t.primary,
          borderRadius: RADIUS.pill,
        }} />
      </div>

      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        fontFamily: TYPE.sans, fontSize: 12.5, color: t.textSecondary,
      }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          {Icon.apps(t.textSecondary)}
          6 apps
        </span>
        <span>Bloquear individualmente</span>
      </div>
    </div>
  );
}

// ─── D. Calendario ───────────────────────────────────────────────────
function BannerSchedule({ t }) {
  return (
    <div style={{
      margin: '8px 20px 0',
      padding: '28px 24px',
      borderRadius: RADIUS.xl,
      background: t.tintSchedule,
      border: `1px solid ${t.border}`,
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        marginBottom: 20,
      }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10,
          padding: '6px 12px 6px 8px',
          background: t.surface, border: `1px solid ${t.border}`,
          borderRadius: RADIUS.pill,
        }}>
          <span style={{ fontSize: 18 }}>📚</span>
          <span style={{
            fontFamily: TYPE.sans, fontSize: 13, fontWeight: 600,
            color: t.textPrimary,
          }}>Estudio</span>
        </div>
        <div style={{
          fontFamily: TYPE.sans, fontSize: 10.5, fontWeight: 500,
          letterSpacing: 1.5, textTransform: 'uppercase',
          color: t.textTertiary,
        }}>· Calendario</div>
      </div>

      <div style={{
        fontFamily: TYPE.sans, fontSize: 11, fontWeight: 500,
        letterSpacing: 2, textTransform: 'uppercase',
        color: t.textTertiary, marginBottom: 8,
      }}>Activo hasta</div>

      <div style={{
        fontFamily: TYPE.serif, fontSize: 62, lineHeight: 1,
        color: t.textPrimary, letterSpacing: -1.5,
        marginBottom: 14,
      }}>
        18<span style={{ color: t.textSecondary, fontStyle: 'italic' }}>:</span>00
      </div>

      {/* timeline */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ position: 'relative', height: 28 }}>
          {/* track */}
          <div style={{
            position: 'absolute', top: 12, left: 0, right: 0, height: 4,
            background: t.surfaceAlt, borderRadius: RADIUS.pill,
          }} />
          {/* active window */}
          <div style={{
            position: 'absolute', top: 12, left: '35%', width: '35%', height: 4,
            background: t.accent, borderRadius: RADIUS.pill,
          }} />
          {/* now marker */}
          <div style={{
            position: 'absolute', top: 6, left: '52%',
            width: 3, height: 16, background: t.textPrimary,
            borderRadius: RADIUS.pill,
          }} />
          {/* labels */}
          <div style={{
            position: 'absolute', bottom: 0, left: 0, right: 0,
            display: 'flex', justifyContent: 'space-between',
            fontFamily: TYPE.mono, fontSize: 10, color: t.textTertiary,
          }}>
            <span>08:00</span><span>14:00</span><span>20:00</span>
          </div>
        </div>
      </div>

      <div style={{
        padding: '12px 14px',
        background: t.surface, borderRadius: RADIUS.md,
        border: `1px solid ${t.border}`,
        display: 'flex', alignItems: 'center', gap: 10,
      }}>
        <div style={{
          width: 28, height: 28, borderRadius: RADIUS.sm,
          background: t.accentSoft,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          {Icon.calendar(t.accent)}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{
            fontFamily: TYPE.sans, fontSize: 12, color: t.textTertiary,
          }}>Próximo cambio</div>
          <div style={{
            fontFamily: TYPE.sans, fontSize: 13, fontWeight: 500,
            color: t.textPrimary,
          }}>Mañana 08:00 · Lun–Vie</div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// Home screen wrapper
// ═══════════════════════════════════════════════════════════════════
// ─── Stats boxes (notifs + pickups) ─────────────────────────────────
function StatsBoxes({ t, state }) {
  // Distintos números según estado para dar sensación de vivo
  const data = {
    A: { notifs: 127, pickups: 48, delta: null, sub: 'desde las 00:00' },
    B: { notifs: 4,   pickups: 2,  delta: '-92%', sub: 'durante este modo' },
    C: { notifs: 34,  pickups: 18, delta: '-28%', sub: 'desde las 00:00' },
    D: { notifs: 12,  pickups: 6,  delta: '-67%', sub: 'durante este modo' },
  }[state];

  const Box = ({ label, value, accent }) => (
    <div style={{
      flex: 1, padding: '12px 14px 11px', borderRadius: RADIUS.lg,
      background: t.bgElevated, border: `1px solid ${t.border}`,
    }}>
      <div style={{
        fontFamily: TYPE.sans, fontSize: 10, fontWeight: 500,
        letterSpacing: 1.5, textTransform: 'uppercase',
        color: t.textTertiary, marginBottom: 6,
      }}>{label}</div>
      <div style={{
        display: 'flex', alignItems: 'baseline', gap: 6,
      }}>
        <span style={{
          fontFamily: TYPE.serif, fontSize: 26, lineHeight: 1,
          color: t.textPrimary, fontStyle: 'italic', letterSpacing: -0.6,
        }}>{value}</span>
        {accent && <span style={{
          fontFamily: TYPE.sans, fontSize: 10.5, fontWeight: 600,
          color: t.accent,
        }}>{accent}</span>}
      </div>
      <div style={{
        fontFamily: TYPE.sans, fontSize: 10.5, color: t.textTertiary,
        marginTop: 2,
      }}>{data.sub}</div>
    </div>
  );

  return (
    <div style={{
      margin: '10px 20px 0',
      display: 'flex', gap: 8,
    }}>
      <Box label="Notificaciones" value={data.notifs} accent={data.delta} />
      <Box label="Pick-ups" value={data.pickups} />
    </div>
  );
}

// ─── Primary action button (varies per state) ───────────────────────
function PrimaryAction({ t, state }) {
  // A (inactive) → solid dark "Activar concentración"
  // B/C/D (active) → outline "Pausa" (same for all active states)
  const isActive = state !== 'A';
  const cfg = isActive
    ? { label: 'Pausa', icon: Icon.pause }
    : { label: 'Activar concentración', icon: Icon.play };

  const bg = isActive ? 'transparent' : t.textPrimary;
  const fg = isActive ? t.textPrimary : t.bg;
  const border = isActive ? `1.5px solid ${t.borderStrong}` : 'none';

  return (
    <div style={{
      position: 'absolute', left: 20, right: 20, bottom: 116,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      gap: 10, padding: '15px 18px', borderRadius: RADIUS.pill,
      background: bg, color: fg, border,
      fontFamily: TYPE.sans, fontSize: 14.5, fontWeight: 600,
      boxShadow: isActive
        ? 'none'
        : `0 10px 28px ${t.primary}40`,
    }}>
      {cfg.icon(fg)}
      <span>{cfg.label}</span>
    </div>
  );
}

function HomeScreen({ state, dark = false }) {
  const t = dark ? TOKENS.dark : TOKENS.light;
  const banners = {
    A: <BannerInactive t={t} />,
    B: <BannerTotal t={t} />,
    C: <BannerLimit t={t} />,
    D: <BannerSchedule t={t} />,
  };
  const handbrakeUsed = { A: 1, B: 1, C: 2, D: 0 }[state];
  return (
    <div style={{
      width: 390, height: 844, borderRadius: 52, overflow: 'hidden',
      background: t.bg, position: 'relative',
      fontFamily: TYPE.sans,
      boxShadow: dark
        ? '0 40px 100px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.04)'
        : '0 40px 100px rgba(60,40,20,0.12), 0 0 0 1px rgba(0,0,0,0.05)',
      WebkitFontSmoothing: 'antialiased',
    }}>
      {/* dynamic island */}
      <div style={{
        position: 'absolute', top: 11, left: '50%', transform: 'translateX(-50%)',
        width: 122, height: 35, borderRadius: 20, background: '#000', zIndex: 50,
      }} />
      <StatusBar t={t} dark={dark} />
      <AppHeader t={t} />
      {banners[state]}
      <HandbrakeChip t={t} used={handbrakeUsed} />
      <StatsBoxes t={t} state={state} />
      <PrimaryAction t={t} state={state} />
      <TabBar t={t} active="home" />
      {/* home indicator */}
      <div style={{
        position: 'absolute', bottom: 6, left: '50%', transform: 'translateX(-50%)',
        width: 134, height: 5, borderRadius: 999,
        background: dark ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.2)',
      }} />
    </div>
  );
}

Object.assign(window, { HomeScreen, Icon });
