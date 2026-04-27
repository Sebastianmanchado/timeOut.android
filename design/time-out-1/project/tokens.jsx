// TIME OUT — Design System Tokens
// Warm neutral palette, serif display + humanist sans, generous spacing.

const TOKENS = {
  light: {
    // warm neutrals (not tech greys)
    bg:         '#F6F3EE',   // paper, warm off-white
    bgElevated: '#FBF9F5',   // cards on paper
    surface:    '#FFFFFF',
    surfaceAlt: '#EFEBE3',   // recessed
    border:     'rgba(60, 48, 32, 0.08)',
    borderStrong:'rgba(60, 48, 32, 0.14)',
    textPrimary:   '#1B1815',
    textSecondary: '#6B6157',
    textTertiary:  '#A39A8E',
    // brand accents — muted terracotta + sage
    primary:    '#C24E2D',   // terracotta — the "shield" / action
    primarySoft:'#F3E3DC',
    accent:     '#5B6E52',   // sage — calm / focus
    accentSoft: '#E2E7DC',
    // semantic
    shieldRed:  '#B54327',
    success:    '#6A8063',
    warning:    '#C99248',
    danger:     '#A83F2B',
    // state tints (for banner backgrounds)
    tintInactive: '#EFEBE3',
    tintFocus:    '#ECE7DD',
    tintLimit:    '#F1EADE',
    tintSchedule: '#E8E6DC',
  },
  dark: {
    bg:         '#16130F',
    bgElevated: '#1E1A15',
    surface:    '#221D17',
    surfaceAlt: '#2B2520',
    border:     'rgba(245, 235, 220, 0.08)',
    borderStrong:'rgba(245, 235, 220, 0.14)',
    textPrimary:   '#F3ECE0',
    textSecondary: '#A39A8E',
    textTertiary:  '#6B6157',
    primary:    '#E27149',
    primarySoft:'#3A231B',
    accent:     '#8FA185',
    accentSoft: '#29302A',
    shieldRed:  '#E27149',
    success:    '#8FA185',
    warning:    '#D9A968',
    danger:     '#E27149',
    tintInactive: '#1E1A15',
    tintFocus:    '#1F1B16',
    tintLimit:    '#211C16',
    tintSchedule: '#1C1915',
  },
};

const SPACE = { xs: 4, sm: 8, md: 12, base: 16, lg: 24, xl: 32, xxl: 48, xxxl: 64 };
const RADIUS = { sm: 8, md: 16, lg: 24, xl: 28, pill: 999 };
const TYPE = {
  // serif for display numbers + editorial titles
  serif: `'Instrument Serif', 'Times New Roman', Georgia, serif`,
  // humanist sans for body + UI
  sans:  `'Geist', -apple-system, 'SF Pro Text', system-ui, sans-serif`,
  mono:  `'JetBrains Mono', 'SF Mono', ui-monospace, monospace`,
};

Object.assign(window, { TOKENS, SPACE, RADIUS, TYPE });
