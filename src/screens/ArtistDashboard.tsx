import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { allArtworks, collections } from '../data/artworks';
import { Icons } from '../icons';
import * as T from '../theme';
import { color } from '../theme';

// ── Status helpers ─────────────────────────────────────────────────────────

type ArtStatus = 'available' | 'nfs' | 'reserved' | 'sold';

const statusStyle: Record<ArtStatus, { bg: string; text: string; label: string }> = {
  available: { bg: '#dcfce7', text: '#15803d', label: 'Available' },
  nfs:       { bg: '#f3f4f6', text: '#9ca3af', label: 'NFS' },
  reserved:  { bg: '#fef3c7', text: '#d97706', label: 'Reserved' },
  sold:      { bg: '#fee2e2', text: '#dc2626', label: 'Sold' },
};

// ── Inventory tab ──────────────────────────────────────────────────────────

function InventoryTab({ onNavigate }: { onNavigate: (path: string) => void }) {
  const [selected, setSelected] = useState<string[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [statusOverrides, setStatusOverrides] = useState<Record<string, ArtStatus>>({});

  const available = allArtworks.filter((a) => a.available).length;

  const toggle = (id: string) =>
    setSelected((s) => s.includes(id) ? s.filter((x) => x !== id) : [...s, id]);

  return (
    <div>
      {/* Toolbar */}
      <div style={{ padding: '10px 12px', display: 'flex', gap: 8, alignItems: 'center', background: T.color.white, borderBottom: `1px solid ${T.color.border}` }}>
        <button onClick={() => onNavigate('/add-artwork')}
          style={{ background: T.color.black, color: T.color.white, border: 'none', borderRadius: 4, padding: '6px 12px', fontFamily: T.font.sans, fontSize: 11, cursor: 'pointer', fontWeight: 500 }}>
          + Add artwork
        </button>
        <span style={{ fontFamily: T.font.sans, fontSize: 11, color: T.color.muted, marginLeft: 'auto' }}>
          {allArtworks.length} works · {available} available
        </span>
      </div>

      {/* Batch bar */}
      {selected.length > 0 && (
        <div style={{ background: T.color.black, padding: '8px 12px', display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontFamily: T.font.sans, fontSize: 11, color: T.color.white, flex: 1 }}>{selected.length} selected</span>
          {['Mark available', 'Mark sold', 'Remove'].map((label) => (
            <button key={label} style={{ background: 'rgba(255,255,255,0.15)', color: T.color.white, border: '1px solid rgba(255,255,255,0.25)', padding: '4px 10px', borderRadius: 4, fontFamily: T.font.sans, fontSize: 10, cursor: 'pointer' }}>
              {label}
            </button>
          ))}
          <button onClick={() => setSelected([])} style={{ background: 'none', border: 'none', color: T.color.white, fontSize: 16, cursor: 'pointer' }}>✕</button>
        </div>
      )}

      {/* Filter by collection */}
      <div style={{ background: T.color.white, padding: '8px 12px', display: 'flex', gap: 8, overflowX: 'auto', scrollbarWidth: 'none', borderBottom: `1px solid ${T.color.border}` }}>
        {['All', ...collections.map((c) => c.name)].map((name) => (
          <span key={name} style={{ fontFamily: T.font.sans, fontSize: 10, color: T.color.secondary, whiteSpace: 'nowrap', padding: '3px 10px', border: `1px solid ${T.color.border}`, borderRadius: 12, cursor: 'pointer', letterSpacing: '0.03em' }}>
            {name}
          </span>
        ))}
      </div>

      {/* Thumbnail grid */}
      <div style={{ padding: 8, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
        {allArtworks.map((art) => {
          const isSelected = selected.includes(art.id);
          const isEditing = editingId === art.id;
          const status: ArtStatus = statusOverrides[art.id] ?? (art.available ? 'available' : 'nfs');
          const sc = statusStyle[status];

          return (
            <div key={art.id} style={{ position: 'relative' }}>
              <div
                onClick={() => setEditingId(isEditing ? null : art.id)}
                style={{ background: T.color.white, border: isSelected ? `2px solid ${T.color.black}` : `1px solid ${T.color.border}`, overflow: 'hidden', cursor: 'pointer' }}
              >
                {/* Image */}
                <div style={{ position: 'relative', width: '100%', paddingBottom: '100%', background: T.color.offWhite }}>
                  <img src={art.image} alt={art.title}
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain' }} />
                  {/* Checkbox */}
                  <div onClick={(e) => { e.stopPropagation(); toggle(art.id); }}
                    style={{ position: 'absolute', top: 4, left: 4, width: 16, height: 16, background: isSelected ? T.color.black : 'rgba(255,255,255,0.85)', border: `1px solid ${T.color.border}`, borderRadius: 3, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                    {isSelected && <span style={{ color: T.color.white, fontSize: 10, lineHeight: 1 }}>✓</span>}
                  </div>
                  {/* Status badge */}
                  <div style={{ position: 'absolute', bottom: 4, left: 4, background: sc.bg, color: sc.text, fontFamily: T.font.sans, fontSize: 7, padding: '1px 5px', fontWeight: 600, letterSpacing: '0.06em' }}>
                    {sc.label.toUpperCase()}
                  </div>
                </div>
                {/* Info */}
                <div style={{ padding: '5px 6px 6px' }}>
                  <div style={{ fontFamily: T.font.serif, fontSize: 10, fontStyle: 'italic', color: T.color.black, overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>{art.title}</div>
                  <div style={{ fontFamily: T.font.sans, fontSize: 9, color: art.price ? T.color.secondary : T.color.muted, marginTop: 1 }}>
                    {art.price ? `€${art.price.toLocaleString('de-DE')}` : '—'}
                  </div>
                </div>
              </div>

              {/* Quick-edit panel */}
              {isEditing && (
                <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, background: T.color.white, border: `1px solid ${T.color.black}`, zIndex: 20, padding: 8 }}>
                  <div style={{ fontFamily: T.font.sans, fontSize: 9, color: T.color.secondary, marginBottom: 6 }}>Set status:</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginBottom: 8 }}>
                    {(Object.keys(statusStyle) as ArtStatus[]).map((s) => (
                      <button key={s} onClick={() => { setStatusOverrides((o) => ({ ...o, [art.id]: s })); setEditingId(null); }}
                        style={{ background: status === s ? T.color.black : T.color.offWhite, color: status === s ? T.color.white : T.color.black, border: `1px solid ${T.color.border}`, padding: '4px 8px', fontFamily: T.font.sans, fontSize: 9, cursor: 'pointer', textAlign: 'left', letterSpacing: '0.04em' }}>
                        {statusStyle[s].label}
                      </button>
                    ))}
                  </div>
                  <button onClick={() => { setEditingId(null); onNavigate('/add-artwork'); }}
                    style={{ width: '100%', background: T.color.black, color: T.color.white, border: 'none', padding: '5px', fontFamily: T.font.sans, fontSize: 9, cursor: 'pointer', letterSpacing: '0.04em' }}>
                    Edit details →
                  </button>
                </div>
              )}
            </div>
          );
        })}

        {/* Add new tile */}
        <div onClick={() => onNavigate('/add-artwork')}
          style={{ border: `2px dashed ${T.color.border}`, aspectRatio: '1', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', gap: 4 }}>
          <span style={{ fontSize: 22, color: T.color.muted }}>+</span>
          <span style={{ fontFamily: T.font.sans, fontSize: 9, color: T.color.muted, letterSpacing: '0.06em' }}>ADD</span>
        </div>
      </div>
    </div>
  );
}

// ── Negotiations tab ───────────────────────────────────────────────────────

function NegotiationsTab({ onNavigate }: { onNavigate: (path: string) => void }) {
  // Simulated active deals referencing real artworks
  const deals = [
    {
      collector: 'Maria Santos',
      works: [allArtworks.find((a) => a.id === 'svtp-23')!, allArtworks.find((a) => a.id === 'svtp-24')!].filter(Boolean),
      listed: 7300, offer: 6500, status: 'Active', statusStyle: statusStyle.available, expires: '23h 41m',
    },
    {
      collector: 'James Whitfield',
      works: [allArtworks.find((a) => a.id === 's-08')!].filter(Boolean),
      listed: 3500, offer: 3000, status: 'Waiting', statusStyle: statusStyle.reserved, expires: '11h 02m',
    },
    {
      collector: 'Galerie Lumière',
      works: [allArtworks.find((a) => a.id === 'svtp-19')!, allArtworks.find((a) => a.id === 'svtp-20')!, allArtworks.find((a) => a.id === 'svtp-21')!].filter(Boolean),
      listed: 7200, offer: 6200, status: 'Active', statusStyle: statusStyle.available, expires: '6h 15m',
    },
  ];

  return (
    <div style={{ padding: '10px 12px', display: 'flex', flexDirection: 'column', gap: 10 }}>
      {deals.map((deal, i) => {
        const savings = deal.listed - deal.offer;
        return (
          <div key={i} onClick={() => onNavigate('/negotiate/1?view=artist')}
            style={{ background: T.color.white, border: `1px solid ${T.color.border}`, overflow: 'hidden', cursor: 'pointer' }}>
            {/* Artwork thumbnails strip */}
            <div style={{ display: 'flex', height: 70, borderBottom: `1px solid ${T.color.border}` }}>
              {deal.works.slice(0, 3).map((art, j) => (
                <div key={j} style={{ flex: 1, background: T.color.offWhite, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRight: j < deal.works.length - 1 ? `1px solid ${T.color.border}` : 'none' }}>
                  <img src={art.image} alt={art.title} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
                </div>
              ))}
            </div>
            <div style={{ padding: '10px 12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                <div style={{ fontFamily: T.font.serif, fontSize: 13, fontStyle: 'italic', color: T.color.black }}>{deal.collector}</div>
                <span style={{ fontSize: 9, padding: '2px 7px', background: deal.statusStyle.bg, color: deal.statusStyle.text, fontFamily: T.font.sans, fontWeight: 600, letterSpacing: '0.06em' }}>
                  {deal.status.toUpperCase()}
                </span>
              </div>
              <div style={{ fontFamily: T.font.sans, fontSize: 10, color: T.color.muted, marginBottom: 8 }}>
                {deal.works.map((a) => a.title).join(' · ')}
              </div>
              <div style={{ display: 'flex', gap: 6, marginBottom: 10 }}>
                {[
                  { label: 'Listed', val: `€${deal.listed.toLocaleString('de-DE')}`, color: T.color.secondary },
                  { label: 'Offer',  val: `€${deal.offer.toLocaleString('de-DE')}`,  color: T.color.black },
                  { label: 'Diff',   val: `−€${savings.toLocaleString('de-DE')}`,    color: '#dc2626' },
                ].map((col) => (
                  <div key={col.label} style={{ flex: 1, background: T.color.offWhite, padding: '6px 8px' }}>
                    <div style={{ fontFamily: T.font.sans, fontSize: 8, color: T.color.muted, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 2 }}>{col.label}</div>
                    <div style={{ fontFamily: T.font.sans, fontSize: 11, fontWeight: 600, color: col.color }}>{col.val}</div>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <button onClick={(e) => { e.stopPropagation(); onNavigate('/negotiate/1?view=artist'); }}
                  style={{ flex: 1, background: T.color.black, color: T.color.white, border: 'none', padding: '8px', fontFamily: T.font.sans, fontSize: 11, cursor: 'pointer', letterSpacing: '0.04em' }}>
                  Respond →
                </button>
                <span style={{ fontFamily: T.font.sans, fontSize: 10, color: T.color.muted }}>⏱ {deal.expires}</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── History tab ────────────────────────────────────────────────────────────

function HistoryTab() {
  const sales = [
    { artwork: allArtworks.find((a) => a.id === 's-01')!, collector: 'Ana Kovač',      date: 'May 5, 2026',  method: 'Direct sale',  price: 5800 },
    { artwork: allArtworks.find((a) => a.id === 's-04')!, collector: 'Pierre Leblanc', date: 'Apr 22, 2026', method: 'Negotiated',   price: 3200 },
    { artwork: allArtworks.find((a) => a.id === 's-06')!, collector: 'Sofia Andrade',  date: 'Mar 14, 2026', method: 'Negotiated',   price: 4400 },
    { artwork: allArtworks.find((a) => a.id === 's-09')!, collector: 'Gallery West',   date: 'Feb 28, 2026', method: 'Gallery deal', price: 3500 },
  ].filter((s) => s.artwork);

  const totalRevenue = sales.reduce((sum, s) => sum + s.price, 0);

  return (
    <div style={{ padding: '10px 12px', display: 'flex', flexDirection: 'column', gap: 10 }}>
      {/* Stats */}
      <div style={{ display: 'flex', gap: 8 }}>
        {[
          { label: 'Revenue', val: `€${totalRevenue.toLocaleString('de-DE')}`, color: '#15803d' },
          { label: 'Sold',    val: String(sales.length),                        color: T.color.black },
          { label: 'Avg',     val: `€${Math.round(totalRevenue / sales.length).toLocaleString('de-DE')}`, color: T.color.secondary },
        ].map((s) => (
          <div key={s.label} style={{ flex: 1, background: T.color.white, border: `1px solid ${T.color.border}`, padding: '10px 10px' }}>
            <div style={{ fontFamily: T.font.sans, fontSize: 8, color: T.color.muted, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 4 }}>{s.label}</div>
            <div style={{ fontFamily: T.font.sans, fontSize: 16, fontWeight: 600, color: s.color }}>{s.val}</div>
          </div>
        ))}
      </div>

      {sales.map((sale, i) => (
        <div key={i} style={{ background: T.color.white, border: `1px solid ${T.color.border}`, padding: '10px 12px', display: 'flex', gap: 10, alignItems: 'center' }}>
          <div style={{ width: 52, height: 52, flexShrink: 0, background: T.color.offWhite, border: `1px solid ${T.color.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <img src={sale.artwork.image} alt={sale.artwork.title} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: T.font.serif, fontSize: 12, fontStyle: 'italic', color: T.color.black, overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>{sale.artwork.title}</div>
            <div style={{ fontFamily: T.font.sans, fontSize: 10, color: T.color.muted, marginTop: 2 }}>{sale.collector} · {sale.date}</div>
            <div style={{ fontFamily: T.font.sans, fontSize: 10, color: T.color.secondary }}>{sale.method}</div>
          </div>
          <div style={{ flexShrink: 0, textAlign: 'right' }}>
            <div style={{ fontFamily: T.font.sans, fontSize: 14, fontWeight: 600, color: '#15803d' }}>€{sale.price.toLocaleString('de-DE')}</div>
            <div style={{ fontFamily: T.font.sans, fontSize: 9, color: T.color.muted, marginTop: 2 }}>Completed ✓</div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ── Main dashboard ─────────────────────────────────────────────────────────

type DashTab = 'inventory' | 'negotiations' | 'history';

export function ArtistDashboard() {
  const navigate = useNavigate();
  const [tab, setTab] = useState<DashTab>('inventory');

  const available = allArtworks.filter((a) => a.available).length;

  const tabs: { key: DashTab; label: string }[] = [
    { key: 'inventory',    label: 'Inventory' },
    { key: 'negotiations', label: 'Negotiations' },
    { key: 'history',      label: 'History' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100%' }}>

      {/* ── Header ── */}
      <div style={{ background: color.bgDark, color: '#F0EBE0', position: 'sticky', top: 0, zIndex: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px 0' }}>
          <span onClick={() => navigate(-1)} style={{ color: '#F0EBE0', cursor: 'pointer' }}>{Icons.back}</span>
          <span style={{ ...T.t.display, fontSize: 13, letterSpacing: '0.16em', color: '#F0EBE0' }}>Studio</span>
          <span onClick={() => navigate('/artist?view=artist')} style={{ color: '#F0EBE0', cursor: 'pointer' }}>{Icons.cog}</span>
        </div>
        <div style={{ padding: '10px 20px 14px', display: 'flex', gap: 24, color: 'rgba(240,235,224,0.75)' }}>
          {[
            { val: String(allArtworks.length), label: 'Works' },
            { val: String(available),          label: 'Available' },
            { val: '3',                        label: 'Negotiations' },
            { val: '5',                        label: 'Unread' },
          ].map((s) => (
            <div key={s.label}>
              <div style={{ fontFamily: T.font.sans, fontSize: 17, fontWeight: 400 }}>{s.val}</div>
              <div style={{ ...T.t.eyebrow, color: 'rgba(240,235,224,0.4)', fontSize: 9, marginTop: 2 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Stats strip (now inside header above) ── keep for spacing */}
      <div style={{ display: 'none' }}>
        {[
          { val: String(allArtworks.length), label: 'Works' },
          { val: String(available),          label: 'Available' },
          { val: '3',                        label: 'Negotiations' },
          { val: '5',                        label: 'Unread' },
        ].map((s, i) => (
          <div key={s.label} style={{ flex: 1, textAlign: 'center', borderLeft: i > 0 ? '1px solid #333' : 'none' }}>
            <div style={{ fontFamily: T.font.sans, fontSize: 18, fontWeight: 600, color: T.color.white }}>{s.val}</div>
            <div style={{ fontFamily: T.font.sans, fontSize: 8, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.08em', textTransform: 'uppercase', marginTop: 2 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* ── Tabs ── */}
      <div style={{ background: T.color.white, display: 'flex', borderBottom: `1px solid ${T.color.border}`, position: 'sticky', top: 0, zIndex: 10 }}>
        {tabs.map((t) => (
          <button key={t.key} onClick={() => setTab(t.key)}
            style={{ flex: 1, padding: '11px 4px', background: 'none', border: 'none', borderBottom: tab === t.key ? `2px solid ${T.color.black}` : '2px solid transparent', fontFamily: T.font.sans, fontSize: 11, color: tab === t.key ? T.color.black : T.color.muted, fontWeight: tab === t.key ? 600 : 400, cursor: 'pointer', letterSpacing: '0.04em' }}>
            {t.label}
          </button>
        ))}
      </div>

      {/* ── Tab content ── */}
      <div style={{ flex: 1, overflowY: 'auto', background: T.color.offWhite }}>
        {tab === 'inventory'    && <InventoryTab    onNavigate={navigate} />}
        {tab === 'negotiations' && <NegotiationsTab onNavigate={navigate} />}
        {tab === 'history'      && <HistoryTab />}
        <div style={{ height: 16 }} />
      </div>
    </div>
  );
}
