import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { WFImg, WFBtn, WFAnnotation } from '../components/wf';

type Tab = 'favorites' | 'negotiations' | 'wishlist';

export function CollectorDashboard() {
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>('favorites');

  const tabs: { key: Tab; label: string; icon: string }[] = [
    { key: 'favorites', label: 'Favorites', icon: '♡' },
    { key: 'negotiations', label: 'Negotiations', icon: '💬' },
    { key: 'wishlist', label: 'Wishlist', icon: '🔖' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', background: '#ECE5DD', minHeight: '100%' }}>

      {/* ── Header ── */}
      <div style={{
        background: '#075E54', display: 'flex', alignItems: 'center', gap: 10,
        padding: '10px 12px', position: 'sticky', top: 0, zIndex: 20,
      }}>
        <span onClick={() => navigate(-1)} style={{ color: 'white', fontSize: 18, cursor: 'pointer' }}>←</span>
        <div style={{ flex: 1, fontFamily: 'monospace' }}>
          <div style={{ fontSize: 14, fontWeight: 'bold', color: 'white' }}>My Dashboard</div>
          <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.7)' }}>Collector Name</div>
        </div>
        <div style={{ width: 32, height: 32, borderRadius: '50%', overflow: 'hidden', border: '1.5px solid rgba(255,255,255,0.4)', cursor: 'pointer' }}>
          <WFImg width={32} height={32} />
        </div>
      </div>

      {/* ── Profile strip ── */}
      <div style={{ background: 'white', padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 12, borderBottom: '1px solid #eee' }}>
        <div style={{ width: 56, height: 56, borderRadius: '50%', overflow: 'hidden', border: '2px solid #ddd', flexShrink: 0 }}>
          <WFImg width={56} height={56} />
        </div>
        <div style={{ flex: 1, fontFamily: 'monospace' }}>
          <div style={{ fontSize: 14, fontWeight: 'bold', color: '#1a1a1a' }}>Collector Name</div>
          <div style={{ fontSize: 10, color: '#888' }}>Member since 2024</div>
          <div style={{ display: 'flex', gap: 10, marginTop: 4 }}>
            <span style={{ fontSize: 10, color: '#555' }}>♡ 12 favorites</span>
            <span style={{ fontSize: 10, color: '#555' }}>💬 2 active deals</span>
          </div>
        </div>
        <WFBtn label="Edit" small style={{ alignSelf: 'flex-start', marginTop: 4 }} />
      </div>

      {/* ── Tabs ── */}
      <div style={{
        background: 'white', display: 'flex',
        borderBottom: '1px solid #eee', position: 'sticky', top: 57, zIndex: 10,
      }}>
        {tabs.map((t) => {
          const isActive = tab === t.key;
          return (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              style={{
                flex: 1, padding: '12px 8px', background: 'none', border: 'none',
                borderBottom: isActive ? '2.5px solid #075E54' : '2.5px solid transparent',
                fontFamily: 'monospace', fontSize: 11,
                color: isActive ? '#075E54' : '#888',
                fontWeight: isActive ? 'bold' : 'normal',
                cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
              }}
            >
              <span style={{ fontSize: 15 }}>{t.icon}</span>
              {t.label}
            </button>
          );
        })}
      </div>

      {/* ── Tab content ── */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '8px 0' }}>

        {/* FAVORITES */}
        {tab === 'favorites' && (
          <div>
            <div style={{ fontFamily: 'monospace', fontSize: 10, color: '#888', padding: '6px 16px 10px' }}>
              12 artworks saved as favorites
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, padding: '0 12px' }}>
              {[
                { title: 'Untitled No. 12', price: '€2,300', artist: 'Artist Name' },
                { title: 'Golden Hour', price: '€4,600', artist: 'Artist Name' },
                { title: 'Study in Blue', price: '€1,200', artist: 'Artist B' },
                { title: 'Morning Light', price: '€1,800', artist: 'Artist C' },
                { title: 'Composition IV', price: '€4,600', artist: 'Artist Name' },
                { title: 'Dusk', price: '€3,100', artist: 'Artist B' },
              ].map((art, i) => (
                <div
                  key={i}
                  onClick={() => navigate('/artwork/1')}
                  style={{
                    background: 'white', borderRadius: 8, overflow: 'hidden',
                    border: '1.5px solid #eee', cursor: 'pointer',
                  }}
                >
                  <div style={{ position: 'relative' }}>
                    <WFImg width="100%" height={130} />
                    <div style={{
                      position: 'absolute', top: 6, right: 6,
                      background: 'rgba(255,255,255,0.9)', borderRadius: '50%',
                      width: 28, height: 28, display: 'flex', alignItems: 'center',
                      justifyContent: 'center', fontSize: 14,
                    }}>♥</div>
                  </div>
                  <div style={{ padding: '8px 10px', fontFamily: 'monospace' }}>
                    <div style={{ fontSize: 11, fontWeight: 'bold', color: '#1a1a1a', marginBottom: 1 }}>{art.title}</div>
                    <div style={{ fontSize: 9, color: '#888', marginBottom: 3 }}>{art.artist}</div>
                    <div style={{ fontSize: 11, color: '#0066FF', fontWeight: 'bold' }}>{art.price}</div>
                    <WFBtn
                      label="Make offer"
                      ghost
                      small
                      onClick={(e) => { e.stopPropagation(); navigate('/negotiate/1'); }}
                      style={{ marginTop: 6, width: '100%', fontSize: 10 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* NEGOTIATIONS */}
        {tab === 'negotiations' && (
          <div style={{ padding: '0 12px', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ fontFamily: 'monospace', fontSize: 10, color: '#888', padding: '6px 4px' }}>
              2 active negotiations
            </div>
            {[
              { status: 'Active', statusColor: '#22c55e', statusBg: '#dcfce7', artworks: ['Untitled No. 12', 'Golden Hour'], total: '€6,900', offer: '€6,200', savings: '€700', expires: '23h 41m', artist: 'Artist Name' },
              { status: 'Waiting', statusColor: '#f59e0b', statusBg: '#fef3c7', artworks: ['Study in Blue'], total: '€1,200', offer: '€1,000', savings: '€200', expires: '11h 02m', artist: 'Artist B' },
            ].map((n, i) => (
              <div
                key={i}
                onClick={() => navigate('/negotiate/1')}
                style={{
                  background: 'white', border: '1.5px solid #eee', borderRadius: 10,
                  overflow: 'hidden', cursor: 'pointer',
                }}
              >
                {/* Artwork thumbnails */}
                <div style={{ display: 'flex', gap: 0, height: 80, overflow: 'hidden' }}>
                  {n.artworks.map((_, j) => (
                    <div key={j} style={{ flex: 1 }}>
                      <WFImg width="100%" height={80} radius={0} />
                    </div>
                  ))}
                </div>

                <div style={{ padding: '10px 12px', fontFamily: 'monospace' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 'bold', color: '#1a1a1a' }}>{n.artist}</div>
                      <div style={{ fontSize: 10, color: '#888' }}>{n.artworks.join(' + ')}</div>
                    </div>
                    <span style={{
                      fontSize: 10, padding: '3px 8px', borderRadius: 10,
                      background: n.statusBg, color: n.statusColor, fontWeight: 'bold',
                    }}>{n.status}</span>
                  </div>

                  <div style={{ display: 'flex', gap: 10, marginBottom: 8 }}>
                    <div style={{ flex: 1, background: '#f8f8f8', borderRadius: 4, padding: '6px 8px' }}>
                      <div style={{ fontSize: 9, color: '#888' }}>Listed</div>
                      <div style={{ fontSize: 12, fontWeight: 'bold', color: '#333', textDecoration: 'line-through' }}>{n.total}</div>
                    </div>
                    <div style={{ flex: 1, background: '#f0f4ff', borderRadius: 4, padding: '6px 8px' }}>
                      <div style={{ fontSize: 9, color: '#888' }}>Your offer</div>
                      <div style={{ fontSize: 12, fontWeight: 'bold', color: '#0066FF' }}>{n.offer}</div>
                    </div>
                    <div style={{ flex: 1, background: '#dcfce7', borderRadius: 4, padding: '6px 8px' }}>
                      <div style={{ fontSize: 9, color: '#15803d' }}>You save</div>
                      <div style={{ fontSize: 12, fontWeight: 'bold', color: '#15803d' }}>{n.savings}</div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: 8 }}>
                    <WFBtn label="Open Chat →" primary small onClick={(e) => { e.stopPropagation(); navigate('/negotiate/1'); }} style={{ flex: 1 }} />
                    <div style={{ fontSize: 9, color: '#aaa', alignSelf: 'center' }}>⏱ {n.expires}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* WISHLIST */}
        {tab === 'wishlist' && (
          <div>
            <div style={{ fontFamily: 'monospace', fontSize: 10, color: '#888', padding: '6px 16px 10px' }}>
              5 artworks saved to wishlist
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, padding: '0 12px' }}>
              {[
                { title: 'Figures Study', price: '€3,800', artist: 'Artist B', available: false },
                { title: 'Composition VII', price: '€2,100', artist: 'Artist C', available: true },
                { title: 'Red Interior', price: '€5,400', artist: 'Artist D', available: false },
                { title: 'Coastal Light', price: '€1,600', artist: 'Artist Name', available: true },
                { title: 'Night Study', price: '€2,900', artist: 'Artist E', available: false },
              ].map((art, i) => (
                <div
                  key={i}
                  onClick={() => navigate('/artwork/1')}
                  style={{
                    background: 'white', borderRadius: 8, overflow: 'hidden',
                    border: '1.5px solid #eee', cursor: 'pointer',
                  }}
                >
                  <div style={{ position: 'relative' }}>
                    <WFImg width="100%" height={130} />
                    <div style={{
                      position: 'absolute', top: 6, right: 6,
                      background: 'rgba(255,255,255,0.9)', borderRadius: '50%',
                      width: 28, height: 28, display: 'flex', alignItems: 'center',
                      justifyContent: 'center', fontSize: 14,
                    }}>🔖</div>
                    {!art.available && (
                      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'rgba(0,0,0,0.5)', fontFamily: 'monospace', fontSize: 9, color: 'white', textAlign: 'center', padding: '3px 0' }}>
                        Not for sale · Notify me
                      </div>
                    )}
                  </div>
                  <div style={{ padding: '8px 10px', fontFamily: 'monospace' }}>
                    <div style={{ fontSize: 11, fontWeight: 'bold', color: '#1a1a1a', marginBottom: 1 }}>{art.title}</div>
                    <div style={{ fontSize: 9, color: '#888', marginBottom: 3 }}>{art.artist}</div>
                    <div style={{ fontSize: 11, color: art.available ? '#0066FF' : '#aaa', fontWeight: 'bold' }}>{art.price}</div>
                    {art.available && (
                      <WFBtn
                        label="Make offer"
                        ghost
                        small
                        onClick={(e) => { e.stopPropagation(); navigate('/negotiate/1'); }}
                        style={{ marginTop: 6, width: '100%', fontSize: 10 }}
                      />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <WFAnnotation text="Tap artwork → Detail · Tap deal → Chat · All counts are wireframe placeholders" />
        <div style={{ height: 16 }} />
      </div>
    </div>
  );
}
