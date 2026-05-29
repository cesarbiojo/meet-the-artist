import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { allArtworks } from '../data/artworks';
import { Icons } from '../icons';
import { color, font, t, btn, btnGhost, btnLine } from '../theme';

const initialCartIds = ['s-02', 's-08', 'svtp-22'];

export function CartDrawer() {
  const navigate = useNavigate();
  const [cartIds, setCartIds] = useState(initialCartIds);

  const items   = cartIds.map((id) => allArtworks.find((a) => a.id === id)).filter(Boolean) as typeof allArtworks;
  const total   = items.reduce((s, a) => s + (a.price ?? 0), 0);
  const remove  = (id: string) => setCartIds((ids) => ids.filter((x) => x !== id));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100%', background: color.bg }}>

      {/* Header */}
      <div style={{ background: color.bgDark, color: '#F0EBE0', position: 'sticky', top: 0, zIndex: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px 14px' }}>
          <span onClick={() => navigate(-1)} style={{ color: '#F0EBE0', cursor: 'pointer' }}>{Icons.back}</span>
          <span style={{ ...t.display, fontSize: 13, letterSpacing: '0.16em', color: '#F0EBE0' }}>
            Cart · {items.length}
          </span>
          <span style={{ width: 18 }} />
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto' }}>

        {/* Items */}
        <div style={{ padding: '16px 20px 0', display: 'flex', flexDirection: 'column', gap: 0 }}>
          {items.map((art, i) => (
            <div key={art.id}>
              <div style={{ display: 'flex', gap: 14, paddingBottom: 16 }}>
                <div style={{ width: 72, height: 80, background: color.bgSoft, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <img src={art.image} alt={art.title} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: font.serif, fontStyle: 'italic', fontSize: 15, color: color.ink, lineHeight: 1.2 }}>{art.title}</div>
                  <div style={{ ...t.caption, marginTop: 4 }}>{art.dimensions} · {art.medium}</div>
                  <div style={{ ...t.amount, fontSize: 16, color: color.ink, marginTop: 6 }}>€{art.price?.toLocaleString('de-DE')}</div>
                </div>
                <span onClick={() => remove(art.id)} style={{ color: color.ink4, cursor: 'pointer', flexShrink: 0, padding: 2 }}>{Icons.plus}</span>
              </div>
              {i < items.length - 1 && <div style={{ height: 1, background: color.rule, marginBottom: 16 }} />}
            </div>
          ))}
        </div>

        {items.length === 0 && (
          <div style={{ padding: '60px 20px', textAlign: 'center', fontFamily: font.serif, fontStyle: 'italic', fontSize: 20, color: color.ink3 }}>
            Your cart is empty
          </div>
        )}

        <div style={{ height: 1, background: color.rule, margin: '4px 20px 0' }} />

        {/* Summary */}
        <div style={{ padding: '16px 20px 0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ ...t.caption, color: color.ink2 }}>Subtotal</span>
            <span style={{ fontFamily: font.sans, fontSize: 13, color: color.ink }}>€{total.toLocaleString('de-DE')}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
            <span style={{ ...t.caption, color: color.ink2 }}>Shipping</span>
            <span style={{ ...t.caption }}>Calculated at checkout</span>
          </div>
          <div style={{ height: 1, background: color.rule, marginBottom: 12 }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <span style={{ fontFamily: font.sans, fontWeight: 600, fontSize: 14, color: color.ink }}>Total</span>
            <span style={{ ...t.amount, fontSize: 22, color: color.ink }}>€{total.toLocaleString('de-DE')}</span>
          </div>
          <div style={{ ...t.caption, marginTop: 4 }}>VAT included where applicable</div>
        </div>

        {/* CTAs */}
        <div style={{ padding: '22px 20px 0', display: 'flex', flexDirection: 'column', gap: 10 }}>
          <button onClick={() => navigate('/buy-confirm')} style={{ ...btn }}>
            Buy now
          </button>
          <button onClick={() => navigate('/negotiate/1')} style={{ ...btnGhost }}>
            Make an offer / Negotiate
          </button>
          <button onClick={() => navigate('/artist')} style={{ ...btnLine }}>
            Continue browsing
          </button>
        </div>

        <div style={{ height: 28 }} />
      </div>
    </div>
  );
}
