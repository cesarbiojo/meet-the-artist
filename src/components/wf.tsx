import React from 'react';

// ── Shared wireframe visual constants ──────────────────────────────────────

export const WF = {
  mono: 'monospace' as const,
  box: { border: '1.5px solid #333', background: 'white', fontFamily: 'monospace' as const },
  boxBlue: { border: '2px solid #0066FF', background: 'white', fontFamily: 'monospace' as const },
  boxDashed: { border: '1.5px dashed #bbb', background: 'white', fontFamily: 'monospace' as const },
  annotation: { fontFamily: 'monospace' as const, fontSize: 10, color: '#aaa', fontStyle: 'italic' as const, textAlign: 'center' as const, padding: '4px 8px' },
  label: { fontFamily: 'monospace' as const, fontSize: 11, color: '#333' },
  caption: { fontFamily: 'monospace' as const, fontSize: 10, color: '#888' },
  btnPrimary: { background: '#0066FF', color: 'white', border: '2px solid #0044CC', fontFamily: 'monospace' as const, cursor: 'pointer' as const, borderRadius: 4, fontWeight: 'bold' as const, fontSize: 12 },
  btnSecondary: { background: 'white', color: '#333', border: '1.5px solid #333', fontFamily: 'monospace' as const, cursor: 'pointer' as const, borderRadius: 4, fontSize: 12 },
  btnGhost: { background: 'transparent', color: '#0066FF', border: '1.5px solid #0066FF', fontFamily: 'monospace' as const, cursor: 'pointer' as const, borderRadius: 4, fontSize: 12 },
};

// ── WFImg: image placeholder div ──────────────────────────────────────────

interface WFImgProps {
  width?: number | string;
  height?: number | string;
  style?: React.CSSProperties;
  label?: string;
  radius?: number;
}

export function WFImg({ width = '100%', height = 120, style, label, radius = 2 }: WFImgProps) {
  return (
    <div style={{
      width, height, background: '#e0e0e0', border: '1px solid #aaa',
      position: 'relative', overflow: 'hidden', flexShrink: 0, borderRadius: radius, ...style,
    }}>
      <svg width="100%" height="100%" style={{ position: 'absolute', top: 0, left: 0 }}>
        <line x1="0" y1="0" x2="100%" y2="100%" stroke="#c0c0c0" strokeWidth={1} />
        <line x1="100%" y1="0" x2="0" y2="100%" stroke="#c0c0c0" strokeWidth={1} />
      </svg>
      {label && (
        <span style={{ position: 'absolute', bottom: 4, left: 0, right: 0, textAlign: 'center', fontSize: 9, color: '#888', fontFamily: 'monospace', fontStyle: 'italic', zIndex: 1 }}>
          {label}
        </span>
      )}
    </div>
  );
}

// ── WFBtn ──────────────────────────────────────────────────────────────────

interface WFBtnProps {
  label: string;
  primary?: boolean;
  ghost?: boolean;
  onClick?: (e: React.MouseEvent) => void;
  style?: React.CSSProperties;
  small?: boolean;
}

export function WFBtn({ label, primary, ghost, onClick, style, small }: WFBtnProps) {
  const base = primary ? WF.btnPrimary : ghost ? WF.btnGhost : WF.btnSecondary;
  return (
    <button onClick={onClick} style={{ ...base, padding: small ? '4px 10px' : '9px 16px', ...style }}>
      {label}
    </button>
  );
}

// ── WFInput ────────────────────────────────────────────────────────────────

interface WFInputProps {
  placeholder?: string;
  style?: React.CSSProperties;
  label?: string;
}

export function WFInput({ placeholder = 'Input field...', style, label }: WFInputProps) {
  return (
    <div>
      {label && <div style={{ ...WF.label, fontSize: 10, fontWeight: 'bold', marginBottom: 3 }}>{label} *</div>}
      <div style={{ ...WF.boxBlue, padding: '9px 12px', fontSize: 12, color: '#aaa', borderRadius: 3, ...style }}>
        {placeholder}
      </div>
    </div>
  );
}

// ── WFSelect ───────────────────────────────────────────────────────────────

export function WFSelect({ placeholder = 'Select...', style }: { placeholder?: string; style?: React.CSSProperties }) {
  return (
    <div style={{ ...WF.box, padding: '9px 12px', fontSize: 12, color: '#666', borderRadius: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center', ...style }}>
      <span>{placeholder}</span>
      <span style={{ color: '#999' }}>▼</span>
    </div>
  );
}

// ── WFAnnotation ───────────────────────────────────────────────────────────

export function WFAnnotation({ text }: { text: string }) {
  return <div style={WF.annotation}>{text}</div>;
}

// ── WFToggle ───────────────────────────────────────────────────────────────

interface WFToggleProps {
  label: string;
  on?: boolean;
  onToggle?: () => void;
}

export function WFToggle({ label, on = true, onToggle }: WFToggleProps) {
  return (
    <div onClick={onToggle} style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', fontFamily: 'monospace', fontSize: 12, color: '#333' }}>
      <div style={{
        width: 44, height: 24, borderRadius: 12,
        background: on ? '#0066FF' : '#ccc',
        border: '1.5px solid ' + (on ? '#0044CC' : '#aaa'),
        position: 'relative', transition: 'background 0.2s',
      }}>
        <div style={{
          width: 18, height: 18, borderRadius: '50%', background: 'white',
          position: 'absolute', top: 2, left: on ? 22 : 2,
          border: '1px solid rgba(0,0,0,0.15)',
        }} />
      </div>
      <span>{label}</span>
    </div>
  );
}

// ── WFSectionHeader ────────────────────────────────────────────────────────

interface WFSectionHeaderProps {
  title: string;
  action?: string;
  onAction?: () => void;
}

export function WFSectionHeader({ title, action, onAction }: WFSectionHeaderProps) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px 6px', fontFamily: 'monospace' }}>
      <span style={{ fontSize: 13, fontWeight: 'bold', color: '#1a1a1a' }}>{title}</span>
      {action && (
        <span onClick={onAction} style={{ fontSize: 11, color: '#0066FF', cursor: 'pointer' }}>{action}</span>
      )}
    </div>
  );
}

// ── Stack of images (collection preview) ──────────────────────────────────

export function WFStack({ width = 150, height = 180 }: { width?: number; height?: number }) {
  return (
    <div style={{ position: 'relative', width, height, flexShrink: 0 }}>
      {[
        { top: 0, left: 20, rotate: '-5deg', z: 1 },
        { top: 8, left: 10, rotate: '-2deg', z: 2 },
        { top: 16, left: 0, rotate: '0deg', z: 3 },
      ].map((s, i) => (
        <div key={i} style={{
          position: 'absolute', top: s.top, left: s.left,
          width: width - 20, height: height - 20,
          background: '#e0e0e0', border: '1px solid #bbb',
          borderRadius: 2, transform: `rotate(${s.rotate})`,
          zIndex: s.z, overflow: 'hidden',
        }}>
          <svg width="100%" height="100%">
            <line x1="0" y1="0" x2="100%" y2="100%" stroke="#ccc" strokeWidth={1} />
            <line x1="100%" y1="0" x2="0" y2="100%" stroke="#ccc" strokeWidth={1} />
          </svg>
        </div>
      ))}
    </div>
  );
}

// ── WFVideoBlock ───────────────────────────────────────────────────────────

export function WFVideoBlock({ width = '100%', height = 200, label }: { width?: number | string; height?: number; label?: string }) {
  return (
    <div style={{ width, height, background: '#2a2a2a', position: 'relative', flexShrink: 0 }}>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
        <div style={{ width: 44, height: 44, borderRadius: '50%', border: '2px solid rgba(255,255,255,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ width: 0, height: 0, borderTop: '8px solid transparent', borderBottom: '8px solid transparent', borderLeft: '14px solid rgba(255,255,255,0.8)', marginLeft: 4 }} />
        </div>
        <span style={{ fontFamily: 'monospace', fontSize: 10, color: 'rgba(255,255,255,0.6)' }}>{label || '▶  Video placeholder'}</span>
      </div>
    </div>
  );
}

// ── Checkbox ───────────────────────────────────────────────────────────────

export function WFCheckbox({ checked, onChange }: { checked: boolean; onChange: () => void }) {
  return (
    <div
      onClick={(e) => { e.stopPropagation(); onChange(); }}
      style={{
        width: 18, height: 18, border: '1.5px solid ' + (checked ? '#0066FF' : '#999'),
        background: checked ? '#0066FF' : 'white', borderRadius: 3, cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
      }}
    >
      {checked && <span style={{ color: 'white', fontSize: 11, lineHeight: 1 }}>✓</span>}
    </div>
  );
}
