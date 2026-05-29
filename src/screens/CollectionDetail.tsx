import { useNavigate, useParams } from 'react-router-dom';
import { WFVideoBlock } from '../components/wf';
import { getCollection, collections, type Artwork } from '../data/artworks';
import { Icons, ArtActions } from '../icons';
import { color, font, t, btn } from '../theme';

function ArtTile({ artwork, onClick }: { artwork: Artwork; onClick: () => void }) {
  const dim = !artwork.available;
  return (
    <div style={{ width: 160, flexShrink: 0 }}>
      <div onClick={onClick} style={{ cursor: 'pointer', position: 'relative' }}>
        <div style={{ width: 160, height: 160, background: color.bgSoft, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <img src={artwork.image} alt={artwork.title} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', opacity: dim ? 0.5 : 1 }} />
        </div>
        {dim && (
          <span style={{ position: 'absolute', bottom: 8, left: 8, fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase', padding: '4px 7px', background: 'rgba(14,13,11,0.72)', color: '#F0EBE0', backdropFilter: 'blur(4px)' }}>
            Not for sale
          </span>
        )}
        {!dim && (
          <span style={{ position: 'absolute', bottom: 8, left: 8, fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase', padding: '4px 7px', background: 'rgba(247,245,241,0.92)', color: color.ink, border: `1px solid rgba(10,10,10,0.08)` }}>
            Available
          </span>
        )}
      </div>
      <div style={{ marginTop: 10 }}>
        <div style={{ ...t.artworkTitle, fontSize: 14, color: dim ? color.ink3 : color.ink }}>{artwork.title}</div>
        <div style={{ marginTop: 3, fontSize: 13, color: dim ? color.ink4 : color.ink }}>
          {artwork.price ? `€${artwork.price.toLocaleString('de-DE')}` : <span style={{ color: color.ink4 }}>—</span>}
        </div>
      </div>
      <ArtActions withCart={!dim} dim={dim} />
    </div>
  );
}

function SectionHead({ label, action }: { label: string; action?: string }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 20px 12px' }}>
      <span style={t.eyebrow}>{label}</span>
      {action && <span style={{ ...t.eyebrowDim, fontSize: 9, letterSpacing: '0.22em' }}>{action}</span>}
    </div>
  );
}

function ArtScroll({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ position: 'relative' }}>
      <div style={{ display: 'flex', gap: 14, overflowX: 'auto', padding: '0 20px', scrollbarWidth: 'none' }}>
        {children}
      </div>
      <div style={{ position: 'absolute', top: 0, right: 0, bottom: 0, width: 32, background: `linear-gradient(to right, transparent, ${color.bg} 75%)`, pointerEvents: 'none' }} />
    </div>
  );
}

export function CollectionDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const col = getCollection(id ?? '') ?? collections[0];

  const available = col.artworks.filter((a) => a.available);
  const noneAvailable = available.length === 0;
  const allAvail = available.length === col.artworks.length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100%', background: color.bg }}>

      {/* ── Dark masthead with collection name ── */}
      <div style={{ background: color.bgDark, color: '#F0EBE0', position: 'sticky', top: 0, zIndex: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px 0' }}>
          <span onClick={() => navigate(-1)} style={{ color: '#F0EBE0', cursor: 'pointer' }}>{Icons.back}</span>
          <span style={{ ...t.display, fontSize: 13, letterSpacing: '0.16em', color: '#F0EBE0' }}>Cesar Biojo</span>
          <span style={{ color: '#F0EBE0', cursor: 'pointer' }}>{Icons.share}</span>
        </div>
        <div style={{ padding: '14px 20px 22px' }}>
          <div style={{ ...t.eyebrow, color: 'rgba(240,235,224,0.5)', fontSize: 9 }}>Collection · Ongoing</div>
          <div style={{ fontFamily: font.serif, fontStyle: 'italic', fontSize: 34, lineHeight: 1.05, marginTop: 10, color: '#F7F2E6' }}>
            {col.name}
          </div>
          <div style={{ display: 'flex', gap: 24, marginTop: 14, color: 'rgba(240,235,224,0.75)' }}>
            {[
              { val: String(col.artworks.length), label: 'Works' },
              { val: String(available.length).padStart(2, '0'), label: 'Available' },
              { val: '2020—', label: 'Years' },
            ].map((s) => (
              <div key={s.label}>
                <div style={{ fontFamily: font.sans, fontSize: 17, fontWeight: 400 }}>{s.val}</div>
                <div style={{ ...t.eyebrow, color: 'rgba(240,235,224,0.4)', fontSize: 9, marginTop: 2 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Scrollable body ── */}
      <div style={{ flex: 1, overflowY: 'auto' }}>

        {/* All works */}
        <SectionHead label={`Series · all works`} action="Grid view  ☷" />
        <ArtScroll>
          {col.artworks.map((art) => (
            <ArtTile key={art.id} artwork={art} onClick={() => navigate(`/artwork/${art.id}`)} />
          ))}
        </ArtScroll>

        {/* Available */}
        <SectionHead label={`Available · ${available.length}`} />
        {noneAvailable ? (
          <p style={{ padding: '0 20px 12px', ...t.caption, fontStyle: 'italic' }}>
            No works from this series are currently for sale — join the waitlist below.
          </p>
        ) : allAvail ? (
          <p style={{ padding: '0 20px 12px', ...t.caption }}>
            All {col.artworks.length} works in this series are available.
          </p>
        ) : (
          <ArtScroll>
            {available.map((art) => (
              <ArtTile key={art.id} artwork={art} onClick={() => navigate(`/artwork/${art.id}`)} />
            ))}
          </ArtScroll>
        )}

        {/* About the series */}
        <div style={{ padding: '24px 20px 0' }}>
          <span style={t.eyebrow}>About the series</span>
          <div style={{ marginTop: 14, display: 'grid', gridTemplateColumns: '130px 1fr', gap: 14 }}>
            <div style={{ background: color.bgSoft, aspectRatio: '1/1', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <WFVideoBlock width={130} height={130} label="▶" />
            </div>
            <div>
              <div style={{ ...t.editorial, fontSize: 15, lineHeight: 1.55, color: color.ink2 }}>
                {col.statement}
              </div>
              <div style={{ ...t.caption, marginTop: 10 }}>Oil on canvas · Ongoing</div>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6, marginTop: 12 }}>
            {col.artworks.slice(0, 4).map((art, i) => (
              <div key={i} style={{ aspectRatio: '1/1', background: color.bgSoft, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <img src={art.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            ))}
          </div>
        </div>

        {/* Waitlist CTA */}
        {noneAvailable && (
          <div style={{ padding: '20px 20px 0' }}>
            <button onClick={() => navigate('/negotiate/1')} style={{ ...btn, letterSpacing: '0.16em' }}>
              Join waitlist for this series
            </button>
          </div>
        )}

        <div style={{ height: 28 }} />
      </div>

      {/* ── Composer ── */}
      <div style={{ borderTop: `1px solid ${color.rule}`, padding: '10px 14px 14px', background: color.bg, display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{ width: 36, height: 36, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: color.ink3 }}>{Icons.plus}</span>
        <div onClick={() => navigate('/negotiate/1')} style={{ flex: 1, padding: '11px 16px', border: `1px solid ${color.rule}`, borderRadius: 999, fontSize: 13, color: color.ink4, background: color.bgElev, cursor: 'text' }}>
          Message Cesar Biojo…
        </div>
        <span style={{ width: 36, height: 36, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: color.ink, cursor: 'pointer' }}>{Icons.msg}</span>
      </div>
    </div>
  );
}
