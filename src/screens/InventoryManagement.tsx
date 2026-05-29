import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { WFImg, WFBtn, WFCheckbox, WFAnnotation, WFSelect } from '../components/wf';

const artworks = [
  { id: 1, title: 'Untitled No. 12', size: '80×60cm', price: '€2,300', status: 'available', forSale: true, collection: null },
  { id: 2, title: 'Golden Hour', size: '100×80cm', price: '€4,600', status: 'available', forSale: true, collection: 'Golden Hours' },
  { id: 3, title: 'Late Afternoon', size: '60×60cm', price: '€1,800', status: 'sold', forSale: false, collection: 'Golden Hours' },
  { id: 4, title: 'Study in Blue', size: '50×50cm', price: '€1,200', status: 'available', forSale: true, collection: 'Blue Studies' },
  { id: 5, title: 'Dusk Study', size: '40×30cm', price: '€800', status: 'hidden', forSale: false, collection: null },
  { id: 6, title: 'Figures I', size: '120×90cm', price: '€6,400', status: 'available', forSale: true, collection: 'Figures & Form' },
  { id: 7, title: 'Morning Light', size: '70×50cm', price: '€2,100', status: 'available', forSale: true, collection: null },
  { id: 8, title: 'Composition IV', size: '100×100cm', price: '€5,800', status: 'reserved', forSale: true, collection: null },
  { id: 9, title: 'Blue III', size: '60×40cm', price: '€1,400', status: 'available', forSale: true, collection: 'Blue Studies' },
  { id: 10, title: 'Red Interior', size: '80×80cm', price: '€3,200', status: 'hidden', forSale: false, collection: null },
  { id: 11, title: 'Landscape IV', size: '90×70cm', price: '€2,800', status: 'available', forSale: true, collection: null },
  { id: 12, title: 'Still Life', size: '45×45cm', price: '€900', status: 'available', forSale: true, collection: null },
];

const statusColors: Record<string, { bg: string; text: string }> = {
  available: { bg: '#dcfce7', text: '#15803d' },
  sold:      { bg: '#fee2e2', text: '#dc2626' },
  reserved:  { bg: '#fef3c7', text: '#d97706' },
  hidden:    { bg: '#f3f4f6', text: '#9ca3af' },
};

type FilterStatus = 'all' | 'available' | 'sold' | 'reserved' | 'hidden';

export function InventoryManagement() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState<number[]>([]);
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('all');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [showBatchPanel, setShowBatchPanel] = useState(false);

  const filtered = artworks.filter((a) => filterStatus === 'all' || a.status === filterStatus);

  const toggleSelect = (id: number) => {
    setSelected((s) => s.includes(id) ? s.filter((x) => x !== id) : [...s, id]);
  };

  const toggleAll = () => {
    setSelected(selected.length === filtered.length ? [] : filtered.map((a) => a.id));
  };

  const hasSelection = selected.length > 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', background: '#f0f0f0', minHeight: '100%', position: 'relative' }}>

      {/* ── Header ── */}
      <div style={{
        background: '#075E54', display: 'flex', alignItems: 'center', gap: 10,
        padding: '10px 12px', position: 'sticky', top: 0, zIndex: 20,
      }}>
        <span onClick={() => navigate(-1)} style={{ color: 'white', fontSize: 18, cursor: 'pointer' }}>←</span>
        <div style={{ flex: 1, fontFamily: 'monospace' }}>
          <div style={{ fontSize: 14, fontWeight: 'bold', color: 'white' }}>Inventory</div>
          <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.7)' }}>{artworks.length} artworks</div>
        </div>
        <WFBtn
          label="+ Add"
          onClick={() => navigate('/add-artwork')}
          style={{ background: 'white', color: '#075E54', border: '2px solid white', fontSize: 11 }}
        />
      </div>

      {/* ── Filter bar ── */}
      <div style={{
        background: 'white', borderBottom: '1px solid #eee',
        display: 'flex', overflowX: 'auto', scrollbarWidth: 'none',
        padding: '8px 12px', gap: 6, position: 'sticky', top: 57, zIndex: 10,
      }}>
        {(['all', 'available', 'sold', 'reserved', 'hidden'] as FilterStatus[]).map((f) => (
          <button
            key={f}
            onClick={() => setFilterStatus(f)}
            style={{
              padding: '4px 12px', borderRadius: 12, whiteSpace: 'nowrap',
              background: filterStatus === f ? '#1a1a1a' : '#f3f3f3',
              color: filterStatus === f ? 'white' : '#555',
              border: 'none', fontFamily: 'monospace', fontSize: 10, cursor: 'pointer',
            }}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
            {f !== 'all' && ` (${artworks.filter((a) => a.status === f).length})`}
          </button>
        ))}
      </div>

      {/* ── Batch actions bar (when items selected) ── */}
      {hasSelection && (
        <div style={{
          background: '#0066FF', padding: '8px 12px',
          display: 'flex', alignItems: 'center', gap: 8,
          position: 'sticky', top: 102, zIndex: 10,
        }}>
          <WFCheckbox checked={selected.length === filtered.length} onChange={toggleAll} />
          <span style={{ fontFamily: 'monospace', fontSize: 11, color: 'white', flex: 1 }}>
            {selected.length} selected
          </span>
          <div style={{ display: 'flex', gap: 6, overflowX: 'auto', scrollbarWidth: 'none' }}>
            {[
              { label: 'Add to collection', icon: '📁' },
              { label: 'Mark available', icon: '✓' },
              { label: 'Mark sold', icon: '🏷' },
              { label: 'Hide', icon: '🔒' },
            ].map((action) => (
              <button
                key={action.label}
                style={{
                  background: 'rgba(255,255,255,0.15)', color: 'white',
                  border: '1px solid rgba(255,255,255,0.4)',
                  padding: '4px 10px', borderRadius: 4,
                  fontFamily: 'monospace', fontSize: 10, cursor: 'pointer', whiteSpace: 'nowrap',
                }}
              >
                {action.icon} {action.label}
              </button>
            ))}
          </div>
          <button
            onClick={() => setSelected([])}
            style={{ background: 'none', border: 'none', color: 'white', fontSize: 18, cursor: 'pointer', padding: '0 4px' }}
          >✕</button>
        </div>
      )}

      {/* ── Select all row ── */}
      <div style={{
        background: 'white', padding: '8px 14px', borderBottom: '1px solid #eee',
        display: 'flex', alignItems: 'center', gap: 10,
      }}>
        <WFCheckbox checked={selected.length === filtered.length && filtered.length > 0} onChange={toggleAll} />
        <span style={{ fontFamily: 'monospace', fontSize: 10, color: '#888' }}>Select all</span>
        <span style={{ marginLeft: 'auto', fontFamily: 'monospace', fontSize: 10, color: '#aaa' }}>
          {filtered.length} artworks
        </span>
      </div>

      {/* ── Thumbnail grid ── */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '8px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
          {filtered.map((art) => {
            const isSelected = selected.includes(art.id);
            const isEditing = editingId === art.id;
            const sc = statusColors[art.status];

            return (
              <div key={art.id} style={{ position: 'relative' }}>
                <div
                  onClick={() => isEditing ? setEditingId(null) : setEditingId(art.id)}
                  style={{
                    background: 'white', borderRadius: 6,
                    border: isSelected ? '2.5px solid #0066FF' : '1.5px solid #ddd',
                    overflow: 'hidden', cursor: 'pointer',
                  }}
                >
                  <div style={{ position: 'relative' }}>
                    <WFImg width="100%" height={100} radius={0} />

                    {/* Checkbox overlay */}
                    <div style={{ position: 'absolute', top: 4, left: 4, zIndex: 2 }}>
                      <WFCheckbox checked={isSelected} onChange={() => toggleSelect(art.id)} />
                    </div>

                    {/* Status badge */}
                    <div style={{
                      position: 'absolute', bottom: 4, left: 4,
                      background: sc.bg, color: sc.text,
                      fontFamily: 'monospace', fontSize: 8, padding: '2px 5px',
                      borderRadius: 3, fontWeight: 'bold',
                    }}>
                      {art.status}
                    </div>

                    {/* For sale indicator */}
                    {!art.forSale && (
                      <div style={{
                        position: 'absolute', top: 4, right: 4,
                        background: 'rgba(0,0,0,0.55)', borderRadius: 3, padding: '2px 5px',
                        fontFamily: 'monospace', fontSize: 7, color: 'white',
                      }}>
                        Not for sale
                      </div>
                    )}
                  </div>

                  {/* Title row */}
                  <div style={{ padding: '5px 6px 6px', fontFamily: 'monospace' }}>
                    <div style={{ fontSize: 10, fontWeight: 'bold', color: '#1a1a1a', overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>
                      {art.title}
                    </div>
                    <div style={{ fontSize: 9, color: '#0066FF' }}>{art.price}</div>
                    {art.collection && (
                      <div style={{ fontSize: 8, color: '#aaa', marginTop: 1, overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>
                        📁 {art.collection}
                      </div>
                    )}
                  </div>
                </div>

                {/* Quick-edit panel */}
                {isEditing && (
                  <div style={{
                    position: 'absolute', top: '100%', left: 0, right: 0,
                    background: 'white', border: '1.5px solid #0066FF',
                    borderRadius: '0 0 6px 6px', zIndex: 30, padding: 8,
                  }}>
                    <div style={{ fontFamily: 'monospace', fontSize: 9, color: '#555', fontWeight: 'bold', marginBottom: 6 }}>Quick edit</div>
                    <WFSelect placeholder={art.status + ' ▼'} style={{ fontSize: 10, padding: '5px 8px', marginBottom: 6 }} />
                    <div style={{ display: 'flex', gap: 4, marginBottom: 6 }}>
                      <button style={{ flex: 1, fontFamily: 'monospace', fontSize: 8, padding: '4px', background: '#f0f0f0', border: '1px solid #ddd', borderRadius: 3, cursor: 'pointer' }}>
                        {art.forSale ? '🏷 Unlist' : '✓ List'}
                      </button>
                      <button
                        onClick={() => navigate('/add-artwork')}
                        style={{ flex: 1, fontFamily: 'monospace', fontSize: 8, padding: '4px', background: '#f0f0f0', border: '1px solid #ddd', borderRadius: 3, cursor: 'pointer' }}
                      >
                        ✏ Full edit
                      </button>
                    </div>
                    <button
                      onClick={() => setEditingId(null)}
                      style={{ width: '100%', fontFamily: 'monospace', fontSize: 9, padding: '5px', background: '#0066FF', color: 'white', border: 'none', borderRadius: 3, cursor: 'pointer' }}
                    >
                      Done
                    </button>
                  </div>
                )}
              </div>
            );
          })}

          {/* Add new artwork card */}
          <div
            onClick={() => navigate('/add-artwork')}
            style={{
              border: '2px dashed #ccc', borderRadius: 6, background: '#fafafa',
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              justifyContent: 'center', minHeight: 140, cursor: 'pointer', gap: 6,
            }}
          >
            <span style={{ fontSize: 24, color: '#ccc' }}>+</span>
            <span style={{ fontFamily: 'monospace', fontSize: 9, color: '#bbb', textAlign: 'center' }}>Add artwork</span>
          </div>
        </div>

        {/* ── Batch operations ── */}
        <div style={{ margin: '16px 0 8px', background: 'white', borderRadius: 8, padding: '12px 14px' }}>
          <div style={{ fontFamily: 'monospace', fontSize: 11, fontWeight: 'bold', color: '#333', marginBottom: 10 }}>
            Batch operations
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[
              { icon: '📁', label: 'Move selected to collection', action: () => setShowBatchPanel(true) },
              { icon: '✓', label: 'Mark selected as available', action: () => {} },
              { icon: '🏷', label: 'Mark selected as sold', action: () => {} },
              { icon: '🔒', label: 'Hide selected', action: () => {} },
            ].map((op) => (
              <button
                key={op.label}
                onClick={() => { if (selected.length === 0) { setSelected([1, 2, 3]); } op.action(); }}
                style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  background: '#f8f8f8', border: '1px solid #eee', borderRadius: 6,
                  padding: '9px 12px', fontFamily: 'monospace', fontSize: 11,
                  color: '#333', cursor: 'pointer', textAlign: 'left',
                }}
              >
                <span style={{ fontSize: 14 }}>{op.icon}</span>
                {op.label}
              </button>
            ))}
          </div>
        </div>

        <WFAnnotation text="Tap thumbnail to quick-edit · Select multiple → batch actions appear · Tap + to add new artwork" />
        <div style={{ height: 16 }} />
      </div>

      {/* Batch collection modal */}
      {showBatchPanel && (
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'flex-end', zIndex: 50 }} onClick={() => setShowBatchPanel(false)}>
          <div style={{ background: 'white', width: '100%', borderRadius: '16px 16px 0 0', padding: 20 }} onClick={(e) => e.stopPropagation()}>
            <div style={{ fontFamily: 'monospace', fontSize: 14, fontWeight: 'bold', marginBottom: 14 }}>
              Move {selected.length} artwork{selected.length !== 1 ? 's' : ''} to collection
            </div>
            <WFSelect placeholder="Select or create collection…" />
            <div style={{ marginTop: 14, display: 'flex', gap: 8 }}>
              <WFBtn label="Cancel" onClick={() => setShowBatchPanel(false)} style={{ flex: 1 }} />
              <WFBtn label="Move →" primary onClick={() => { setShowBatchPanel(false); setSelected([]); }} style={{ flex: 2 }} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
