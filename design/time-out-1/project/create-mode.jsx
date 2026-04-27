// TIME OUT — Create Mode screen
// Depends on TOKENS, SPACE, RADIUS, TYPE, Icon, ScreenFrame, StatusBarM

const CreateIcon = {
  close: (c) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M6 6l12 12M18 6L6 18" stroke={c} strokeWidth="1.6" strokeLinecap="round"/>
    </svg>
  ),
  plus: (c) => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <path d="M12 5v14M5 12h14" stroke={c} strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  ),
  minus: (c) => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <path d="M5 12h14" stroke={c} strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  ),
  chevron: (c) => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <path d="M9 6l6 6-6 6" stroke={c} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  grid: (c) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" stroke={c} strokeWidth="1.4"/>
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" stroke={c} strokeWidth="1.4"/>
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" stroke={c} strokeWidth="1.4"/>
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" stroke={c} strokeWidth="1.4"/>
    </svg>
  ),
  dice: (c) => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <rect x="3.5" y="3.5" width="17" height="17" rx="3" stroke={c} strokeWidth="1.4"/>
      <circle cx="8.5" cy="8.5" r="1.2" fill={c}/>
      <circle cx="15.5" cy="8.5" r="1.2" fill={c}/>
      <circle cx="12" cy="12" r="1.2" fill={c}/>
      <circle cx="8.5" cy="15.5" r="1.2" fill={c}/>
      <circle cx="15.5" cy="15.5" r="1.2" fill={c}/>
    </svg>
  ),
  adult: (c) => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke={c} strokeWidth="1.4"/>
      <path d="M5.5 5.5l13 13" stroke={c} strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  ),
  pause: (c) => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill={c}>
      <rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>
    </svg>
  ),
  clock: (c) => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke={c} strokeWidth="1.4"/>
      <path d="M12 7v5l3.5 2" stroke={c} strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  ),
  block: (c) => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <rect x="4" y="4" width="16" height="16" rx="3" fill={c}/>
    </svg>
  ),
  cal: (c) => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <rect x="3.5" y="5.5" width="17" height="15" rx="2" stroke={c} strokeWidth="1.4"/>
      <path d="M3.5 10h17M8 3v4M16 3v4" stroke={c} strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  ),
};

// Toggle switch
function Sw({ on, t }) {
  return (
    <div style={{
      width: 42, height: 24, borderRadius: 999,
      background: on ? t.primary : t.surfaceAlt,
      border: on ? 'none' : `1px solid ${t.border}`,
      position: 'relative', flexShrink: 0,
    }}>
      <div style={{
        position: 'absolute', top: 2, left: on ? 20 : 2,
        width: 20, height: 20, borderRadius: '50%',
        background: '#fff',
        boxShadow: '0 1px 2px rgba(0,0,0,0.15)',
      }} />
    </div>
  );
}

// Stepper: − value +
function Stepper({ value, unit, t, min = false, max = false }) {
  const Btn = ({ icon, dim }) => (
    <div style={{
      width: 32, height: 32, borderRadius: RADIUS.pill,
      background: dim ? t.surfaceAlt : t.surface,
      border: `1px solid ${t.border}`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      opacity: dim ? 0.5 : 1,
    }}>{icon}</div>
  );
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 14,
    }}>
      <Btn icon={CreateIcon.minus(t.textPrimary)} dim={min} />
      <div style={{
        minWidth: 60, textAlign: 'center',
        fontFamily: TYPE.serif, fontSize: 28, lineHeight: 1,
        color: t.textPrimary, fontStyle: 'italic', letterSpacing: -0.5,
      }}>
        {value}
        {unit && <span style={{
          fontSize: 16, color: t.textSecondary, marginLeft: 3,
          fontFamily: TYPE.sans, fontStyle: 'normal', fontWeight: 500,
        }}>{unit}</span>}
      </div>
      <Btn icon={CreateIcon.plus(t.textPrimary)} dim={max} />
    </div>
  );
}

// Type card (Bloqueo total / Límite / Calendario)
function TypeCard({ icon, label, desc, active, t }) {
  return (
    <div style={{
      flex: 1, padding: '14px 10px 12px',
      background: active ? t.tintFocus : t.bgElevated,
      border: active ? `1.5px solid ${t.primary}` : `1px solid ${t.border}`,
      borderRadius: RADIUS.lg,
      position: 'relative',
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      gap: 6, textAlign: 'center',
    }}>
      {active && (
        <div style={{
          position: 'absolute', top: 8, right: 8,
          width: 14, height: 14, borderRadius: 999,
          background: t.primary, color: t.bg,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4.2l1.6 1.6L6.8 2" stroke={t.bg} strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
      )}
      <div style={{
        width: 34, height: 34, borderRadius: RADIUS.sm,
        background: active ? t.surface : t.surfaceAlt,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>{icon}</div>
      <div style={{
        fontFamily: TYPE.sans, fontSize: 12, fontWeight: 600,
        color: t.textPrimary, marginTop: 2,
      }}>{label}</div>
      <div style={{
        fontFamily: TYPE.sans, fontSize: 10, color: t.textSecondary,
        lineHeight: 1.3,
      }}>{desc}</div>
    </div>
  );
}

// Section with "NN · Title"
function FormSection({ num, title, children, t, desc }) {
  return (
    <div style={{ padding: '18px 0 6px' }}>
      <div style={{
        display: 'flex', alignItems: 'baseline', gap: 8,
        marginBottom: desc ? 4 : 10,
      }}>
        <span style={{
          fontFamily: TYPE.mono, fontSize: 10, color: t.textTertiary,
          letterSpacing: 1,
        }}>{num}</span>
        <span style={{
          fontFamily: TYPE.serif, fontSize: 20, fontStyle: 'italic',
          color: t.textPrimary, letterSpacing: -0.3, lineHeight: 1,
        }}>{title}</span>
      </div>
      {desc && <div style={{
        fontFamily: TYPE.sans, fontSize: 11.5, color: t.textTertiary,
        marginBottom: 12, maxWidth: 300, lineHeight: 1.5,
      }}>{desc}</div>}
      {children}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// V1 — Form editorial largo
// ═══════════════════════════════════════════════════════════════════
function CreateModeV1({ t, dark, type = 'total' }) {
  return (
    <ScreenFrame t={t} dark={dark}>
      <StatusBarM t={t} />

      {/* Sticky header */}
      <div style={{
        padding: '10px 20px 12px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        borderBottom: `1px solid ${t.border}`,
        background: t.bg,
      }}>
        <div style={{
          width: 34, height: 34, borderRadius: RADIUS.pill,
          background: t.surface, border: `1px solid ${t.border}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>{CreateIcon.close(t.textPrimary)}</div>
        <div style={{
          fontFamily: TYPE.sans, fontSize: 12, fontWeight: 500,
          letterSpacing: 2, textTransform: 'uppercase',
          color: t.textTertiary,
        }}>Nuevo modo</div>
        <div style={{
          padding: '8px 14px', borderRadius: RADIUS.pill,
          background: t.textPrimary, color: t.bg,
          fontFamily: TYPE.sans, fontSize: 12, fontWeight: 600,
        }}>Guardar</div>
      </div>

      {/* Scrollable body */}
      <div style={{
        position: 'absolute', top: 100, left: 0, right: 0, bottom: 0,
        overflow: 'hidden', padding: '0 22px 20px',
      }}>
        {/* Identidad hero */}
        <div style={{
          padding: '24px 0 20px',
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          gap: 14,
        }}>
          <div style={{
            width: 84, height: 84, borderRadius: RADIUS.xl,
            background: t.tintFocus, border: `1px dashed ${t.borderStrong}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 40, position: 'relative',
          }}>
            🎯
            <div style={{
              position: 'absolute', bottom: -4, right: -4,
              width: 24, height: 24, borderRadius: RADIUS.pill,
              background: t.textPrimary, color: t.bg,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: `2px solid ${t.bg}`,
            }}>{CreateIcon.plus(t.bg)}</div>
          </div>
          <div style={{
            fontFamily: TYPE.serif, fontSize: 34, lineHeight: 1,
            color: t.textPrimary, fontStyle: 'italic', letterSpacing: -0.8,
            borderBottom: `1.5px solid ${t.primary}`,
            paddingBottom: 2, minWidth: 140, textAlign: 'center',
          }}>
            Trabajo<span style={{ color: t.primary, fontStyle: 'normal', animation: 'blink 1s infinite' }}>|</span>
          </div>
          <div style={{
            fontFamily: TYPE.sans, fontSize: 11, color: t.textTertiary,
            letterSpacing: 1, textTransform: 'uppercase',
          }}>Toca el emoji o el nombre para editar</div>
        </div>

        <FormSection num="01" title="Tipo de bloqueo" t={t}>
          <div style={{ display: 'flex', gap: 8 }}>
            <TypeCard
              icon={CreateIcon.clock(t.textSecondary)}
              label="Tiempo diario"
              desc="Límite en minutos"
              active={type === 'limit'}
              t={t}
            />
            <TypeCard
              icon={CreateIcon.block(type === 'total' ? t.primary : t.textSecondary)}
              label="Bloqueo total"
              desc="Hasta que lo saques"
              active={type === 'total'}
              t={t}
            />
            <TypeCard
              icon={CreateIcon.cal(t.textSecondary)}
              label="Calendario"
              desc="Por horario"
              active={type === 'schedule'}
              t={t}
            />
          </div>
        </FormSection>

        <FormSection num="02" title="Apps bloqueadas" t={t}>
          <div style={{
            padding: '14px 16px', borderRadius: RADIUS.lg,
            background: t.bgElevated, border: `1px solid ${t.border}`,
            display: 'flex', alignItems: 'center', gap: 12,
          }}>
            <div style={{
              display: 'flex', alignItems: 'center',
            }}>
              {['📷', '🎵', '🎬', '🕹️'].map((e, i) => (
                <div key={i} style={{
                  width: 30, height: 30, borderRadius: RADIUS.sm,
                  background: t.surface, border: `1px solid ${t.border}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 14, marginLeft: i === 0 ? 0 : -8, zIndex: 4 - i,
                }}>{e}</div>
              ))}
              <div style={{
                width: 30, height: 30, borderRadius: RADIUS.sm,
                background: t.surfaceAlt, border: `1px solid ${t.border}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginLeft: -8, fontFamily: TYPE.sans, fontSize: 10, fontWeight: 600,
                color: t.textSecondary,
              }}>+14</div>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{
                fontFamily: TYPE.sans, fontSize: 13, fontWeight: 500,
                color: t.textPrimary,
              }}>18 apps seleccionadas</div>
              <div style={{
                fontFamily: TYPE.sans, fontSize: 11, color: t.textTertiary,
                marginTop: 2,
              }}>Toca para abrir el selector del sistema</div>
            </div>
            {CreateIcon.chevron(t.textTertiary)}
          </div>
        </FormSection>

        <FormSection num="03" title="Filtros de contenido" t={t} desc="Se aplican siempre que este modo esté activo.">
          <div style={{
            background: t.bgElevated, border: `1px solid ${t.border}`,
            borderRadius: RADIUS.lg, overflow: 'hidden',
          }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '12px 14px',
              borderBottom: `1px solid ${t.border}`,
            }}>
              <div style={{
                width: 30, height: 30, borderRadius: RADIUS.sm,
                background: t.surfaceAlt,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>{CreateIcon.dice(t.textPrimary)}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: TYPE.sans, fontSize: 13.5, fontWeight: 500, color: t.textPrimary }}>Apuestas</div>
                <div style={{ fontFamily: TYPE.sans, fontSize: 11, color: t.textTertiary, marginTop: 1 }}>Casinos, deportes, trading especulativo</div>
              </div>
              <Sw on={true} t={t} />
            </div>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '12px 14px',
            }}>
              <div style={{
                width: 30, height: 30, borderRadius: RADIUS.sm,
                background: t.surfaceAlt,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>{CreateIcon.adult(t.textPrimary)}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: TYPE.sans, fontSize: 13.5, fontWeight: 500, color: t.textPrimary }}>Contenido adulto</div>
                <div style={{ fontFamily: TYPE.sans, fontSize: 11, color: t.textTertiary, marginTop: 1 }}>Sitios y apps +18</div>
              </div>
              <Sw on={true} t={t} />
            </div>
          </div>
        </FormSection>

        <FormSection num="04" title="Breaks" t={t} desc="Pausas que podés tomar durante el modo sin desactivarlo.">
          <div style={{
            background: t.bgElevated, border: `1px solid ${t.border}`,
            borderRadius: RADIUS.lg, padding: '4px 16px',
          }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '14px 0',
              borderBottom: `1px solid ${t.border}`,
            }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: TYPE.sans, fontSize: 13.5, fontWeight: 500, color: t.textPrimary }}>Cantidad</div>
                <div style={{ fontFamily: TYPE.sans, fontSize: 11, color: t.textTertiary, marginTop: 1 }}>Breaks disponibles por sesión</div>
              </div>
              <Stepper value={2} t={t} />
            </div>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '14px 0',
            }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: TYPE.sans, fontSize: 13.5, fontWeight: 500, color: t.textPrimary }}>Duración</div>
                <div style={{ fontFamily: TYPE.sans, fontSize: 11, color: t.textTertiary, marginTop: 1 }}>Cada break dura</div>
              </div>
              <Stepper value={8} unit="min" t={t} />
            </div>
          </div>
          <div style={{
            fontFamily: TYPE.sans, fontSize: 11, color: t.textTertiary,
            marginTop: 10, paddingLeft: 2,
          }}>Entre 5 y 10 min · máx. 5 breaks</div>
        </FormSection>

        <div style={{ height: 40 }} />
      </div>
    </ScreenFrame>
  );
}

// ═══════════════════════════════════════════════════════════════════
// V2 — Bottom sheet estilo carta (sobre fondo difuminado de Modos)
// ═══════════════════════════════════════════════════════════════════
function CreateModeV2({ t, dark }) {
  return (
    <ScreenFrame t={t} dark={dark}>
      <StatusBarM t={t} />

      {/* Dimmed backdrop */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
        background: t.bg, zIndex: 0,
      }}>
        {/* fake blurred modes list */}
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

      {/* Bottom sheet */}
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 0, top: 80,
        background: t.bg,
        borderTopLeftRadius: 32, borderTopRightRadius: 32,
        boxShadow: '0 -20px 60px rgba(0,0,0,0.15)',
        zIndex: 10, overflow: 'hidden',
        padding: '10px 22px 22px',
      }}>
        {/* Handle */}
        <div style={{
          width: 40, height: 4, borderRadius: 999,
          background: t.borderStrong,
          margin: '0 auto 14px',
        }} />

        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          marginBottom: 18,
        }}>
          <div style={{ width: 34 }} />
          <div style={{
            fontFamily: TYPE.sans, fontSize: 12, fontWeight: 500,
            letterSpacing: 2, textTransform: 'uppercase',
            color: t.textTertiary,
          }}>Nuevo modo</div>
          <div style={{
            width: 34, height: 34, borderRadius: RADIUS.pill,
            background: t.surfaceAlt,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>{CreateIcon.close(t.textPrimary)}</div>
        </div>

        {/* Identity compact */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 14,
          padding: '14px 14px', borderRadius: RADIUS.lg,
          background: t.bgElevated, border: `1px solid ${t.border}`,
          marginBottom: 14,
        }}>
          <div style={{
            width: 54, height: 54, borderRadius: RADIUS.md,
            background: t.surfaceAlt, border: `1px dashed ${t.borderStrong}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 26,
          }}>🎯</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: TYPE.sans, fontSize: 10, color: t.textTertiary, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 4 }}>Nombre</div>
            <div style={{
              fontFamily: TYPE.serif, fontSize: 22, fontStyle: 'italic',
              color: t.textPrimary, letterSpacing: -0.4, lineHeight: 1,
              borderBottom: `1px solid ${t.border}`, paddingBottom: 4,
            }}>Trabajo profundo</div>
          </div>
        </div>

        {/* Type chips */}
        <div style={{
          display: 'flex', gap: 6, marginBottom: 14,
          padding: 4, background: t.surfaceAlt, borderRadius: RADIUS.pill,
        }}>
          {[
            { l: 'Tiempo', on: false },
            { l: 'Bloqueo total', on: true },
            { l: 'Calendario', on: false },
          ].map(o => (
            <div key={o.l} style={{
              flex: 1, padding: '8px 10px', textAlign: 'center',
              borderRadius: RADIUS.pill,
              background: o.on ? t.surface : 'transparent',
              fontFamily: TYPE.sans, fontSize: 12, fontWeight: o.on ? 600 : 500,
              color: o.on ? t.textPrimary : t.textSecondary,
              boxShadow: o.on ? '0 1px 2px rgba(0,0,0,0.06)' : 'none',
            }}>{o.l}</div>
          ))}
        </div>

        {/* Apps row */}
        <div style={{
          padding: '12px 14px', borderRadius: RADIUS.lg,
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
            <div style={{ fontFamily: TYPE.sans, fontSize: 11, color: t.textTertiary, marginTop: 1 }}>18 seleccionadas</div>
          </div>
          {CreateIcon.chevron(t.textTertiary)}
        </div>

        {/* Filters compact row */}
        <div style={{
          padding: '10px 14px', borderRadius: RADIUS.lg,
          background: t.bgElevated, border: `1px solid ${t.border}`,
          marginBottom: 10,
        }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 10,
            padding: '6px 0', borderBottom: `1px solid ${t.border}`,
          }}>
            {CreateIcon.dice(t.textSecondary)}
            <span style={{ flex: 1, fontFamily: TYPE.sans, fontSize: 13, color: t.textPrimary }}>Bloquear apuestas</span>
            <Sw on={true} t={t} />
          </div>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 10,
            padding: '6px 0',
          }}>
            {CreateIcon.adult(t.textSecondary)}
            <span style={{ flex: 1, fontFamily: TYPE.sans, fontSize: 13, color: t.textPrimary }}>Contenido adulto</span>
            <Sw on={true} t={t} />
          </div>
        </div>

        {/* Breaks compact */}
        <div style={{
          padding: '12px 14px', borderRadius: RADIUS.lg,
          background: t.bgElevated, border: `1px solid ${t.border}`,
          marginBottom: 14,
        }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 8,
            marginBottom: 10,
          }}>
            {CreateIcon.pause(t.textPrimary)}
            <span style={{ fontFamily: TYPE.sans, fontSize: 13, fontWeight: 600, color: t.textPrimary }}>Breaks</span>
          </div>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 10,
            padding: '6px 0',
          }}>
            <span style={{ flex: 1, fontFamily: TYPE.sans, fontSize: 12.5, color: t.textSecondary }}>Cantidad</span>
            <Stepper value={2} t={t} />
          </div>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 10,
            padding: '6px 0',
          }}>
            <span style={{ flex: 1, fontFamily: TYPE.sans, fontSize: 12.5, color: t.textSecondary }}>Duración</span>
            <Stepper value={8} unit="min" t={t} />
          </div>
        </div>

        {/* CTA */}
        <div style={{
          padding: '15px 16px', borderRadius: RADIUS.pill,
          background: t.textPrimary, color: t.bg, textAlign: 'center',
          fontFamily: TYPE.sans, fontSize: 14, fontWeight: 600,
        }}>Crear modo</div>
      </div>
    </ScreenFrame>
  );
}

// ═══════════════════════════════════════════════════════════════════
// V3 — Wizard paso 1 (identidad + tipo), con progress
// ═══════════════════════════════════════════════════════════════════
function CreateModeV3({ t, dark }) {
  return (
    <ScreenFrame t={t} dark={dark}>
      <StatusBarM t={t} />

      {/* Header with progress */}
      <div style={{ padding: '12px 20px 10px' }}>
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          marginBottom: 14,
        }}>
          <div style={{
            width: 34, height: 34, borderRadius: RADIUS.pill,
            background: t.surface, border: `1px solid ${t.border}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>{CreateIcon.close(t.textPrimary)}</div>
          <div style={{
            fontFamily: TYPE.mono, fontSize: 11, letterSpacing: 1,
            color: t.textTertiary,
          }}>01 / 02</div>
          <div style={{ width: 34 }} />
        </div>
        {/* Progress bars */}
        <div style={{ display: 'flex', gap: 6 }}>
          <div style={{ flex: 1, height: 3, borderRadius: 999, background: t.textPrimary }} />
          <div style={{ flex: 1, height: 3, borderRadius: 999, background: t.surfaceAlt }} />
        </div>
      </div>

      <div style={{
        position: 'absolute', top: 90, left: 0, right: 0, bottom: 96,
        overflow: 'hidden', padding: '20px 22px 20px',
      }}>
        <div style={{
          fontFamily: TYPE.sans, fontSize: 11, fontWeight: 500,
          letterSpacing: 2, textTransform: 'uppercase',
          color: t.textTertiary, marginBottom: 6,
        }}>Paso 1 · Identidad</div>
        <div style={{
          fontFamily: TYPE.serif, fontSize: 36, lineHeight: 1.05,
          color: t.textPrimary, letterSpacing: -1, fontStyle: 'italic',
          marginBottom: 26,
        }}>Dale un emoji<br/>y un nombre.</div>

        {/* Emoji picker preview grid */}
        <div style={{
          padding: '16px 14px', borderRadius: RADIUS.lg,
          background: t.bgElevated, border: `1px solid ${t.border}`,
          marginBottom: 14,
        }}>
          <div style={{
            fontFamily: TYPE.sans, fontSize: 10.5, letterSpacing: 1.5,
            textTransform: 'uppercase', color: t.textTertiary, marginBottom: 10,
          }}>Emoji</div>
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 6,
          }}>
            {['🎯','📚','📱','🌙','🏋️','😴','🧘','🍽️','✈️','🎨','☕','💼','🎵','⚡'].map((e, i) => {
              const on = i === 0;
              return (
                <div key={i} style={{
                  aspectRatio: '1', borderRadius: RADIUS.sm,
                  background: on ? t.primary : t.surface,
                  border: `1px solid ${on ? t.primary : t.border}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 18,
                }}>{e}</div>
              );
            })}
          </div>
        </div>

        {/* Name input */}
        <div style={{
          padding: '16px 16px 14px', borderRadius: RADIUS.lg,
          background: t.bgElevated, border: `1px solid ${t.border}`,
          marginBottom: 14,
        }}>
          <div style={{
            fontFamily: TYPE.sans, fontSize: 10.5, letterSpacing: 1.5,
            textTransform: 'uppercase', color: t.textTertiary, marginBottom: 8,
          }}>Nombre</div>
          <div style={{
            fontFamily: TYPE.serif, fontSize: 28, fontStyle: 'italic',
            color: t.textPrimary, letterSpacing: -0.5, lineHeight: 1,
            borderBottom: `1.5px solid ${t.primary}`, paddingBottom: 6,
          }}>
            Trabajo<span style={{ color: t.primary, fontStyle: 'normal' }}>|</span>
          </div>
          <div style={{
            fontFamily: TYPE.sans, fontSize: 11, color: t.textTertiary,
            marginTop: 8,
          }}>Máx. 20 caracteres · 7/20</div>
        </div>

        {/* Preview chip */}
        <div style={{
          padding: '14px 16px', borderRadius: RADIUS.lg,
          background: t.tintFocus, border: `1px dashed ${t.borderStrong}`,
        }}>
          <div style={{
            fontFamily: TYPE.sans, fontSize: 10.5, letterSpacing: 1.5,
            textTransform: 'uppercase', color: t.textTertiary, marginBottom: 10,
          }}>Previsualización</div>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 10,
            padding: '6px 14px 6px 8px',
            background: t.surface, border: `1px solid ${t.border}`,
            borderRadius: RADIUS.pill,
          }}>
            <span style={{ fontSize: 18 }}>🎯</span>
            <span style={{ fontFamily: TYPE.sans, fontSize: 13, fontWeight: 600, color: t.textPrimary }}>Trabajo</span>
          </div>
        </div>
      </div>

      {/* Fixed bottom CTA */}
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 0,
        padding: '14px 20px 22px',
        background: t.bg,
        borderTop: `1px solid ${t.border}`,
      }}>
        <div style={{
          padding: '15px 16px', borderRadius: RADIUS.pill,
          background: t.textPrimary, color: t.bg, textAlign: 'center',
          fontFamily: TYPE.sans, fontSize: 14, fontWeight: 600,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        }}>
          Siguiente · Tipo de bloqueo
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path d="M5 12h14M13 6l6 6-6 6" stroke={t.bg} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>
    </ScreenFrame>
  );
}

Object.assign(window, { CreateModeV1, CreateModeV2, CreateModeV3 });
