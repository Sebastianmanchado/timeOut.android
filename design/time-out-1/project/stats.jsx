// TIME OUT — Stats screen, 3 variants
// Depends on TOKENS, SPACE, RADIUS, TYPE, Icon, ScreenFrame/StatusBarM/TabBarM from modes.jsx

// Tiny icons specific to stats
const StatIcon = {
  flame: (c) => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <path d="M12 3c1 4 5 5 5 10a5 5 0 01-10 0c0-2 1-3 2-4-1 3 1 4 2 4 0-3-1-5 1-10z" stroke={c} strokeWidth="1.4" strokeLinejoin="round"/>
    </svg>
  ),
  arrow: (c) => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
      <path d="M7 17L17 7M17 7H9M17 7v8" stroke={c} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  arrowDown: (c) => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
      <path d="M7 7l10 10M17 17H9M17 17V9" stroke={c} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  share: (c) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M4 12v7a1 1 0 001 1h14a1 1 0 001-1v-7M16 6l-4-4-4 4M12 2v13" stroke={c} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
};

// Weekly data — hours saved per day
const WEEK = [
  { d: 'L', h: 2.1, modes: ['trabajo'] },
  { d: 'M', h: 3.4, modes: ['trabajo', 'estudio'] },
  { d: 'M', h: 1.2, modes: ['trabajo'] },
  { d: 'J', h: 4.0, modes: ['trabajo', 'lectura'] },
  { d: 'V', h: 2.8, modes: ['trabajo'] },
  { d: 'S', h: 0.4, modes: [] },
  { d: 'D', h: 1.6, modes: ['lectura'] },
];
const TOTAL_H = WEEK.reduce((s, w) => s + w.h, 0); // 15.5

const TOP_MODES = [
  { name: 'Trabajo', emoji: '🎯', h: 9.2, pct: 0.59, color: 'primary' },
  { name: 'Estudio', emoji: '📚', h: 3.1, pct: 0.20, color: 'accent' },
  { name: 'Lectura', emoji: '🌙', h: 2.0, pct: 0.13, color: 'accent' },
  { name: 'Gym', emoji: '🏋️', h: 1.2, pct: 0.08, color: 'primary' },
];

const TOP_APPS = [
  { name: 'Instagram', cat: 'Social', saved: '4h 12m', down: true },
  { name: 'TikTok', cat: 'Social', saved: '2h 48m', down: true },
  { name: 'YouTube', cat: 'Video', saved: '1h 34m', down: true },
  { name: 'X', cat: 'Social', saved: '48m', down: true },
];

// ═══════════════════════════════════════════════════════════════════
// VARIANT 1 — Editorial, número hero
// ═══════════════════════════════════════════════════════════════════
function StatsV1({ t, dark }) {
  const maxH = Math.max(...WEEK.map(w => w.h));

  return (
    <ScreenFrame t={t} dark={dark}>
      <StatusBarM t={t} />

      {/* Header */}
      <div style={{
        padding: '14px 24px 6px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <div>
          <div style={{
            fontFamily: TYPE.sans, fontSize: 11, fontWeight: 500,
            letterSpacing: 2.5, textTransform: 'uppercase',
            color: t.textTertiary, marginBottom: 4,
          }}>Stats</div>
          <div style={{
            fontFamily: TYPE.sans, fontSize: 13, color: t.textSecondary,
          }}>Semana del 13 al 19 de abril</div>
        </div>
        <div style={{
          width: 36, height: 36, borderRadius: RADIUS.pill,
          background: t.surface, border: `1px solid ${t.border}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          {StatIcon.share(t.textSecondary)}
        </div>
      </div>

      <div style={{
        position: 'absolute', top: 100, left: 0, right: 0, bottom: 100,
        overflow: 'hidden', padding: '0 24px',
      }}>
        {/* Hero number */}
        <div style={{ padding: '12px 0 20px' }}>
          <div style={{
            fontFamily: TYPE.sans, fontSize: 10.5, fontWeight: 500,
            letterSpacing: 2, textTransform: 'uppercase',
            color: t.textTertiary, marginBottom: 6,
          }}>Tiempo fuera</div>
          <div style={{
            fontFamily: TYPE.serif, fontSize: 88, lineHeight: 0.95,
            color: t.textPrimary, letterSpacing: -3,
            display: 'flex', alignItems: 'baseline', gap: 4,
          }}>
            <span>15</span>
            <span style={{ fontSize: 48, color: t.textSecondary, fontStyle: 'italic', marginRight: 4 }}>h</span>
            <span>30</span>
            <span style={{ fontSize: 48, color: t.textSecondary, fontStyle: 'italic' }}>m</span>
          </div>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 6, marginTop: 10,
            fontFamily: TYPE.sans, fontSize: 12.5, color: t.textSecondary,
          }}>
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: 3,
              padding: '2px 8px', borderRadius: RADIUS.pill,
              background: t.accentSoft, color: t.accent,
              fontWeight: 600, fontSize: 11,
            }}>
              {StatIcon.arrow(t.accent)} 18%
            </span>
            <span>vs semana anterior</span>
          </div>
        </div>

        {/* Bar chart */}
        <div style={{ marginBottom: 24 }}>
          <div style={{
            display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
            gap: 8, height: 120, paddingBottom: 4,
            borderBottom: `1px solid ${t.border}`,
          }}>
            {WEEK.map((w, i) => {
              const pct = w.h / maxH;
              const isToday = i === 4; // Friday
              return (
                <div key={i} style={{
                  flex: 1, display: 'flex', flexDirection: 'column',
                  alignItems: 'center', gap: 6, height: '100%',
                  justifyContent: 'flex-end',
                }}>
                  <div style={{
                    fontFamily: TYPE.mono, fontSize: 9, color: t.textTertiary,
                    opacity: w.h > 0 ? 1 : 0,
                  }}>{w.h.toFixed(1)}</div>
                  <div style={{
                    width: '100%', height: `${pct * 100}%`,
                    background: isToday ? t.primary : t.textPrimary,
                    opacity: isToday ? 1 : 0.85,
                    borderRadius: `${RADIUS.sm}px ${RADIUS.sm}px 2px 2px`,
                    minHeight: w.h > 0 ? 4 : 0,
                  }} />
                </div>
              );
            })}
          </div>
          <div style={{
            display: 'flex', justifyContent: 'space-between', gap: 8,
            marginTop: 8, padding: '0 2px',
          }}>
            {WEEK.map((w, i) => (
              <div key={i} style={{
                flex: 1, textAlign: 'center',
                fontFamily: TYPE.sans, fontSize: 11,
                fontWeight: i === 4 ? 600 : 400,
                color: i === 4 ? t.primary : t.textTertiary,
              }}>{w.d}</div>
            ))}
          </div>
        </div>

        {/* Top modes */}
        <div>
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
            marginBottom: 12,
          }}>
            <div style={{
              fontFamily: TYPE.serif, fontSize: 20, fontStyle: 'italic',
              color: t.textPrimary, letterSpacing: -0.3,
            }}>Por modo</div>
            <div style={{
              fontFamily: TYPE.sans, fontSize: 11, color: t.textTertiary,
            }}>Ver todos</div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {TOP_MODES.slice(0, 3).map((m) => {
              const color = m.color === 'primary' ? t.primary : t.accent;
              return (
                <div key={m.name} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{
                    width: 32, height: 32, borderRadius: RADIUS.md,
                    background: t.bgElevated, border: `1px solid ${t.border}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 16,
                  }}>{m.emoji}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{
                      display: 'flex', justifyContent: 'space-between',
                      marginBottom: 4,
                    }}>
                      <span style={{ fontFamily: TYPE.sans, fontSize: 13, fontWeight: 500, color: t.textPrimary }}>{m.name}</span>
                      <span style={{ fontFamily: TYPE.serif, fontSize: 15, fontStyle: 'italic', color: t.textPrimary, letterSpacing: -0.3 }}>{m.h.toFixed(1)}<span style={{ color: t.textSecondary }}>h</span></span>
                    </div>
                    <div style={{
                      height: 4, borderRadius: RADIUS.pill,
                      background: t.surfaceAlt, overflow: 'hidden',
                    }}>
                      <div style={{ width: `${m.pct * 100}%`, height: '100%', background: color, borderRadius: RADIUS.pill }} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <TabBarM t={t} active="stats" />
    </ScreenFrame>
  );
}

// ═══════════════════════════════════════════════════════════════════
// VARIANT 2 — Journal / revista, racha protagonista
// ═══════════════════════════════════════════════════════════════════
function StatsV2({ t, dark }) {
  const maxH = Math.max(...WEEK.map(w => w.h));
  return (
    <ScreenFrame t={t} dark={dark}>
      <StatusBarM t={t} />

      <div style={{
        position: 'absolute', top: 60, left: 0, right: 0, bottom: 100,
        overflow: 'hidden',
      }}>
        {/* Issue header — magazine style */}
        <div style={{
          padding: '12px 24px 14px',
          borderBottom: `1px solid ${t.border}`,
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <div style={{
            fontFamily: TYPE.mono, fontSize: 10, letterSpacing: 1.5,
            color: t.textTertiary, textTransform: 'uppercase',
          }}>Nº 16 · Abr 13–19</div>
          <div style={{
            fontFamily: TYPE.sans, fontSize: 11, letterSpacing: 2,
            color: t.textTertiary, textTransform: 'uppercase', fontWeight: 500,
          }}>Tu semana</div>
        </div>

        {/* Streak hero */}
        <div style={{
          padding: '24px 24px 20px',
          background: t.tintFocus,
          position: 'relative', overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute', top: -60, right: -60,
            width: 220, height: 220, borderRadius: '50%',
            background: `radial-gradient(circle, ${t.primary}14, transparent 70%)`,
          }} />
          <div style={{
            fontFamily: TYPE.sans, fontSize: 11, fontWeight: 500,
            letterSpacing: 2, textTransform: 'uppercase',
            color: t.primary, marginBottom: 10,
            display: 'flex', alignItems: 'center', gap: 6,
          }}>
            {StatIcon.flame(t.primary)} Racha actual
          </div>
          <div style={{
            display: 'flex', alignItems: 'baseline', gap: 10,
            marginBottom: 14,
          }}>
            <div style={{
              fontFamily: TYPE.serif, fontSize: 100, lineHeight: 0.9,
              color: t.textPrimary, letterSpacing: -4, fontStyle: 'italic',
            }}>12</div>
            <div style={{
              fontFamily: TYPE.serif, fontSize: 28, color: t.textSecondary,
              fontStyle: 'italic', lineHeight: 1,
            }}>días</div>
          </div>
          <div style={{
            fontFamily: TYPE.sans, fontSize: 13, color: t.textSecondary,
            maxWidth: 280, lineHeight: 1.5,
          }}>
            Tu mejor racha hasta ahora fueron 18 días en marzo. Vas en camino.
          </div>
        </div>

        {/* Week as "days lived" */}
        <div style={{ padding: '22px 24px 18px' }}>
          <div style={{
            fontFamily: TYPE.serif, fontSize: 22, fontStyle: 'italic',
            color: t.textPrimary, letterSpacing: -0.4, marginBottom: 4,
          }}>Cómo fue cada día</div>
          <div style={{
            fontFamily: TYPE.sans, fontSize: 12, color: t.textTertiary,
            marginBottom: 16,
          }}>Horas de bloqueo por día · Total <span style={{ color: t.textPrimary, fontWeight: 600 }}>{TOTAL_H.toFixed(1)}h</span></div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {WEEK.map((w, i) => {
              const pct = maxH > 0 ? w.h / maxH : 0;
              const isToday = i === 4;
              return (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{
                    width: 22,
                    fontFamily: TYPE.sans, fontSize: 12, fontWeight: 500,
                    color: isToday ? t.primary : t.textSecondary,
                  }}>{w.d}</div>
                  <div style={{
                    flex: 1, height: 22, position: 'relative',
                    background: t.surfaceAlt, borderRadius: RADIUS.sm,
                    overflow: 'hidden',
                  }}>
                    <div style={{
                      position: 'absolute', inset: 0, width: `${pct * 100}%`,
                      background: isToday ? t.primary : t.textPrimary,
                      opacity: isToday ? 1 : 0.7,
                      borderRadius: RADIUS.sm,
                    }} />
                    <div style={{
                      position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)',
                      fontFamily: TYPE.mono, fontSize: 10, letterSpacing: 0.5,
                      color: pct > 0.5 ? t.bg : t.textTertiary,
                    }}>{w.h > 0 ? `${w.h.toFixed(1)}h` : '—'}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mini essay */}
        <div style={{
          padding: '18px 24px 6px',
          borderTop: `1px solid ${t.border}`,
        }}>
          <div style={{
            fontFamily: TYPE.sans, fontSize: 10.5, fontWeight: 600,
            letterSpacing: 2, textTransform: 'uppercase',
            color: t.textTertiary, marginBottom: 10,
          }}>Nota</div>
          <div style={{
            fontFamily: TYPE.serif, fontSize: 18, lineHeight: 1.35,
            color: t.textPrimary, letterSpacing: -0.2,
          }}>
            <em>Tus jueves</em> son los más enfocados — 4 horas de
            bloqueo, el doble del promedio.
          </div>
        </div>
      </div>

      <TabBarM t={t} active="stats" />
    </ScreenFrame>
  );
}

// ═══════════════════════════════════════════════════════════════════
// VARIANT 3 — Dashboard compacto
// ═══════════════════════════════════════════════════════════════════
function StatsV3({ t, dark }) {
  const maxH = Math.max(...WEEK.map(w => w.h));

  const Metric = ({ label, value, unit, delta, down }) => (
    <div style={{
      padding: '14px 14px 12px',
      background: t.bgElevated, border: `1px solid ${t.border}`,
      borderRadius: RADIUS.lg,
    }}>
      <div style={{
        fontFamily: TYPE.sans, fontSize: 10, fontWeight: 500,
        letterSpacing: 1.5, textTransform: 'uppercase',
        color: t.textTertiary, marginBottom: 6,
      }}>{label}</div>
      <div style={{
        display: 'flex', alignItems: 'baseline', gap: 3,
        marginBottom: 4,
      }}>
        <span style={{
          fontFamily: TYPE.serif, fontSize: 28, lineHeight: 1,
          color: t.textPrimary, letterSpacing: -0.8, fontStyle: 'italic',
        }}>{value}</span>
        {unit && <span style={{
          fontFamily: TYPE.sans, fontSize: 11, color: t.textSecondary,
        }}>{unit}</span>}
      </div>
      {delta && (
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 3,
          fontFamily: TYPE.sans, fontSize: 10.5, fontWeight: 600,
          color: down ? t.textSecondary : t.accent,
        }}>
          {down ? StatIcon.arrowDown(t.textSecondary) : StatIcon.arrow(t.accent)}
          {delta}
        </div>
      )}
    </div>
  );

  return (
    <ScreenFrame t={t} dark={dark}>
      <StatusBarM t={t} />

      {/* Header with period toggle */}
      <div style={{ padding: '14px 24px 10px' }}>
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
          marginBottom: 12,
        }}>
          <div>
            <div style={{
              fontFamily: TYPE.sans, fontSize: 11, fontWeight: 500,
              letterSpacing: 2.5, textTransform: 'uppercase',
              color: t.textTertiary, marginBottom: 4,
            }}>Stats</div>
            <div style={{
              fontFamily: TYPE.serif, fontSize: 30, lineHeight: 1,
              color: t.textPrimary, letterSpacing: -0.8, fontStyle: 'italic',
            }}>Esta semana</div>
          </div>
        </div>

        {/* Period toggle */}
        <div style={{
          display: 'flex', gap: 4, padding: 3,
          background: t.surfaceAlt, borderRadius: RADIUS.pill,
          width: 'fit-content',
        }}>
          {['Día', 'Semana', 'Mes', 'Año'].map((p, i) => {
            const on = i === 1;
            return (
              <div key={p} style={{
                padding: '6px 14px', borderRadius: RADIUS.pill,
                background: on ? t.surface : 'transparent',
                fontFamily: TYPE.sans, fontSize: 12, fontWeight: on ? 600 : 500,
                color: on ? t.textPrimary : t.textSecondary,
                boxShadow: on ? '0 1px 3px rgba(0,0,0,0.05)' : 'none',
              }}>{p}</div>
            );
          })}
        </div>
      </div>

      <div style={{
        position: 'absolute', top: 158, left: 0, right: 0, bottom: 100,
        overflow: 'hidden', padding: '4px 24px 20px',
      }}>
        {/* Metric grid */}
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8,
          marginBottom: 16,
        }}>
          <Metric label="Tiempo fuera" value="15.5" unit="h" delta="18%" />
          <Metric label="Sesiones" value="23" delta="4 más" />
          <Metric label="Tags NFC" value="41" unit="toques" delta="12%" />
          <Metric label="Frenos usados" value="1" unit="/ 3" />
        </div>

        {/* Area chart */}
        <div style={{
          padding: '14px 14px 10px',
          background: t.bgElevated, border: `1px solid ${t.border}`,
          borderRadius: RADIUS.lg, marginBottom: 14,
        }}>
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
            marginBottom: 12,
          }}>
            <div style={{
              fontFamily: TYPE.sans, fontSize: 11, fontWeight: 500,
              letterSpacing: 1.5, textTransform: 'uppercase',
              color: t.textTertiary,
            }}>Por día</div>
            <div style={{
              fontFamily: TYPE.serif, fontSize: 16, fontStyle: 'italic',
              color: t.textPrimary,
            }}>{TOTAL_H.toFixed(1)}<span style={{ color: t.textSecondary, fontSize: 11, fontFamily: TYPE.sans, fontStyle: 'normal' }}>h total</span></div>
          </div>
          {/* SVG area chart */}
          <svg width="100%" height="84" viewBox="0 0 280 84" preserveAspectRatio="none">
            <defs>
              <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={t.primary} stopOpacity="0.25"/>
                <stop offset="100%" stopColor={t.primary} stopOpacity="0"/>
              </linearGradient>
            </defs>
            {(() => {
              const pts = WEEK.map((w, i) => {
                const x = (i / (WEEK.length - 1)) * 280;
                const y = 74 - (w.h / maxH) * 60;
                return [x, y];
              });
              const pathLine = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0]} ${p[1]}`).join(' ');
              const pathArea = `${pathLine} L 280 84 L 0 84 Z`;
              return (
                <>
                  <path d={pathArea} fill="url(#areaFill)" />
                  <path d={pathLine} stroke={t.primary} strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  {pts.map((p, i) => (
                    <circle key={i} cx={p[0]} cy={p[1]} r={i === 4 ? 3.5 : 2} fill={i === 4 ? t.primary : t.bgElevated} stroke={t.primary} strokeWidth="1.5"/>
                  ))}
                </>
              );
            })()}
          </svg>
          <div style={{
            display: 'flex', justifyContent: 'space-between', marginTop: 4,
            fontFamily: TYPE.mono, fontSize: 9, color: t.textTertiary,
          }}>
            {WEEK.map((w, i) => <span key={i}>{w.d}</span>)}
          </div>
        </div>

        {/* Top apps — horizontal bars */}
        <div>
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
            marginBottom: 10,
          }}>
            <div style={{
              fontFamily: TYPE.sans, fontSize: 11, fontWeight: 500,
              letterSpacing: 1.5, textTransform: 'uppercase',
              color: t.textTertiary,
            }}>Top apps bloqueadas</div>
            <div style={{ fontFamily: TYPE.sans, fontSize: 11, color: t.textTertiary }}>Ver todas</div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {TOP_APPS.slice(0, 3).map(a => (
              <div key={a.name} style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '8px 10px', borderRadius: RADIUS.md,
                background: t.bgElevated, border: `1px solid ${t.border}`,
              }}>
                <div style={{
                  width: 26, height: 26, borderRadius: 6,
                  background: t.surfaceAlt,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: TYPE.sans, fontSize: 11, fontWeight: 700,
                  color: t.textSecondary, letterSpacing: -0.5,
                }}>{a.name[0]}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: TYPE.sans, fontSize: 12.5, fontWeight: 500, color: t.textPrimary }}>{a.name}</div>
                  <div style={{ fontFamily: TYPE.sans, fontSize: 10.5, color: t.textTertiary }}>{a.cat}</div>
                </div>
                <div style={{
                  fontFamily: TYPE.serif, fontSize: 14, fontStyle: 'italic',
                  color: t.textPrimary, letterSpacing: -0.2,
                }}>{a.saved}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <TabBarM t={t} active="stats" />
    </ScreenFrame>
  );
}

Object.assign(window, { StatsV1, StatsV2, StatsV3 });
