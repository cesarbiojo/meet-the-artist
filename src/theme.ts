import type React from 'react';

// ── Design tokens — from Claude Design handoff ─────────────────────────────

export const font = {
  serif:   '"Cormorant Garamond", "Times New Roman", serif',
  sans:    '"Helvetica Neue", Helvetica, Arial, sans-serif',
}

export const color = {
  bg:       '#FBF9F4',   // warm off-white
  bgElev:   '#FFFFFF',
  bgDark:   '#0E0D0B',   // near-black masthead
  bgSoft:   '#F2EFE8',
  ink:      '#0A0A0A',
  ink2:     '#2B2A27',
  ink3:     '#6B6967',
  ink4:     '#9C9A96',
  ink5:     '#C8C5BE',
  rule:     '#E3E0D9',
  rule2:    '#EFEDE7',
  ruleDark: '#2A2825',
  warn:     '#8C6A2A',   // gallery/offer ochre
  // legacy aliases used in management screens
  white:    '#FFFFFF',
  black:    '#0A0A0A',
  offWhite: '#F2EFE8',
  border:   '#E3E0D9',
  muted:    '#9C9A96',
  secondary:'#6B6967',
}

// Typography helpers
export const t = {
  eyebrow: {
    fontFamily: font.sans,
    fontSize: 10,
    letterSpacing: '0.18em',
    textTransform: 'uppercase' as const,
    fontWeight: 500,
    color: color.ink2,
  } satisfies React.CSSProperties,

  eyebrowDim: {
    fontFamily: font.sans,
    fontSize: 10,
    letterSpacing: '0.18em',
    textTransform: 'uppercase' as const,
    fontWeight: 500,
    color: color.ink3,
  } satisfies React.CSSProperties,

  display: {
    fontFamily: font.sans,
    fontWeight: 700,
    textTransform: 'uppercase' as const,
    letterSpacing: '0.08em',
  } satisfies React.CSSProperties,

  // Artwork title — italic serif only
  artworkTitle: {
    fontFamily: font.serif,
    fontStyle: 'italic' as const,
    fontWeight: 400,
    letterSpacing: '-0.005em',
  } satisfies React.CSSProperties,

  // Statements / quotes — non-italic serif
  editorial: {
    fontFamily: font.serif,
    fontStyle: 'normal' as const,
    fontWeight: 400,
  } satisfies React.CSSProperties,

  caption: {
    fontFamily: font.sans,
    fontSize: 11,
    letterSpacing: '0.02em',
    color: color.ink3,
  } satisfies React.CSSProperties,

  amount: {
    fontFamily: font.sans,
    fontWeight: 600,
    letterSpacing: '-0.015em',
    fontVariantNumeric: 'tabular-nums' as const,
  } satisfies React.CSSProperties,

  name: {
    fontFamily: font.sans,
    fontWeight: 600,
    letterSpacing: '-0.005em',
  } satisfies React.CSSProperties,
}

// Buttons — black only for primary purchase CTAs
export const btn: React.CSSProperties = {
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
  padding: '14px 18px',
  background: color.ink, color: '#F7F5F1',
  border: 'none', borderRadius: 0,
  fontFamily: font.sans, fontSize: 12,
  letterSpacing: '0.16em', textTransform: 'uppercase', fontWeight: 500,
  cursor: 'pointer', width: '100%',
}

export const btnGhost: React.CSSProperties = {
  ...btn,
  background: 'transparent', color: color.ink,
  border: `1px solid ${color.ink}`,
}

export const btnLine: React.CSSProperties = {
  ...btn,
  background: 'transparent', color: color.ink,
  border: `1px solid ${color.rule}`,
}

// Legacy aliases so management screens don't break
export const btnPrimary  = btn;
export const btnSecondary = btnGhost;
export const artworkTitle = t.artworkTitle;
export const sectionLabel = t.eyebrow;
export const price: React.CSSProperties = { ...t.amount, fontSize: 13, color: color.ink };
export const header: React.CSSProperties = {
  background: color.bgDark, padding: '12px 16px',
  display: 'flex', alignItems: 'center',
  position: 'sticky', top: 0, zIndex: 20,
}
