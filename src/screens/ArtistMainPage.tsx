import { useNavigate, useSearchParams } from 'react-router-dom';
import { WFVideoBlock } from '../components/wf';
import { collections, allArtworks, type Artwork, type Collection } from '../data/artworks';
import { Icons, ArtActions } from '../icons';
import { color, font, t } from '../theme';

// ── Artwork tile ───────────────────────────────────────────────────────────

function ArtTile({ artwork, isArtist, onClick }: { artwork: Artwork; isArtist: boolean; onClick: () => void }) {
  const dim = !artwork.available;
  return (
    <div style={{ width: 170, flexShrink: 0 }}>
      <div onClick={onClick} style={{ cursor: 'pointer', position: 'relative' }}>
        <div style={{ width: 170, height: 170, background: color.bgSoft, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <img src={artwork.image} alt={artwork.title} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', opacity: dim ? 0.55 : 1 }} />
        </div>
        {dim && (
          <span style={{ position: 'absolute', bottom: 8, left: 8, fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase', padding: '4px 7px', background: 'rgba(14,13,11,0.72)', color: '#F0EBE0', backdropFilter: 'blur(4px)' }}>
            Not for sale
          </span>
        )}
        {artwork.available && !dim && (
          <span style={{ position: 'absolute', bottom: 8, left: 8, fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase', padding: '4px 7px', background: 'rgba(247,245,241,0.92)', color: color.ink, border: `1px solid rgba(10,10,10,0.08)` }}>
            Available
          </span>
        )}
      </div>
      <div style={{ marginTop: 10 }}>
        <div style={{ ...t.artworkTitle, fontSize: 15, lineHeight: 1.2, color: dim ? color.ink3 : color.ink }}>{artwork.title}</div>
        <div style={{ marginTop: 3, fontSize: 13, color: dim ? color.ink4 : color.ink }}>
          {artwork.price ? `€${artwork.price.toLocaleString('de-DE')}` : <span style={{ color: color.ink4 }}>—</span>}
        </div>
      </div>
      {!isArtist && <ArtActions withCart={artwork.available} dim={dim} />}
    </div>
  );
}

// ── Collection tile ────────────────────────────────────────────────────────

function CollectionTile({ col, onClick }: { col: Collection; onClick: () => void }) {
  const previews = col.artworks.slice(0, 3);
  return (
    <div style={{ width: 170, flexShrink: 0, cursor: 'pointer' }} onClick={onClick}>
      <div style={{ position: 'relative', width: 170, height: 170, background: color.bgSoft, overflow: 'hidden' }}>
        {previews.map((a, i) => (
          <div key={i} style={{
            position: 'absolute', inset: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transform: i === 0 ? 'rotate(-4deg) scale(0.75)' : i === 1 ? 'rotate(-2deg) scale(0.87)' : 'none',
            zIndex: i + 1, opacity: i === 0 ? 0.45 : i === 1 ? 0.7 : 1,
          }}>
            <img src={a.image} alt="" style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
          </div>
        ))}
      </div>
      <div style={{ marginTop: 10 }}>
        <div style={{ ...t.artworkTitle, fontSize: 15, lineHeight: 1.2, color: color.ink }}>{col.name}</div>
        <div style={{ marginTop: 3, fontSize: 13, color: color.ink3 }}>{col.artworks.length} works</div>
      </div>
      <ArtActions withCart={false} />
    </div>
  );
}

// ── Scrollable art row ─────────────────────────────────────────────────────

function ArtRow({ children, editIcon }: { children: React.ReactNode; editIcon?: React.ReactNode }) {
  return (
    <div style={{ position: 'relative' }}>
      <div style={{ display: 'flex', gap: 14, overflowX: 'auto', padding: '0 20px', scrollbarWidth: 'none' }}>
        {children}
        {editIcon}
      </div>
      {/* Fade-right to hint at more content */}
      <div style={{ position: 'absolute', top: 0, right: 0, bottom: 0, width: 32, background: `linear-gradient(to right, transparent, ${color.bg} 75%)`, pointerEvents: 'none' }} />
    </div>
  );
}

// ── Edit chip (artist view) ────────────────────────────────────────────────

function EditChip({ onClick }: { onClick?: () => void }) {
  return (
    <button onClick={onClick} style={{ background: 'none', border: `1px solid ${color.rule}`, padding: '4px 10px', fontFamily: font.sans, fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase', color: color.ink3, cursor: 'pointer', alignSelf: 'flex-start', marginTop: 2, flexShrink: 0 }}>
      Edit
    </button>
  );
}

// ── Main page ──────────────────────────────────────────────────────────────

export function ArtistMainPage() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const isArtist = params.get('view') === 'artist';

  const highlights = allArtworks.filter((_, i) => [0, 3, 6, 9].includes(i));
  const available  = allArtworks.filter((a) => a.available);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100%', background: color.bg }}>

      {/* ── Dark masthead ── */}
      <div style={{ background: color.bgDark, color: '#F0EBE0', position: 'sticky', top: 0, zIndex: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px 10px' }}>
          <span style={{ color: '#F0EBE0', cursor: 'pointer' }}>{Icons.menu}</span>
          <span style={{ ...t.display, fontSize: 13, letterSpacing: '0.16em', color: '#F0EBE0' }}>Cesar Biojo</span>
          <div style={{ display: 'flex', gap: 14, color: '#F0EBE0', alignItems: 'center' }}>
            {isArtist
              ? <span onClick={() => navigate('/artist-dashboard')} style={{ cursor: 'pointer' }}>{Icons.cog}</span>
              : <span style={{ position: 'relative', cursor: 'pointer' }} onClick={() => navigate('/conversations')}>
                  {Icons.msg}
                  <span style={{ position: 'absolute', top: -2, right: -4, width: 6, height: 6, borderRadius: '50%', background: '#D4A256' }} />
                </span>
            }
            <span style={{ cursor: 'pointer' }} onClick={() => navigate('/login')}>{Icons.user}</span>
          </div>
        </div>
        <div style={{ padding: '0 20px 14px', display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ ...t.eyebrow, color: 'rgba(240,235,224,0.55)', fontSize: 9 }}>Paris · Studio practice since 2004</span>
          <span style={{ ...t.eyebrow, color: 'rgba(240,235,224,0.55)', fontSize: 9 }}>{allArtworks.length} works</span>
        </div>
      </div>

      {/* ── Scrollable body ── */}
      <div style={{ flex: 1, overflowY: 'auto' }}>

        {/* Highlights */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 20px 12px' }}>
          <span style={t.eyebrow}>Highlights</span>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            {isArtist && <EditChip onClick={() => navigate('/add-artwork')} />}
            <span style={{ ...t.eyebrowDim, fontSize: 9, letterSpacing: '0.22em', cursor: 'pointer' }}>View all  →</span>
          </div>
        </div>
        <ArtRow>
          {highlights.map((art) => (
            <ArtTile key={art.id} artwork={art} isArtist={isArtist} onClick={() => navigate(`/artwork/${art.id}`)} />
          ))}
          {collections.map((col) => (
            <CollectionTile key={col.id} col={col} onClick={() => navigate(`/collection/${col.id}`)} />
          ))}
        </ArtRow>

        {/* Available work */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 20px 12px' }}>
          <span style={t.eyebrow}>Available work · {available.length}</span>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            {isArtist && <EditChip onClick={() => navigate('/inventory')} />}
            <span style={{ ...t.eyebrowDim, fontSize: 9, letterSpacing: '0.22em', cursor: 'pointer' }}>View all  →</span>
          </div>
        </div>
        <ArtRow>
          {available.map((art) => (
            <ArtTile key={art.id} artwork={art} isArtist={isArtist} onClick={() => navigate(`/artwork/${art.id}`)} />
          ))}
        </ArtRow>

        {/* Meet the artist */}
        <div style={{ padding: '28px 20px 0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <span style={t.eyebrow}>Meet the artist</span>
            {isArtist && <EditChip />}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '130px 1fr', gap: 14 }}>
            <div style={{ background: color.bgSoft, aspectRatio: '1/1', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
              <WFVideoBlock width={130} height={130} label="▶" />
            </div>
            <div>
              <div style={{ ...t.editorial, fontSize: 15, lineHeight: 1.55, color: color.ink2 }}>
                "Working between figuration and dissolution — the body as site of negotiation between the visible and the erased."
              </div>
              <div style={{ ...t.caption, marginTop: 10 }}>Paris, FR · b. 1974</div>
            </div>
          </div>
          {/* 4-thumbnail strip */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6, marginTop: 12 }}>
            {allArtworks.slice(2, 6).map((art, i) => (
              <div key={i} style={{ aspectRatio: '1/1', background: color.bgSoft, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <img src={art.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            ))}
          </div>
        </div>

        {/* Gallery CTA — visitor only */}
        {!isArtist && (
          <div style={{ padding: '24px 20px 0' }}>
            <div
              onClick={() => navigate('/negotiate/1')}
              style={{ border: `1px solid ${color.rule}`, padding: '16px 18px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}>
              <div>
                <div style={{ ...t.eyebrow, color: color.warn }}>For galleries</div>
                <div style={{ ...t.name, fontSize: 14, marginTop: 4 }}>Inquire about representation</div>
              </div>
              <span style={{ color: color.ink3 }}>{Icons.arrowRt}</span>
            </div>
          </div>
        )}

        <div style={{ height: 28 }} />
      </div>

      {/* ── Composer — visitor only ── */}
      {!isArtist && (
        <div style={{ borderTop: `1px solid ${color.rule}`, padding: '10px 14px 14px', background: color.bg, display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ width: 36, height: 36, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: color.ink3 }}>{Icons.plus}</span>
          <div onClick={() => navigate('/negotiate/1')} style={{ flex: 1, padding: '11px 16px', border: `1px solid ${color.rule}`, borderRadius: 999, fontSize: 13, color: color.ink4, background: color.bgElev, cursor: 'text' }}>
            Message Cesar Biojo…
          </div>
          <span style={{ width: 36, height: 36, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: color.ink, cursor: 'pointer' }}>{Icons.msg}</span>
        </div>
      )}
    </div>
  );
}
