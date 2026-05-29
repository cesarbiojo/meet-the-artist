import { useNavigate } from 'react-router-dom';
import { allArtworks } from '../data/artworks';
import { Icons } from '../icons';
import { color, font, t, btn, btnLine } from '../theme';

const orderItems = [
  allArtworks.find((a) => a.id === 's-02')!,
  allArtworks.find((a) => a.id === 's-08')!,
].filter(Boolean);

const SHIPPING = 180;

export function BuyConfirm() {
  const navigate = useNavigate();

  const subtotal = orderItems.reduce((s, a) => s + (a.price ?? 0), 0);
  const total    = subtotal + SHIPPING;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100%', background: color.bg }}>

      {/* Header */}
      <div style={{ background: color.bgDark, color: '#F0EBE0', position: 'sticky', top: 0, zIndex: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px 14px' }}>
          <span onClick={() => navigate(-1)} style={{ color: '#F0EBE0', cursor: 'pointer' }}>{Icons.back}</span>
          <span style={{ ...t.display, fontSize: 13, letterSpacing: '0.16em', color: '#F0EBE0' }}>Order Summary</span>
          <span style={{ width: 18 }} />
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto' }}>

        {/* Items */}
        <div style={{ padding: '18px 20px 0' }}>
          <div style={{ ...t.eyebrow, marginBottom: 12 }}>Items ({orderItems.length})</div>
          {orderItems.map((art) => (
            <div key={art.id} style={{ display: 'flex', gap: 14, marginBottom: 16 }}>
              <div style={{ width: 70, height: 80, background: color.bgSoft, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <img src={art.image} alt={art.title} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: font.serif, fontStyle: 'italic', fontSize: 15, color: color.ink, lineHeight: 1.2 }}>{art.title}</div>
                <div style={{ ...t.caption, marginTop: 4 }}>{art.dimensions} · {art.medium} · {art.year}</div>
                <div style={{ ...t.amount, fontSize: 16, color: color.ink, marginTop: 6 }}>€{art.price?.toLocaleString('de-DE')}</div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ height: 1, background: color.rule, margin: '6px 20px' }} />

        {/* Delivery */}
        <div style={{ padding: '16px 20px 0' }}>
          <div style={{ ...t.eyebrow, marginBottom: 10 }}>Delivery address</div>
          <div style={{ border: `1px dashed ${color.rule}`, padding: '14px 16px', color: color.ink4, fontFamily: font.sans, fontSize: 13, cursor: 'pointer' }}>
            + Add delivery address
          </div>
        </div>

        {/* Payment */}
        <div style={{ padding: '16px 20px 0' }}>
          <div style={{ ...t.eyebrow, marginBottom: 10 }}>Payment</div>
          <div style={{ border: `1px dashed ${color.rule}`, padding: '14px 16px', color: color.ink4, fontFamily: font.sans, fontSize: 13, cursor: 'pointer' }}>
            + Add payment method
          </div>
        </div>

        <div style={{ height: 1, background: color.rule, margin: '20px 20px 0' }} />

        {/* Summary */}
        <div style={{ padding: '18px 20px 0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ ...t.caption, color: color.ink2 }}>Subtotal</span>
            <span style={{ fontFamily: font.sans, fontSize: 13, color: color.ink }}>€{subtotal.toLocaleString('de-DE')}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ ...t.caption, color: color.ink2 }}>Shipping & handling</span>
            <span style={{ fontFamily: font.sans, fontSize: 13, color: color.ink }}>€{SHIPPING}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
            <span style={{ ...t.caption, color: color.ink2 }}>Insurance</span>
            <span style={{ fontFamily: font.sans, fontSize: 13, color: '#166534' }}>Included</span>
          </div>
          <div style={{ height: 1, background: color.rule, marginBottom: 12 }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <span style={{ fontFamily: font.sans, fontWeight: 600, fontSize: 14, color: color.ink }}>Total</span>
            <span style={{ ...t.amount, fontSize: 22, color: color.ink }}>€{total.toLocaleString('de-DE')}</span>
          </div>
          <div style={{ ...t.caption, marginTop: 4 }}>VAT included where applicable</div>
        </div>

        {/* CTA */}
        <div style={{ padding: '24px 20px 0' }}>
          <button onClick={() => navigate('/artist')} style={{ ...btn, marginBottom: 10 }}>
            Confirm purchase
          </button>
          <button onClick={() => navigate(-1)} style={{ ...btnLine }}>
            Back to cart
          </button>
        </div>

        {/* Trust */}
        <div style={{ padding: '16px 20px 28px', display: 'flex', flexDirection: 'column', gap: 4, alignItems: 'center' }}>
          <div style={{ ...t.caption, display: 'flex', gap: 6, alignItems: 'center' }}>
            <span style={{ display: 'inline-flex', color: color.ink3 }}>{Icons.shield}</span>
            Secure checkout · SSL encrypted
          </div>
          <div style={{ ...t.caption }}>30-day return policy · Certificate of authenticity</div>
        </div>
      </div>
    </div>
  );
}
