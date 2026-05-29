import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { allArtworks, getArtwork, collections } from '../data/artworks';
import { Icons } from '../icons';
import { color, font, t, btn, btnGhost, btnLine } from '../theme';

export function ArtworkDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const artwork = getArtwork(id ?? '') ?? allArtworks[0];

  const [activeThumb, setActiveThumb] = useState(0);
  const [showLogin, setShowLogin] = useState(false);

  const col = collections.find((c) => c.id === artwork.collectionId);
  const siblings = allArtworks.filter((a) => a.collectionId === artwork.collectionId);
  const thumbs = [artwork, ...siblings.filter((a) => a.id !== artwork.id)].slice(0, 5);

  const seriesNum = col?.artworks.findIndex((a) => a.id === artwork.id) ?? 0;
  const eyebrow = col ? `${col.name} · No. ${['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV','XV','XVI','XVII','XVIII','XIX','XX','XXI','XXII','XXIII','XXIV'][seriesNum] ?? seriesNum + 1}` : '';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100%', background: color.bg, position: 'relative' }}>

      {/* ── Dark header ── */}
      <div style={{ background: color.bgDark, color: '#F0EBE0', position: 'sticky', top: 0, zIndex: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px 14px' }}>
          <span onClick={() => navigate(-1)} style={{ color: '#F0EBE0', cursor: 'pointer' }}>{Icons.back}</span>
          <span style={{ ...t.display, fontSize: 13, letterSpacing: '0.16em', color: '#F0EBE0' }}>Cesar Biojo</span>
          <span style={{ color: '#F0EBE0', cursor: 'pointer' }}>{Icons.share}</span>
        </div>
      </div>

      {/* ── Scrollable content ── */}
      <div style={{ flex: 1, overflowY: 'auto' }}>

        {/* Hero image — no border/frame */}
        <div style={{ padding: '20px 20px 0', background: color.bg }}>
          <div style={{ background: color.bgSoft, display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 300 }}>
            <img
              src={thumbs[activeThumb]?.image ?? artwork.image}
              alt={artwork.title}
              style={{ maxWidth: '100%', maxHeight: 340, objectFit: 'contain', display: 'block' }}
            />
          </div>
        </div>

        {/* Thumbnail strip */}
        {thumbs.length > 1 && (
          <div style={{ padding: '12px 20px 0', display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 6 }}>
            {thumbs.map((t_, i) => (
              <div key={t_.id} onClick={() => setActiveThumb(i)} style={{ aspectRatio: '1/1', background: color.bgSoft, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', opacity: i === activeThumb ? 1 : 0.5, outline: i === activeThumb ? `1.5px solid ${color.ink}` : 'none' }}>
                <img src={t_.image} alt="" style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
              </div>
            ))}
          </div>
        )}

        {/* ── Caption ── */}
        <div style={{ padding: '22px 20px 0' }}>
          {eyebrow && <div style={t.eyebrow}>{eyebrow}</div>}
          <div style={{ fontFamily: font.serif, fontStyle: 'italic', fontSize: 30, lineHeight: 1.05, marginTop: 8, color: color.ink }}>
            {artwork.title}
          </div>
          <div style={{ ...t.caption, marginTop: 8 }}>
            {artwork.year} · {artwork.medium} · {artwork.dimensions} · Unique
          </div>
        </div>

        {/* Hairline rule */}
        <div style={{ height: 1, background: color.rule, margin: '20px 20px 0' }} />

        {/* Price / CTA */}
        <div style={{ padding: '18px 20px 0' }}>
          {artwork.available && artwork.price ? (
            <>
              <div style={{ ...t.eyebrow, color: color.ink3, marginBottom: 4 }}>Available for purchase</div>
              <div style={{ ...t.amount, fontSize: 24, color: color.ink }}>
                €{artwork.price.toLocaleString('de-DE')}
              </div>
              <div style={{ display: 'flex', gap: 10, marginTop: 18 }}>
                <button onClick={() => setShowLogin(true)} style={{ ...btn, flex: 1 }}>Purchase</button>
                <button onClick={() => navigate('/negotiate/1')} style={{ ...btnGhost, flex: 1 }}>Make an offer</button>
              </div>
            </>
          ) : (
            <>
              <div style={{ ...t.eyebrow, color: color.ink3 }}>Not currently for sale</div>
              <div style={{ ...t.amount, fontSize: 18, marginTop: 4, color: color.ink3 }}>—</div>
            </>
          )}

          {/* Art actions */}
          <div style={{ display: 'flex', gap: 22, color: color.ink2, marginTop: 18, marginBottom: 18 }}>
            {Icons.arrowUp}{Icons.star}{Icons.heart}
          </div>

          {/* Certificate / shipping */}
          <div style={{ ...t.caption, display: 'flex', gap: 8, alignItems: 'flex-start' }}>
            <span style={{ display: 'inline-flex', width: 14, height: 14, flexShrink: 0, marginTop: 1, color: color.ink3 }}>{Icons.shield}</span>
            Includes Certificate of Authenticity · Insured shipping · 5–7 business days
          </div>
        </div>

        {/* Hairline rule */}
        <div style={{ height: 1, background: color.rule, margin: '22px 20px 0' }} />

        {/* About the work */}
        <div style={{ padding: '18px 20px 0' }}>
          <span style={t.eyebrow}>About the work</span>
          <div style={{ ...t.editorial, fontSize: 16, marginTop: 12, color: color.ink2, lineHeight: 1.6 }}>
            "Context, inspiration, and the relationship of this work to the broader practice — the artist's statement for this specific piece."
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 14 }}>
            {['Oil', 'Figurative', String(artwork.year), 'Unique', artwork.dimensions].map((tag) => (
              <span key={tag} style={{ display: 'inline-flex', alignItems: 'center', padding: '6px 10px', border: `1px solid ${color.rule}`, fontFamily: font.sans, fontSize: 11, letterSpacing: '0.06em', color: color.ink2 }}>
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Hairline rule */}
        <div style={{ height: 1, background: color.rule, margin: '22px 20px 0' }} />

        {/* Artist card */}
        <div style={{ padding: '18px 20px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <div style={{ width: 42, height: 42, borderRadius: '50%', background: color.bgSoft, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <span style={{ fontFamily: font.sans, fontWeight: 600, fontSize: 13, letterSpacing: '0.06em', color: color.ink3, textTransform: 'uppercase' }}>CB</span>
            </div>
            <div>
              <div style={{ ...t.name, fontSize: 15 }}>Cesar Biojo</div>
              <div style={{ ...t.caption, marginTop: 2 }}>Paris, France</div>
            </div>
          </div>
          <button onClick={() => navigate('/artist')} style={{ ...btnLine, width: 'auto', padding: '10px 14px', fontSize: 10, letterSpacing: '0.18em' }}>
            View page
          </button>
        </div>

        <div style={{ height: 28 }} />
      </div>

      {/* ── Composer ── */}
      <div style={{ borderTop: `1px solid ${color.rule}`, padding: '10px 14px 14px', background: color.bg, display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{ width: 36, height: 36, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: color.ink3 }}>{Icons.plus}</span>
        <div onClick={() => navigate('/negotiate/1')} style={{ flex: 1, padding: '11px 16px', border: `1px solid ${color.rule}`, borderRadius: 999, fontSize: 13, color: color.ink4, background: color.bgElev, cursor: 'text' }}>
          Ask about this work…
        </div>
        <span style={{ width: 36, height: 36, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: color.ink, cursor: 'pointer' }}>{Icons.msg}</span>
      </div>

      {/* ── Login sheet ── */}
      {showLogin && (
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.35)', display: 'flex', alignItems: 'flex-end', zIndex: 50 }} onClick={() => setShowLogin(false)}>
          <div style={{ background: color.bgElev, width: '100%', padding: '24px 20px 32px' }} onClick={(e) => e.stopPropagation()}>
            <div style={{ width: 32, height: 2, background: color.rule, margin: '0 auto 20px' }} />
            <div style={{ fontFamily: font.serif, fontStyle: 'italic', fontSize: 22, marginBottom: 6 }}>Sign in to purchase</div>
            <div style={{ ...t.caption, marginBottom: 20, lineHeight: 1.6 }}>Create an account to buy, save favourites and track your orders.</div>
            <button style={{ ...btn, marginBottom: 10 }}>Continue with Google</button>
            <button style={{ ...btn, marginBottom: 16 }}>Continue with Apple</button>
            <button onClick={() => setShowLogin(false)} style={{ width: '100%', background: 'none', border: 'none', fontFamily: font.sans, fontSize: 12, color: color.ink3, cursor: 'pointer', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}
