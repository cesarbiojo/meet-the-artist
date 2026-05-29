import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { collections } from '../data/artworks';
import { Icons } from '../icons';
import { color, font, t, btn, btnLine } from '../theme';

// ── Create Collection sub-modal ────────────────────────────────────────────

function CreateCollectionModal({ onClose }: { onClose: (name?: string) => void }) {
  const [name, setName] = useState('');
  const [statement, setStatement] = useState('');

  return (
    <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'flex-end', zIndex: 60 }} onClick={() => onClose()}>
      <div style={{ background: color.bgElev, width: '100%', padding: '24px 20px 32px' }} onClick={(e) => e.stopPropagation()}>
        <div style={{ width: 32, height: 2, background: color.rule, margin: '0 auto 20px' }} />
        <div style={{ fontFamily: font.serif, fontStyle: 'italic', fontSize: 22, color: color.ink, marginBottom: 18 }}>New Collection</div>

        <div style={{ marginBottom: 12 }}>
          <div style={{ ...t.eyebrow, fontSize: 9, marginBottom: 5 }}>Collection name</div>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Golden Hours"
            style={{ width: '100%', border: `1px solid ${color.rule}`, background: color.bg, padding: '11px 14px', fontFamily: font.sans, fontSize: 13, color: color.ink, outline: 'none', boxSizing: 'border-box' }} />
        </div>

        <div style={{ marginBottom: 18 }}>
          <div style={{ ...t.eyebrow, fontSize: 9, marginBottom: 5 }}>Statement</div>
          <textarea value={statement} onChange={(e) => setStatement(e.target.value)} rows={3}
            placeholder="Write a short statement about this collection…"
            style={{ width: '100%', border: `1px solid ${color.rule}`, background: color.bg, padding: '11px 14px', fontFamily: font.sans, fontSize: 13, color: color.ink, outline: 'none', resize: 'none', boxSizing: 'border-box' }} />
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={() => onClose()} style={{ ...btnLine, flex: 1 }}>Cancel</button>
          <button onClick={() => onClose(name || 'New Collection')} style={{ ...btn, flex: 2 }}>Create collection</button>
        </div>
      </div>
    </div>
  );
}

// ── Main form ──────────────────────────────────────────────────────────────

type FormState = {
  title: string;
  year: string;
  medium: string;
  dimensions: string;
  price: string;
  available: boolean;
  collectionId: string;
  statement: string;
};

export function AddArtworkModal() {
  const navigate = useNavigate();
  const [form, setForm] = useState<FormState>({
    title: '', year: String(new Date().getFullYear()),
    medium: 'Oil on canvas', dimensions: '', price: '',
    available: true, collectionId: '', statement: '',
  });
  const [showCreateCol, setShowCreateCol] = useState(false);
  const [extraCols, setExtraCols] = useState<string[]>([]);

  const set = (key: keyof FormState, val: string | boolean) =>
    setForm((f) => ({ ...f, [key]: val }));

  const allCols = [...collections.map((c) => c.name), ...extraCols];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100%', background: color.bg, position: 'relative' }}>

      {/* Header */}
      <div style={{ background: color.bgDark, color: '#F0EBE0', position: 'sticky', top: 0, zIndex: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px 14px' }}>
          <span onClick={() => navigate(-1)} style={{ color: '#F0EBE0', cursor: 'pointer' }}>{Icons.back}</span>
          <span style={{ ...t.display, fontSize: 13, letterSpacing: '0.16em', color: '#F0EBE0' }}>Add Artwork</span>
          <span style={{ width: 18 }} />
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '20px 20px 32px', display: 'flex', flexDirection: 'column', gap: 16 }}>

        {/* Image upload */}
        <div>
          <div style={{ ...t.eyebrow, fontSize: 9, marginBottom: 8 }}>Photos</div>
          <div style={{ display: 'flex', gap: 8 }}>
            {/* Upload tile */}
            <div style={{ width: 90, height: 90, border: `1px dashed ${color.rule}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4, cursor: 'pointer', color: color.ink4 }}>
              <span style={{ display: 'inline-flex' }}>{Icons.plus}</span>
              <span style={{ fontFamily: font.sans, fontSize: 9, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Upload</span>
            </div>
            {/* Second slot */}
            <div style={{ width: 90, height: 90, border: `1px dashed ${color.rule}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: color.ink4, cursor: 'pointer' }}>
              <span style={{ display: 'inline-flex' }}>{Icons.plus}</span>
            </div>
          </div>
        </div>

        <div style={{ height: 1, background: color.rule }} />

        {/* Title */}
        <Field label="Title">
          <input value={form.title} onChange={(e) => set('title', e.target.value)} placeholder="e.g. Susanna 2.0, XIII"
            style={inputStyle} />
        </Field>

        {/* Year + Medium */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 12 }}>
          <Field label="Year">
            <input value={form.year} onChange={(e) => set('year', e.target.value)} placeholder="2024"
              style={inputStyle} />
          </Field>
          <Field label="Medium">
            <input value={form.medium} onChange={(e) => set('medium', e.target.value)}
              style={inputStyle} />
          </Field>
        </div>

        {/* Dimensions */}
        <Field label="Dimensions">
          <input value={form.dimensions} onChange={(e) => set('dimensions', e.target.value)} placeholder="100 × 100 cm"
            style={inputStyle} />
        </Field>

        {/* Price */}
        <Field label="Price (€)">
          <input value={form.price} onChange={(e) => set('price', e.target.value)} placeholder="2,200"
            type="number"
            style={inputStyle} />
        </Field>

        {/* Availability toggle */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ ...t.eyebrow, fontSize: 9 }}>Available for sale</span>
          <div
            onClick={() => set('available', !form.available)}
            style={{
              width: 40, height: 22, borderRadius: 999, background: form.available ? color.ink : color.rule,
              position: 'relative', cursor: 'pointer', transition: 'background 0.15s',
            }}>
            <div style={{
              position: 'absolute', top: 3, left: form.available ? 21 : 3, width: 16, height: 16,
              borderRadius: '50%', background: '#fff', transition: 'left 0.15s',
            }} />
          </div>
        </div>

        <div style={{ height: 1, background: color.rule }} />

        {/* Collection */}
        <Field label="Collection">
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {allCols.map((name) => (
              <button key={name} onClick={() => set('collectionId', name)}
                style={{ background: form.collectionId === name ? color.ink : 'transparent', color: form.collectionId === name ? '#F7F5F1' : color.ink2, border: `1px solid ${form.collectionId === name ? color.ink : color.rule}`, padding: '6px 12px', fontFamily: font.sans, fontSize: 11, cursor: 'pointer', letterSpacing: '0.04em' }}>
                {name}
              </button>
            ))}
            <button onClick={() => setShowCreateCol(true)}
              style={{ background: 'transparent', color: color.ink3, border: `1px dashed ${color.rule}`, padding: '6px 12px', fontFamily: font.sans, fontSize: 11, cursor: 'pointer', letterSpacing: '0.04em' }}>
              + New
            </button>
          </div>
        </Field>

        {/* Statement */}
        <Field label="Artist statement (optional)">
          <textarea value={form.statement} onChange={(e) => set('statement', e.target.value)} rows={3}
            placeholder="Context or note about this specific work…"
            style={{ ...inputStyle, resize: 'none' }} />
        </Field>

        <div style={{ height: 1, background: color.rule }} />

        {/* CTAs */}
        <button style={{ ...btn }}>Save artwork</button>
        <button onClick={() => navigate(-1)} style={{ ...btnLine }}>Cancel</button>
      </div>

      {showCreateCol && (
        <CreateCollectionModal onClose={(name) => {
          if (name) setExtraCols((c) => [...c, name]);
          setShowCreateCol(false);
        }} />
      )}
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div style={{ ...t.eyebrow, fontSize: 9, marginBottom: 6 }}>{label}</div>
      {children}
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  width: '100%', border: `1px solid ${color.rule}`, background: color.bgElev,
  padding: '11px 14px', fontFamily: font.sans, fontSize: 13, color: color.ink,
  outline: 'none', boxSizing: 'border-box',
};
