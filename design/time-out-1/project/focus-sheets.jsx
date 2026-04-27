// TIME OUT — Focus session sheets (Start + Pause)
// Depends on TOKENS, SPACE, RADIUS, TYPE, Icon, HomeScreen

// Generic bottom sheet wrapper over a home snapshot
function SheetOverlay({ t, dark, children, sheetHeight = 300 }) {
  return (
    <>
      {/* dim */}
      <div style={{
        position: 'absolute', inset: 0,
        background: dark ? 'rgba(0,0,0,0.55)' : 'rgba(20,15,10,0.35)',
        zIndex: 60,
      }} />
      {/* sheet */}
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 0,
        height: sheetHeight,
        background: t.bg,
        borderTopLeftRadius: 28, borderTopRightRadius: 28,
        boxShadow: '0 -20px 60px rgba(0,0,0,0.25)',
        zIndex: 70, overflow: 'hidden',
        padding: '10px 22px 26px',
        border: `1px solid ${t.border}`,
        borderBottom: 'none',
      }}>
        <div style={{
          width: 40, height: 4, borderRadius: 999,
          background: t.borderStrong,
          margin: '0 auto 16px',
        }} />
        {children}
      </div>
    </>
  );
}

// ═══════════════════════════════════════════════════════════════════
// START FOCUS — aparece al tocar "Activar concentración" (estado A)
// ═══════════════════════════════════════════════════════════════════
function StartFocusSheet({ t, selectedMode = 'Trabajo', breaks = 2, allowsBreaks = true }) {
  const Row = ({ icon, label, value, disabled }) => (
    <div style={{
      padding: '14px 16px', borderRadius: RADIUS.lg,
      background: t.bgElevated, border: `1px solid ${t.border}`,
      display: 'flex', alignItems: 'center', gap: 12,
      marginBottom: 8, opacity: disabled ? 0.45 : 1,
    }}>
      <div style={{
        width: 32, height: 32, borderRadius: RADIUS.sm,
        background: t.surfaceAlt,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>{icon}</div>
      <div style={{
        flex: 1, fontFamily: TYPE.sans, fontSize: 14, fontWeight: 500,
        color: t.textPrimary,
      }}>{label}</div>
      <div style={{
        fontFamily: TYPE.sans, fontSize: 13, color: t.textSecondary, fontWeight: 500,
      }}>{value}</div>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
        <path d="M9 6l6 6-6 6" stroke={t.textTertiary} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>
  );

  return (
    <SheetOverlay t={t} dark={false} sheetHeight={360}>
      <div style={{ textAlign: 'center', marginBottom: 16 }}>
        <div style={{
          fontFamily: TYPE.serif, fontSize: 22, fontStyle: 'italic',
          color: t.textPrimary, letterSpacing: -0.4, marginBottom: 4,
        }}>Empezar concentración</div>
        <div style={{
          fontFamily: TYPE.sans, fontSize: 12.5, color: t.textSecondary,
        }}>Bloquea las apps del modo seleccionado</div>
      </div>

      <Row
        icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><rect x="6" y="3" width="12" height="18" rx="2" stroke={t.textPrimary} strokeWidth="1.5"/><circle cx="12" cy="17" r="1" fill={t.textPrimary}/></svg>}
        label="Modo"
        value={selectedMode}
      />
      <Row
        icon={Icon.clock(t.textPrimary)}
        label="Breaks permitidos"
        value={allowsBreaks ? breaks : '—'}
        disabled={!allowsBreaks}
      />

      <div style={{
        marginTop: 14, padding: '15px 18px', borderRadius: RADIUS.pill,
        background: t.textPrimary, color: t.bg,
        textAlign: 'center',
        fontFamily: TYPE.sans, fontSize: 14.5, fontWeight: 600,
        boxShadow: `0 10px 28px ${t.primary}40`,
      }}>Activar concentración</div>
      <div style={{
        textAlign: 'center', marginTop: 10,
        fontFamily: TYPE.sans, fontSize: 11.5, color: t.textTertiary,
      }}>Acercá el teléfono al tag NFC para confirmar</div>
    </SheetOverlay>
  );
}

// ═══════════════════════════════════════════════════════════════════
// PAUSE FOCUS — aparece al tocar "Pausa" durante una sesión
// Dos sub-estados: default (2 opciones), holding (hold-to-break)
// ═══════════════════════════════════════════════════════════════════
function PauseFocusSheet({ t, breaksLeft = 2, breakMins = 5, holding = false, holdProgress = 0.55 }) {
  return (
    <SheetOverlay t={t} dark={true} sheetHeight={holding ? 340 : 320}>
      <div style={{ textAlign: 'center', marginBottom: 18 }}>
        <div style={{
          fontFamily: TYPE.serif, fontSize: 22, fontStyle: 'italic',
          color: t.textPrimary, letterSpacing: -0.4, marginBottom: 4,
        }}>Pausar concentración</div>
        <div style={{
          fontFamily: TYPE.sans, fontSize: 12.5, color: t.textSecondary,
        }}>
          {breaksLeft > 0
            ? `${breaksLeft} break${breaksLeft === 1 ? '' : 's'} disponibles en esta sesión`
            : 'No te quedan breaks para esta sesión'}
        </div>
      </div>

      {/* Primary: Break (hold-to-break) */}
      <div style={{
        position: 'relative', marginBottom: 10,
        borderRadius: RADIUS.pill, overflow: 'hidden',
        border: holding ? `1.5px solid ${t.primary}` : 'none',
        background: holding ? t.bgElevated : t.surfaceAlt,
      }}>
        {holding && (
          <div style={{
            position: 'absolute', inset: 0,
            background: t.primary,
            width: `${holdProgress * 100}%`,
            transition: 'width 0.1s linear',
          }} />
        )}
        <div style={{
          position: 'relative',
          padding: '16px 18px', textAlign: 'center',
          fontFamily: TYPE.sans, fontSize: 14.5, fontWeight: 600,
          color: holding ? t.bg : (breaksLeft > 0 ? t.textPrimary : t.textTertiary),
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        }}>
          {holding ? (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="9" stroke={t.bg} strokeWidth="1.8" opacity="0.35"/>
                <path d="M12 3a9 9 0 019 9" stroke={t.bg} strokeWidth="1.8" strokeLinecap="round"/>
              </svg>
              <span>Mantené {Math.ceil(5 - holdProgress * 5)}s…</span>
            </>
          ) : (
            <>
              <span>Break · {breakMins}m</span>
              <span style={{
                fontFamily: TYPE.mono, fontSize: 10, fontWeight: 500,
                color: t.textTertiary, letterSpacing: 0.5,
              }}>· MANTENÉ 5s</span>
            </>
          )}
        </div>
      </div>

      {/* Secondary: End focus */}
      <div style={{
        padding: '15px 18px', borderRadius: RADIUS.pill,
        background: t.textPrimary, color: t.bg,
        textAlign: 'center',
        fontFamily: TYPE.sans, fontSize: 14, fontWeight: 600,
        boxShadow: '0 6px 16px rgba(0,0,0,0.15)',
      }}>Finalizar concentración</div>

      <div style={{
        textAlign: 'center', marginTop: 14,
        fontFamily: TYPE.sans, fontSize: 11, color: t.textTertiary,
      }}>
        {holding
          ? 'Soltá para cancelar'
          : 'Finalizar requiere escanear el tag NFC'}
      </div>
    </SheetOverlay>
  );
}

// ═══════════════════════════════════════════════════════════════════
// END FOCUS — sub-estado de "Finalizar" donde pide escanear el tag
// ═══════════════════════════════════════════════════════════════════
function EndFocusScanSheet({ t }) {
  return (
    <SheetOverlay t={t} dark={true} sheetHeight={360}>
      <div style={{ textAlign: 'center', marginBottom: 20 }}>
        <div style={{
          fontFamily: TYPE.serif, fontSize: 22, fontStyle: 'italic',
          color: t.textPrimary, letterSpacing: -0.4, marginBottom: 4,
        }}>Finalizar concentración</div>
        <div style={{
          fontFamily: TYPE.sans, fontSize: 12.5, color: t.textSecondary,
        }}>Acercá el teléfono al tag NFC</div>
      </div>

      {/* NFC pulse */}
      <div style={{
        position: 'relative', width: 120, height: 120, margin: '0 auto 20px',
      }}>
        {[0, 1, 2].map(i => (
          <div key={i} style={{
            position: 'absolute', inset: `${i * 14}px`,
            borderRadius: '50%',
            border: `1.5px solid ${t.primary}`,
            opacity: 1 - i * 0.3,
          }} />
        ))}
        <div style={{
          position: 'absolute', inset: 42,
          borderRadius: '50%',
          background: t.primary,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          {Icon.nfc(t.bg)}
        </div>
      </div>

      <div style={{
        textAlign: 'center',
        fontFamily: TYPE.sans, fontSize: 13, color: t.textSecondary,
        marginBottom: 14,
      }}>Escaneando…</div>

      <div style={{
        padding: '13px 18px', borderRadius: RADIUS.pill,
        background: t.surfaceAlt,
        textAlign: 'center',
        fontFamily: TYPE.sans, fontSize: 13.5, fontWeight: 600,
        color: t.textPrimary,
      }}>Cancelar</div>
    </SheetOverlay>
  );
}

Object.assign(window, { StartFocusSheet, PauseFocusSheet, EndFocusScanSheet, SheetOverlay });
