// TIME OUT — Design System reference card

function SystemCard({ dark = false }) {
  const t = dark ? TOKENS.dark : TOKENS.light;
  const swatches = [
    ['bg', t.bg], ['bgElevated', t.bgElevated], ['surface', t.surface],
    ['surfaceAlt', t.surfaceAlt], ['textPrimary', t.textPrimary],
    ['textSecondary', t.textSecondary], ['primary', t.primary],
    ['accent', t.accent], ['shieldRed', t.shieldRed], ['success', t.success],
  ];

  const Section = ({ title, children }) => (
    <div style={{ marginBottom: 28 }}>
      <div style={{
        fontFamily: TYPE.sans, fontSize: 10, fontWeight: 600,
        letterSpacing: 2, textTransform: 'uppercase',
        color: t.textTertiary, marginBottom: 14,
      }}>{title}</div>
      {children}
    </div>
  );

  return (
    <div style={{
      width: 720, padding: 40,
      background: t.bg, color: t.textPrimary,
      borderRadius: 24, fontFamily: TYPE.sans,
      boxShadow: dark
        ? '0 20px 60px rgba(0,0,0,0.5)'
        : '0 20px 60px rgba(60,40,20,0.1)',
    }}>
      <div style={{
        fontFamily: TYPE.sans, fontSize: 10, fontWeight: 500,
        letterSpacing: 3, textTransform: 'uppercase',
        color: t.textSecondary, marginBottom: 6,
      }}>Time · Out — Design System</div>
      <div style={{
        fontFamily: TYPE.serif, fontSize: 44, lineHeight: 1, letterSpacing: -1,
        marginBottom: 32, fontStyle: 'italic',
      }}>Quiet by design.</div>

      <Section title="Type scale">
        <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', rowGap: 10, alignItems: 'baseline' }}>
          {[
            ['Display', 'serif italic · 62–72', `2h 14m`, TYPE.serif, 52, 'italic'],
            ['Title 1', 'sans 600 · 28', 'Trabajo', TYPE.sans, 26, 'normal'],
            ['Title 2', 'sans 600 · 20', 'Modos activos', TYPE.sans, 20, 'normal'],
            ['Body', 'sans 400 · 14', 'Acercá un tag NFC', TYPE.sans, 14, 'normal'],
            ['Caption', 'sans 500 · 11 · tracking', 'ESPERANDO TAG', TYPE.sans, 11, 'normal'],
          ].map(([label, meta, sample, f, s, st]) => (
            <React.Fragment key={label}>
              <div>
                <div style={{ fontSize: 12, fontWeight: 600 }}>{label}</div>
                <div style={{ fontSize: 10.5, color: t.textSecondary }}>{meta}</div>
              </div>
              <div style={{
                fontFamily: f, fontSize: s, fontStyle: st,
                fontWeight: f === TYPE.serif ? 400 : (s <= 14 ? 400 : 600),
                letterSpacing: s > 40 ? -1 : (s < 12 ? 2 : -0.2),
                textTransform: s < 12 ? 'uppercase' : 'none',
                color: s < 12 ? t.textTertiary : t.textPrimary,
              }}>{sample}</div>
            </React.Fragment>
          ))}
        </div>
      </Section>

      <Section title="Palette">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10 }}>
          {swatches.map(([name, hex]) => (
            <div key={name}>
              <div style={{
                height: 48, borderRadius: 10, background: hex,
                border: `1px solid ${t.border}`, marginBottom: 6,
              }} />
              <div style={{ fontSize: 10.5, fontWeight: 600 }}>{name}</div>
              <div style={{ fontSize: 10, color: t.textSecondary, fontFamily: TYPE.mono }}>{hex}</div>
            </div>
          ))}
        </div>
      </Section>

      <div style={{ display: 'flex', gap: 40 }}>
        <Section title="Radius">
          <div style={{ display: 'flex', gap: 12, alignItems: 'flex-end' }}>
            {[['sm',8],['md',16],['lg',24],['xl',28]].map(([n,r]) => (
              <div key={n} style={{ textAlign: 'center' }}>
                <div style={{
                  width: 48, height: 48, background: t.surface,
                  border: `1px solid ${t.borderStrong}`,
                  borderRadius: r, marginBottom: 6,
                }} />
                <div style={{ fontSize: 10, color: t.textSecondary, fontFamily: TYPE.mono }}>{n} · {r}</div>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Spacing">
          <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end' }}>
            {[4,8,12,16,24,32,48].map(s => (
              <div key={s} style={{ textAlign: 'center' }}>
                <div style={{
                  width: s, height: 48, background: t.primary, opacity: 0.3,
                  borderRadius: 2, marginBottom: 6,
                }} />
                <div style={{ fontSize: 10, color: t.textSecondary, fontFamily: TYPE.mono }}>{s}</div>
              </div>
            ))}
          </div>
        </Section>
      </div>

      <Section title="Components">
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
          {/* primary */}
          <div style={{
            padding: '12px 18px', background: t.textPrimary, color: t.bg,
            borderRadius: 999, fontSize: 13, fontWeight: 600,
          }}>Primary</div>
          {/* secondary */}
          <div style={{
            padding: '12px 18px', background: t.surface,
            border: `1px solid ${t.borderStrong}`, color: t.textPrimary,
            borderRadius: 999, fontSize: 13, fontWeight: 600,
          }}>Secondary</div>
          {/* ghost */}
          <div style={{
            padding: '12px 18px', color: t.textPrimary,
            fontSize: 13, fontWeight: 600,
          }}>Ghost</div>
          {/* destructive */}
          <div style={{
            padding: '12px 18px', background: t.shieldRed, color: '#fff',
            borderRadius: 999, fontSize: 13, fontWeight: 600,
          }}>Destructive</div>
          {/* toggle on */}
          <div style={{
            width: 44, height: 26, borderRadius: 999,
            background: t.textPrimary, position: 'relative',
          }}>
            <div style={{
              position: 'absolute', top: 3, right: 3,
              width: 20, height: 20, borderRadius: 999, background: t.bg,
            }} />
          </div>
          {/* toggle off */}
          <div style={{
            width: 44, height: 26, borderRadius: 999,
            background: t.surfaceAlt, border: `1px solid ${t.border}`,
            position: 'relative',
          }}>
            <div style={{
              position: 'absolute', top: 2, left: 2,
              width: 20, height: 20, borderRadius: 999, background: t.surface,
              border: `1px solid ${t.border}`,
            }} />
          </div>
          {/* input */}
          <div style={{
            padding: '12px 14px', background: t.surface,
            border: `1px solid ${t.border}`, borderRadius: 14,
            fontSize: 13, color: t.textTertiary, minWidth: 160,
          }}>Nombre del modo</div>
          {/* card mini */}
          <div style={{
            padding: '12px 14px', background: t.bgElevated,
            border: `1px solid ${t.border}`, borderRadius: 16,
            fontSize: 12, color: t.textPrimary,
          }}>🎯  Card</div>
        </div>
      </Section>
    </div>
  );
}

Object.assign(window, { SystemCard });
