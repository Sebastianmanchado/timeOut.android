// TIME OUT — Config screen, 3 variants
// Depends on TOKENS, SPACE, RADIUS, TYPE, Icon, ScreenFrame/StatusBarM/TabBarM

const CfgIcon = {
  chevron: (c) => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <path d="M9 6l6 6-6 6" stroke={c} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  user: (c) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="8" r="4" stroke={c} strokeWidth="1.4"/>
      <path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" stroke={c} strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  ),
  bell: (c) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15L6 16z" stroke={c} strokeWidth="1.4" strokeLinejoin="round"/>
      <path d="M10 21a2 2 0 0 0 4 0" stroke={c} strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  ),
  shield: (c) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M12 3l8 3v6c0 5-3.5 8.5-8 9-4.5-.5-8-4-8-9V6l8-3z" stroke={c} strokeWidth="1.4" strokeLinejoin="round"/>
    </svg>
  ),
  moon: (c) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M20 14A8 8 0 0 1 10 4a8 8 0 1 0 10 10z" stroke={c} strokeWidth="1.4" strokeLinejoin="round"/>
    </svg>
  ),
  nfcTag: (c) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M5 8c3.5-3.5 10.5-3.5 14 0M8 11c2-2 6-2 8 0M11 14c.6-.6 1.8-.6 2.4 0" stroke={c} strokeWidth="1.4" strokeLinecap="round"/>
      <circle cx="12" cy="18" r="1.4" fill={c}/>
    </svg>
  ),
  handbrake: (c) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M5 19V9a7 7 0 0 1 14 0v10" stroke={c} strokeWidth="1.4" strokeLinecap="round"/>
      <path d="M9 19v-3M15 19v-3" stroke={c} strokeWidth="1.4" strokeLinecap="round"/>
      <rect x="3" y="19" width="18" height="2" rx="1" fill={c}/>
    </svg>
  ),
  help: (c) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke={c} strokeWidth="1.4"/>
      <path d="M9.5 9.5a2.5 2.5 0 0 1 5 0c0 1.5-2.5 2-2.5 3.5" stroke={c} strokeWidth="1.4" strokeLinecap="round"/>
      <circle cx="12" cy="17" r="1" fill={c}/>
    </svg>
  ),
  info: (c) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke={c} strokeWidth="1.4"/>
      <path d="M12 8v.5M12 11v5" stroke={c} strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  ),
  download: (c) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M12 3v12M6 11l6 6 6-6M4 21h16" stroke={c} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  logout: (c) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M10 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5M16 17l5-5-5-5M21 12H9" stroke={c} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  plus: (c) => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path d="M12 5v14M5 12h14" stroke={c} strokeWidth="1.6" strokeLinecap="round"/>
    </svg>
  ),
};

// Switch component (iOS-style pill)
function Switch({ on, t }) {
  return (
    <div style={{
      width: 42, height: 24, borderRadius: 999,
      background: on ? t.primary : t.surfaceAlt,
      border: on ? 'none' : `1px solid ${t.border}`,
      position: 'relative', transition: 'all 0.2s',
      flexShrink: 0,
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

// Segmented control
function Segmented({ options, active, t }) {
  return (
    <div style={{
      display: 'flex', gap: 3, padding: 3,
      background: t.surfaceAlt, borderRadius: RADIUS.md,
    }}>
      {options.map((o, i) => {
        const on = i === active;
        return (
          <div key={o} style={{
            flex: 1, padding: '6px 10px', textAlign: 'center',
            borderRadius: RADIUS.sm - 2,
            background: on ? t.surface : 'transparent',
            fontFamily: TYPE.sans, fontSize: 11.5, fontWeight: on ? 600 : 500,
            color: on ? t.textPrimary : t.textSecondary,
            boxShadow: on ? '0 1px 2px rgba(0,0,0,0.06)' : 'none',
          }}>{o}</div>
        );
      })}
    </div>
  );
}

// Registered NFC tags
const TAGS = [
  { name: 'Escritorio', mode: 'Trabajo', emoji: '🎯', lastUsed: 'Hoy · 9:04' },
  { name: 'Mesa de luz', mode: 'Lectura', emoji: '🌙', lastUsed: 'Ayer · 23:12' },
  { name: 'Locker gym', mode: 'Gym', emoji: '🏋️', lastUsed: 'Mar · 18:30' },
];

// ═══════════════════════════════════════════════════════════════════
// VARIANT 1 — Lista clásica agrupada (iOS-like, sobrio)
// ═══════════════════════════════════════════════════════════════════
function ConfigV1({ t, dark }) {
  const Row = ({ icon, color, label, value, toggle, last, chevron = true }) => (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 12,
      padding: '14px 16px',
      borderBottom: last ? 'none' : `1px solid ${t.border}`,
    }}>
      <div style={{
        width: 30, height: 30, borderRadius: RADIUS.sm,
        background: color || t.surfaceAlt,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
      }}>{icon}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontFamily: TYPE.sans, fontSize: 14, color: t.textPrimary,
          fontWeight: 500,
        }}>{label}</div>
      </div>
      {value && <div style={{
        fontFamily: TYPE.sans, fontSize: 13, color: t.textSecondary,
      }}>{value}</div>}
      {toggle !== undefined && <Switch on={toggle} t={t} />}
      {chevron && toggle === undefined && CfgIcon.chevron(t.textTertiary)}
    </div>
  );

  const Group = ({ label, children }) => (
    <div style={{ marginBottom: 20 }}>
      <div style={{
        fontFamily: TYPE.sans, fontSize: 10.5, fontWeight: 500,
        letterSpacing: 2, textTransform: 'uppercase',
        color: t.textTertiary, padding: '0 6px 8px',
      }}>{label}</div>
      <div style={{
        background: t.bgElevated, border: `1px solid ${t.border}`,
        borderRadius: RADIUS.lg, overflow: 'hidden',
      }}>{children}</div>
    </div>
  );

  return (
    <ScreenFrame t={t} dark={dark}>
      <StatusBarM t={t} />

      {/* Header */}
      <div style={{ padding: '14px 24px 10px' }}>
        <div style={{
          fontFamily: TYPE.sans, fontSize: 11, fontWeight: 500,
          letterSpacing: 2.5, textTransform: 'uppercase',
          color: t.textTertiary, marginBottom: 4,
        }}>Config</div>
        <div style={{
          fontFamily: TYPE.serif, fontSize: 34, lineHeight: 1,
          color: t.textPrimary, letterSpacing: -0.8, fontStyle: 'italic',
        }}>Ajustes</div>
      </div>

      <div style={{
        position: 'absolute', top: 120, left: 0, right: 0, bottom: 100,
        overflow: 'hidden', padding: '4px 20px 20px',
      }}>
        {/* Profile row */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 14,
          padding: '14px 14px', borderRadius: RADIUS.lg,
          background: t.bgElevated, border: `1px solid ${t.border}`,
          marginBottom: 20,
        }}>
          <div style={{
            width: 48, height: 48, borderRadius: RADIUS.pill,
            background: t.primarySoft, color: t.primary,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: TYPE.serif, fontSize: 22, fontStyle: 'italic',
            letterSpacing: -0.5,
          }}>MT</div>
          <div style={{ flex: 1 }}>
            <div style={{
              fontFamily: TYPE.sans, fontSize: 15, fontWeight: 500,
              color: t.textPrimary,
            }}>Martín Torres</div>
            <div style={{
              fontFamily: TYPE.sans, fontSize: 12, color: t.textSecondary,
              marginTop: 2,
            }}>martin@torres.cl · Plus</div>
          </div>
          {CfgIcon.chevron(t.textTertiary)}
        </div>

        <Group label="Sesiones">
          <Row icon={CfgIcon.nfcTag(t.textPrimary)} label="Tags NFC" value="3 registrados" />
          <Row icon={CfgIcon.handbrake(t.primary)} color={t.primarySoft} label="Frenos de mano" value="1 / 3 este mes" last />
        </Group>

        <Group label="App">
          <Row icon={CfgIcon.bell(t.textPrimary)} label="Notificaciones" toggle={true} />
          <Row icon={CfgIcon.moon(t.textPrimary)} label="Apariencia" value="Sistema" />
          <Row icon={CfgIcon.shield(t.textPrimary)} label="PIN de desbloqueo" toggle={true} last />
        </Group>

        <Group label="Datos">
          <Row icon={CfgIcon.download(t.textPrimary)} label="Exportar historial" />
          <Row icon={CfgIcon.help(t.textPrimary)} label="Ayuda" last />
        </Group>
      </div>

      <TabBarM t={t} active="config" />
    </ScreenFrame>
  );
}

// ═══════════════════════════════════════════════════════════════════
// VARIANT 2 — Editorial, secciones grandes con título serif
// ═══════════════════════════════════════════════════════════════════
function ConfigV2({ t, dark }) {
  const EditorialRow = ({ icon, label, sub, value, toggle, last }) => (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 14,
      padding: '16px 0',
      borderBottom: last ? 'none' : `1px solid ${t.border}`,
    }}>
      <div style={{ color: t.textSecondary, width: 20 }}>{icon}</div>
      <div style={{ flex: 1 }}>
        <div style={{
          fontFamily: TYPE.sans, fontSize: 14, fontWeight: 500,
          color: t.textPrimary,
        }}>{label}</div>
        {sub && <div style={{
          fontFamily: TYPE.sans, fontSize: 11.5, color: t.textTertiary,
          marginTop: 2,
        }}>{sub}</div>}
      </div>
      {value && <div style={{
        fontFamily: TYPE.serif, fontSize: 15, fontStyle: 'italic',
        color: t.textPrimary, letterSpacing: -0.2,
      }}>{value}</div>}
      {toggle !== undefined && <Switch on={toggle} t={t} />}
    </div>
  );

  const Section = ({ num, title, desc, children }) => (
    <div style={{ marginBottom: 24 }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 4 }}>
        <span style={{
          fontFamily: TYPE.mono, fontSize: 10, color: t.textTertiary,
          letterSpacing: 1,
        }}>{num}</span>
        <span style={{
          fontFamily: TYPE.serif, fontSize: 24, lineHeight: 1.1,
          color: t.textPrimary, fontStyle: 'italic', letterSpacing: -0.5,
        }}>{title}</span>
      </div>
      {desc && <div style={{
        fontFamily: TYPE.sans, fontSize: 12, color: t.textSecondary,
        marginBottom: 10, maxWidth: 280, lineHeight: 1.5,
      }}>{desc}</div>}
      <div>{children}</div>
    </div>
  );

  return (
    <ScreenFrame t={t} dark={dark}>
      <StatusBarM t={t} />

      {/* Hero profile */}
      <div style={{ padding: '16px 24px 14px' }}>
        <div style={{
          fontFamily: TYPE.sans, fontSize: 11, fontWeight: 500,
          letterSpacing: 2.5, textTransform: 'uppercase',
          color: t.textTertiary, marginBottom: 10,
        }}>Config</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{
            width: 56, height: 56, borderRadius: RADIUS.pill,
            background: t.primarySoft, color: t.primary,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: TYPE.serif, fontSize: 26, fontStyle: 'italic',
          }}>MT</div>
          <div>
            <div style={{
              fontFamily: TYPE.serif, fontSize: 28, lineHeight: 1,
              color: t.textPrimary, letterSpacing: -0.5, fontStyle: 'italic',
            }}>Martín</div>
            <div style={{
              fontFamily: TYPE.sans, fontSize: 12, color: t.textSecondary,
              marginTop: 4,
            }}>Miembro desde ene · Plus</div>
          </div>
        </div>
      </div>

      <div style={{
        position: 'absolute', top: 158, left: 0, right: 0, bottom: 100,
        overflow: 'hidden', padding: '4px 24px 20px',
      }}>
        <Section num="01" title="Tus disparadores" desc="Cómo Time Out sabe qué hacer.">
          <EditorialRow icon={CfgIcon.nfcTag(t.textSecondary)} label="Tags NFC" sub="3 registrados · últ. hoy 9:04" value="→" />
          <EditorialRow icon={CfgIcon.handbrake(t.textSecondary)} label="Frenos de mano" sub="1 de 3 usados este mes" value="→" last />
        </Section>

        <Section num="02" title="Preferencias">
          <EditorialRow icon={CfgIcon.bell(t.textSecondary)} label="Notificaciones" sub="Inicio, fin, cambios de modo" toggle={true} />
          <EditorialRow icon={CfgIcon.moon(t.textSecondary)} label="Apariencia" value="Sistema" />
          <EditorialRow icon={CfgIcon.shield(t.textSecondary)} label="PIN de desbloqueo" toggle={true} last />
        </Section>

        <Section num="03" title="Más">
          <EditorialRow icon={CfgIcon.download(t.textSecondary)} label="Exportar datos" value="→" />
          <EditorialRow icon={CfgIcon.info(t.textSecondary)} label="Acerca de" sub="v2.4.1" value="→" last />
        </Section>
      </div>

      <TabBarM t={t} active="config" />
    </ScreenFrame>
  );
}

// ═══════════════════════════════════════════════════════════════════
// VARIANT 3 — Profile hero card + quick grid + tags inline
// ═══════════════════════════════════════════════════════════════════
function ConfigV3({ t, dark }) {
  return (
    <ScreenFrame t={t} dark={dark}>
      <StatusBarM t={t} />

      <div style={{ padding: '14px 24px 8px' }}>
        <div style={{
          fontFamily: TYPE.sans, fontSize: 11, fontWeight: 500,
          letterSpacing: 2.5, textTransform: 'uppercase',
          color: t.textTertiary,
        }}>Config</div>
      </div>

      <div style={{
        position: 'absolute', top: 90, left: 0, right: 0, bottom: 100,
        overflow: 'hidden', padding: '4px 20px 20px',
      }}>
        {/* Profile hero card */}
        <div style={{
          padding: '22px 20px 20px', borderRadius: RADIUS.xl,
          background: t.tintFocus, border: `1px solid ${t.border}`,
          position: 'relative', overflow: 'hidden', marginBottom: 14,
        }}>
          <div style={{
            position: 'absolute', top: -60, right: -40,
            width: 180, height: 180, borderRadius: '50%',
            background: `radial-gradient(circle, ${t.primary}18, transparent 70%)`,
          }} />
          <div style={{
            display: 'flex', alignItems: 'center', gap: 14, position: 'relative',
            marginBottom: 18,
          }}>
            <div style={{
              width: 56, height: 56, borderRadius: RADIUS.pill,
              background: t.surface, border: `1px solid ${t.border}`,
              color: t.primary,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: TYPE.serif, fontSize: 24, fontStyle: 'italic',
            }}>MT</div>
            <div style={{ flex: 1 }}>
              <div style={{
                fontFamily: TYPE.serif, fontSize: 24, lineHeight: 1,
                color: t.textPrimary, letterSpacing: -0.5, fontStyle: 'italic',
              }}>Martín Torres</div>
              <div style={{
                fontFamily: TYPE.sans, fontSize: 11.5, color: t.textSecondary,
                marginTop: 4, display: 'flex', alignItems: 'center', gap: 6,
              }}>
                <span style={{
                  padding: '2px 7px', borderRadius: 999,
                  background: t.primary, color: t.bg,
                  fontSize: 9, fontWeight: 700, letterSpacing: 1,
                  textTransform: 'uppercase',
                }}>Plus</span>
                <span>martin@torres.cl</span>
              </div>
            </div>
          </div>

          {/* Handbrake inline visual */}
          <div style={{
            padding: '12px 14px', borderRadius: RADIUS.md,
            background: t.surface, border: `1px solid ${t.border}`,
            display: 'flex', alignItems: 'center', gap: 12, position: 'relative',
          }}>
            <div style={{
              width: 34, height: 34, borderRadius: RADIUS.sm,
              background: t.primarySoft,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>{CfgIcon.handbrake(t.primary)}</div>
            <div style={{ flex: 1 }}>
              <div style={{
                fontFamily: TYPE.sans, fontSize: 12.5, fontWeight: 500,
                color: t.textPrimary,
              }}>Frenos de mano</div>
              <div style={{
                fontFamily: TYPE.sans, fontSize: 11, color: t.textSecondary,
                marginTop: 1,
              }}>2 disponibles este mes</div>
            </div>
            <div style={{ display: 'flex', gap: 4 }}>
              {[0, 1, 2].map(i => (
                <div key={i} style={{
                  width: 8, height: 8, borderRadius: 999,
                  background: i < 2 ? t.primary : t.surfaceAlt,
                  border: i < 2 ? 'none' : `1px solid ${t.border}`,
                }} />
              ))}
            </div>
          </div>
        </div>

        {/* Quick settings grid (2x2) */}
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8,
          marginBottom: 14,
        }}>
          {[
            { icon: CfgIcon.bell, label: 'Notificaciones', sub: 'Activas' },
            { icon: CfgIcon.moon, label: 'Apariencia', sub: 'Sistema' },
            { icon: CfgIcon.shield, label: 'PIN', sub: 'Activado' },
            { icon: CfgIcon.download, label: 'Exportar', sub: 'CSV / JSON' },
          ].map((q, i) => (
            <div key={i} style={{
              padding: '12px 12px 11px',
              background: t.bgElevated, border: `1px solid ${t.border}`,
              borderRadius: RADIUS.lg,
            }}>
              <div style={{
                width: 28, height: 28, borderRadius: RADIUS.sm,
                background: t.surfaceAlt,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: 8,
              }}>{q.icon(t.textPrimary)}</div>
              <div style={{
                fontFamily: TYPE.sans, fontSize: 12.5, fontWeight: 500,
                color: t.textPrimary,
              }}>{q.label}</div>
              <div style={{
                fontFamily: TYPE.sans, fontSize: 10.5, color: t.textTertiary,
                marginTop: 1,
              }}>{q.sub}</div>
            </div>
          ))}
        </div>

        {/* NFC tags inline */}
        <div style={{
          padding: '14px 14px 12px', borderRadius: RADIUS.lg,
          background: t.bgElevated, border: `1px solid ${t.border}`,
        }}>
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            marginBottom: 10,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              {CfgIcon.nfcTag(t.textPrimary)}
              <span style={{
                fontFamily: TYPE.sans, fontSize: 13, fontWeight: 600,
                color: t.textPrimary,
              }}>Tags NFC</span>
              <span style={{
                fontFamily: TYPE.mono, fontSize: 10, color: t.textTertiary,
                letterSpacing: 1,
              }}>03</span>
            </div>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 4,
              padding: '4px 8px', borderRadius: 999,
              background: t.surface, border: `1px solid ${t.border}`,
              fontFamily: TYPE.sans, fontSize: 11, fontWeight: 500,
              color: t.textPrimary,
            }}>
              {CfgIcon.plus(t.textPrimary)} Nuevo
            </div>
          </div>
          {TAGS.map((tag, i) => (
            <div key={tag.name} style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '8px 0',
              borderTop: `1px solid ${t.border}`,
            }}>
              <div style={{
                width: 28, height: 28, borderRadius: RADIUS.sm,
                background: t.surfaceAlt,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 14,
              }}>{tag.emoji}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{
                  fontFamily: TYPE.sans, fontSize: 12.5, fontWeight: 500,
                  color: t.textPrimary,
                }}>{tag.name} <span style={{ color: t.textTertiary, fontWeight: 400 }}>· {tag.mode}</span></div>
                <div style={{
                  fontFamily: TYPE.mono, fontSize: 10, color: t.textTertiary,
                  marginTop: 1, letterSpacing: 0.3,
                }}>{tag.lastUsed}</div>
              </div>
              {CfgIcon.chevron(t.textTertiary)}
            </div>
          ))}
        </div>

        {/* Bottom meta row */}
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          padding: '14px 4px 0',
          fontFamily: TYPE.sans, fontSize: 11, color: t.textTertiary,
        }}>
          <span>Time Out v2.4.1</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            {CfgIcon.logout(t.textTertiary)} Cerrar sesión
          </span>
        </div>
      </div>

      <TabBarM t={t} active="config" />
    </ScreenFrame>
  );
}

Object.assign(window, { ConfigV1, ConfigV2, ConfigV3 });
