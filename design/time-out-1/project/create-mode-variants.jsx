// TIME OUT — Create Mode · Tiempo & Calendario variants (V2 style)
// Depends on TOKENS, SPACE, RADIUS, TYPE, ScreenFrame, StatusBarM, CreateIcon, Sw, Stepper

// ═══════════════════════════════════════════════════════════════════
// Shared chrome (V2-style bottom sheet)
// ═══════════════════════════════════════════════════════════════════
function V2Frame({ t, dark, children }) {
  return (
    <ScreenFrame t={t} dark={dark}>
      <StatusBarM t={t} />
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
        background: t.bg, zIndex: 0,
      }}>
        <div style={{ padding: '60px 24px', opacity: 0.35, filter: 'blur(2px)' }}>
          <div style={{
            fontFamily: TYPE.serif, fontSize: 32, color: t.textPrimary,
            fontStyle: 'italic', marginBottom: 20,
          }}>Tus rutinas</div>
          {[1,2,3].map(i => (
            <div key={i} style={{
              height: 64, borderRadius: RADIUS.lg, background: t.bgElevated,
              border: `1px solid ${t.border}`, marginBottom: 10,
            }} />
          ))}
        </div>
        <div style={{
          position: 'absolute', inset: 0,
          background: dark ? 'rgba(0,0,0,0.4)' : 'rgba(20,15,10,0.18)',
        }} />
      </div>

      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 0, top: 60,
        background: t.bg,
        borderTopLeftRadius: 32, borderTopRightRadius: 32,
        boxShadow: '0 -20px 60px rgba(0,0,0,0.15)',
        zIndex: 10, overflow: 'hidden',
        padding: '10px 22px 22px',
      }}>
        <div style={{
          width: 40, height: 4, borderRadius: 999,
          background: t.borderStrong,
          margin: '0 auto 14px',
        }} />
        {children}
      </div>
    </ScreenFrame>
  );
}

// Header + title + close
function SheetHeader({ t, title }) {
  return (
    <div style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      marginBottom: 14,
    }}>
      <div style={{ width: 34 }} />
      <div style={{
        fontFamily: TYPE.sans, fontSize: 12, fontWeight: 500,
        letterSpacing: 2, textTransform: 'uppercase',
        color: t.textTertiary,
      }}>{title}</div>
      <div style={{
        width: 34, height: 34, borderRadius: RADIUS.pill,
        background: t.surfaceAlt,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>{CreateIcon.close(t.textPrimary)}</div>
    </div>
  );
}

// Identity row (emoji + name)
function IdentityRow({ t, emoji = '⏱️', name }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 14,
      padding: '12px 14px', borderRadius: RADIUS.lg,
      background: t.bgElevated, border: `1px solid ${t.border}`,
      marginBottom: 10,
    }}>
      <div style={{
        width: 50, height: 50, borderRadius: RADIUS.md,
        background: t.surfaceAlt, border: `1px dashed ${t.borderStrong}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 24,
      }}>{emoji}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: TYPE.sans, fontSize: 10, color: t.textTertiary, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 3 }}>Nombre</div>
        <div style={{
          fontFamily: TYPE.serif, fontSize: 20, fontStyle: 'italic',
          color: t.textPrimary, letterSpacing: -0.4, lineHeight: 1,
          borderBottom: `1px solid ${t.border}`, paddingBottom: 4,
        }}>{name}</div>
      </div>
    </div>
  );
}

// Type segmented with current highlighted
function TypeSegmented({ t, active }) {
  const opts = [
    { k: 'limit', l: 'Tiempo' },
    { k: 'total', l: 'Bloqueo total' },
    { k: 'schedule', l: 'Calendario' },
  ];
  return (
    <div style={{
      display: 'flex', gap: 6, marginBottom: 12,
      padding: 4, background: t.surfaceAlt, borderRadius: RADIUS.pill,
    }}>
      {opts.map(o => {
        const on = o.k === active;
        return (
          <div key={o.k} style={{
            flex: 1, padding: '8px 10px', textAlign: 'center',
            borderRadius: RADIUS.pill,
            background: on ? t.surface : 'transparent',
            fontFamily: TYPE.sans, fontSize: 12, fontWeight: on ? 600 : 500,
            color: on ? t.textPrimary : t.textSecondary,
            boxShadow: on ? '0 1px 2px rgba(0,0,0,0.06)' : 'none',
          }}>{o.l}</div>
        );
      })}
    </div>
  );
}

// Apps row
function AppsRow({ t, count = 6 }) {
  return (
    <div style={{
      padding: '11px 14px', borderRadius: RADIUS.lg,
      background: t.bgElevated, border: `1px solid ${t.border}`,
      display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10,
    }}>
      <div style={{ display: 'flex' }}>
        {['📷', '🎵', '🎬'].map((e, i) => (
          <div key={i} style={{
            width: 26, height: 26, borderRadius: 6,
            background: t.surface, border: `1px solid ${t.border}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 12, marginLeft: i === 0 ? 0 : -6,
          }}>{e}</div>
        ))}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: TYPE.sans, fontSize: 13, fontWeight: 500, color: t.textPrimary }}>Apps bloqueadas</div>
        <div style={{ fontFamily: TYPE.sans, fontSize: 11, color: t.textTertiary, marginTop: 1 }}>{count} seleccionadas · toca para elegir</div>
      </div>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
        <path d="M9 6l6 6-6 6" stroke={t.textTertiary} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>
  );
}

// Filters row
function FiltersRow({ t }) {
  return (
    <div style={{
      padding: '8px 14px', borderRadius: RADIUS.lg,
      background: t.bgElevated, border: `1px solid ${t.border}`,
      marginBottom: 12,
    }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '8px 0', borderBottom: `1px solid ${t.border}`,
      }}>
        {CreateIcon.dice(t.textSecondary)}
        <span style={{ flex: 1, fontFamily: TYPE.sans, fontSize: 13, color: t.textPrimary }}>Bloquear apuestas</span>
        <Sw on={true} t={t} />
      </div>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '8px 0',
      }}>
        {CreateIcon.adult(t.textSecondary)}
        <span style={{ flex: 1, fontFamily: TYPE.sans, fontSize: 13, color: t.textPrimary }}>Contenido adulto</span>
        <Sw on={true} t={t} />
      </div>
    </div>
  );
}

// CTA
function CreateCTA({ t }) {
  return (
    <div style={{
      padding: '15px 16px', borderRadius: RADIUS.pill,
      background: t.textPrimary, color: t.bg, textAlign: 'center',
      fontFamily: TYPE.sans, fontSize: 14, fontWeight: 600,
    }}>Crear modo</div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// VARIANT — TIEMPO DIARIO
// ═══════════════════════════════════════════════════════════════════
function CreateModeTime({ t, dark }) {
  const minutes = 60; // 1h
  const max = 240; // 4h
  const pct = minutes / max;

  return (
    <V2Frame t={t} dark={dark}>
      <SheetHeader t={t} title="Nuevo modo · Tiempo" />

      <IdentityRow t={t} emoji="📱" name="Redes sociales" />
      <TypeSegmented t={t} active="limit" />

      {/* Time config */}
      <div style={{
        padding: '16px 18px 16px', borderRadius: RADIUS.lg,
        background: t.tintLimit, border: `1px solid ${t.border}`,
        marginBottom: 10, position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: -60, right: -60,
          width: 180, height: 180, borderRadius: '50%',
          background: `radial-gradient(circle, ${t.primary}18, transparent 70%)`,
        }} />
        <div style={{
          fontFamily: TYPE.sans, fontSize: 10.5, fontWeight: 500,
          letterSpacing: 2, textTransform: 'uppercase',
          color: t.textTertiary, marginBottom: 6, position: 'relative',
        }}>Tiempo diario disponible</div>

        <div style={{
          fontFamily: TYPE.serif, fontSize: 56, lineHeight: 1,
          color: t.textPrimary, letterSpacing: -1.5, position: 'relative',
          display: 'flex', alignItems: 'baseline', gap: 4,
          marginBottom: 4,
        }}>
          <span>1</span>
          <span style={{ fontSize: 28, color: t.textSecondary, fontStyle: 'italic', marginRight: 6 }}>h</span>
          <span>00</span>
          <span style={{ fontSize: 28, color: t.textSecondary, fontStyle: 'italic' }}>m</span>
        </div>
        <div style={{
          fontFamily: TYPE.sans, fontSize: 12, color: t.textSecondary,
          marginBottom: 16, position: 'relative',
        }}>por día, entre todas las apps seleccionadas</div>

        {/* Slider */}
        <div style={{ position: 'relative', marginBottom: 8 }}>
          <div style={{
            height: 6, borderRadius: 999,
            background: t.surfaceAlt, position: 'relative',
          }}>
            <div style={{
              position: 'absolute', left: 0, top: 0, height: '100%',
              width: `${pct * 100}%`, background: t.primary,
              borderRadius: 999,
            }} />
            <div style={{
              position: 'absolute', left: `calc(${pct * 100}% - 11px)`, top: -8,
              width: 22, height: 22, borderRadius: '50%',
              background: t.surface, border: `2px solid ${t.primary}`,
              boxShadow: '0 2px 6px rgba(0,0,0,0.12)',
            }} />
          </div>
          <div style={{
            display: 'flex', justifyContent: 'space-between',
            marginTop: 10,
            fontFamily: TYPE.mono, fontSize: 9.5, color: t.textTertiary,
            letterSpacing: 0.5,
          }}>
            <span>15m</span>
            <span>1h</span>
            <span>2h</span>
            <span>3h</span>
            <span>4h</span>
          </div>
        </div>

        {/* Presets */}
        <div style={{ display: 'flex', gap: 6, marginTop: 14, position: 'relative' }}>
          {[
            { l: '30m', on: false },
            { l: '1h', on: true },
            { l: '2h', on: false },
            { l: 'Personalizado', on: false },
          ].map(p => (
            <div key={p.l} style={{
              flex: p.l === 'Personalizado' ? 1.4 : 1,
              padding: '7px 10px', textAlign: 'center',
              borderRadius: RADIUS.pill,
              background: p.on ? t.textPrimary : t.surface,
              color: p.on ? t.bg : t.textPrimary,
              border: p.on ? 'none' : `1px solid ${t.border}`,
              fontFamily: TYPE.sans, fontSize: 11.5, fontWeight: p.on ? 600 : 500,
            }}>{p.l}</div>
          ))}
        </div>
      </div>

      <AppsRow t={t} count={6} />
      <FiltersRow t={t} />
      <CreateCTA t={t} />
    </V2Frame>
  );
}

// ═══════════════════════════════════════════════════════════════════
// VARIANT — CALENDARIO
// ═══════════════════════════════════════════════════════════════════
function CreateModeCal({ t, dark }) {
  const days = [
    { l: 'L', on: true },
    { l: 'M', on: true },
    { l: 'M', on: true },
    { l: 'J', on: true },
    { l: 'V', on: true },
    { l: 'S', on: false },
    { l: 'D', on: false },
  ];

  // Timeline 0..24, block 08:00–18:00
  const startH = 8, endH = 18;
  const startPct = (startH / 24) * 100;
  const widthPct = ((endH - startH) / 24) * 100;

  return (
    <V2Frame t={t} dark={dark}>
      <SheetHeader t={t} title="Nuevo modo · Calendario" />

      <IdentityRow t={t} emoji="📚" name="Estudio" />
      <TypeSegmented t={t} active="schedule" />

      {/* Days selector */}
      <div style={{
        padding: '14px 16px', borderRadius: RADIUS.lg,
        background: t.bgElevated, border: `1px solid ${t.border}`,
        marginBottom: 10,
      }}>
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          marginBottom: 12,
        }}>
          <div style={{
            fontFamily: TYPE.sans, fontSize: 10.5, fontWeight: 500,
            letterSpacing: 2, textTransform: 'uppercase',
            color: t.textTertiary,
          }}>Días</div>
          <div style={{
            fontFamily: TYPE.sans, fontSize: 11, color: t.textSecondary,
            fontWeight: 500,
          }}>Lun–Vie</div>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          {days.map((d, i) => (
            <div key={i} style={{
              flex: 1, aspectRatio: '1',
              borderRadius: RADIUS.md,
              background: d.on ? t.primary : t.surface,
              border: d.on ? 'none' : `1px solid ${t.border}`,
              color: d.on ? t.bg : t.textSecondary,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: TYPE.sans, fontSize: 13, fontWeight: 600,
              maxHeight: 40,
            }}>{d.l}</div>
          ))}
        </div>
      </div>

      {/* Hours block */}
      <div style={{
        padding: '14px 16px 16px', borderRadius: RADIUS.lg,
        background: t.tintSchedule, border: `1px solid ${t.border}`,
        marginBottom: 10, position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          fontFamily: TYPE.sans, fontSize: 10.5, fontWeight: 500,
          letterSpacing: 2, textTransform: 'uppercase',
          color: t.textTertiary, marginBottom: 10,
        }}>Horario bloqueado</div>

        {/* From / To */}
        <div style={{
          display: 'flex', alignItems: 'stretch', gap: 10,
          marginBottom: 16,
        }}>
          <div style={{
            flex: 1, padding: '10px 14px', borderRadius: RADIUS.md,
            background: t.surface, border: `1px solid ${t.border}`,
          }}>
            <div style={{ fontFamily: TYPE.sans, fontSize: 10, color: t.textTertiary, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 2 }}>Desde</div>
            <div style={{
              fontFamily: TYPE.serif, fontSize: 28, fontStyle: 'italic',
              color: t.textPrimary, letterSpacing: -0.8, lineHeight: 1,
            }}>08<span style={{ color: t.textSecondary }}>:</span>00</div>
          </div>
          <div style={{
            display: 'flex', alignItems: 'center',
            fontFamily: TYPE.serif, fontSize: 22, fontStyle: 'italic',
            color: t.textTertiary,
          }}>→</div>
          <div style={{
            flex: 1, padding: '10px 14px', borderRadius: RADIUS.md,
            background: t.surface, border: `1px solid ${t.border}`,
          }}>
            <div style={{ fontFamily: TYPE.sans, fontSize: 10, color: t.textTertiary, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 2 }}>Hasta</div>
            <div style={{
              fontFamily: TYPE.serif, fontSize: 28, fontStyle: 'italic',
              color: t.textPrimary, letterSpacing: -0.8, lineHeight: 1,
            }}>18<span style={{ color: t.textSecondary }}>:</span>00</div>
          </div>
        </div>

        {/* 24h timeline */}
        <div style={{ position: 'relative', height: 28, marginBottom: 4 }}>
          <div style={{
            position: 'absolute', top: 12, left: 0, right: 0, height: 4,
            background: t.surfaceAlt, borderRadius: 999,
          }} />
          <div style={{
            position: 'absolute', top: 12,
            left: `${startPct}%`, width: `${widthPct}%`, height: 4,
            background: t.accent, borderRadius: 999,
          }} />
          {/* handles */}
          <div style={{
            position: 'absolute', top: 6, left: `calc(${startPct}% - 8px)`,
            width: 16, height: 16, borderRadius: '50%',
            background: t.surface, border: `2px solid ${t.accent}`,
            boxShadow: '0 2px 4px rgba(0,0,0,0.12)',
          }} />
          <div style={{
            position: 'absolute', top: 6, left: `calc(${startPct + widthPct}% - 8px)`,
            width: 16, height: 16, borderRadius: '50%',
            background: t.surface, border: `2px solid ${t.accent}`,
            boxShadow: '0 2px 4px rgba(0,0,0,0.12)',
          }} />
        </div>
        <div style={{
          display: 'flex', justifyContent: 'space-between',
          fontFamily: TYPE.mono, fontSize: 9.5, color: t.textTertiary,
          letterSpacing: 0.3,
        }}>
          <span>00</span>
          <span>06</span>
          <span>12</span>
          <span>18</span>
          <span>24</span>
        </div>

        {/* Duration pill */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 6,
          padding: '6px 12px', borderRadius: 999,
          background: t.surface, border: `1px solid ${t.border}`,
          marginTop: 14,
          fontFamily: TYPE.sans, fontSize: 11.5, color: t.textSecondary,
        }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="9" stroke={t.accent} strokeWidth="1.6"/>
            <path d="M12 7v5l3.5 2" stroke={t.accent} strokeWidth="1.6" strokeLinecap="round"/>
          </svg>
          <span style={{ color: t.textPrimary, fontWeight: 600 }}>10 horas</span>
          <span>de bloqueo</span>
        </div>
      </div>

      <AppsRow t={t} count={24} />
      <FiltersRow t={t} />
      <CreateCTA t={t} />
    </V2Frame>
  );
}

Object.assign(window, { CreateModeTime, CreateModeCal });
