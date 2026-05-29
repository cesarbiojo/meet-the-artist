import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { allArtworks } from '../data/artworks';
import { Icons } from '../icons';
import { color, font, t, btn, btnGhost, btnLine } from '../theme';

type Message = {
  sender: 'collector' | 'artist';
  text: string;
  type?: 'text' | 'offer';
  offerAmount?: string;
};

const initialMessages: Message[] = [
  { sender: 'collector', text: 'Hi! I love Susanna 2.0, II and VIII. Would you consider a bundle?' },
  { sender: 'artist', text: 'Absolutely, great taste! I can put together an offer for you.' },
  { sender: 'artist', type: 'offer', text: '', offerAmount: '€5,200' },
  { sender: 'collector', text: 'That sounds interesting — can I see a photo of the back of the canvas?' },
];

const dealArtworks = [
  allArtworks.find((a) => a.id === 's-02')!,
  allArtworks.find((a) => a.id === 's-08')!,
].filter(Boolean);

const OFFERED_PRICE = 5200;
const LISTED_PRICE  = dealArtworks.reduce((s, a) => s + (a.price ?? 0), 0);

// ── Deal summary card ──────────────────────────────────────────────────────

function DealCard({ onAddArtwork }: { onAddArtwork: () => void }) {
  const savings    = LISTED_PRICE - OFFERED_PRICE;
  const savingsPct = Math.round((savings / LISTED_PRICE) * 100);

  return (
    <div style={{ margin: '12px 14px', border: `1px solid ${color.rule}`, background: color.bgElev }}>
      {/* Artwork strip */}
      <div style={{ display: 'flex', borderBottom: `1px solid ${color.rule}`, overflowX: 'auto' }}>
        {dealArtworks.map((art) => (
          <div key={art.id} style={{ flexShrink: 0, width: 72 }}>
            <div style={{ width: 72, height: 72, background: color.bgSoft, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <img src={art.image} alt={art.title} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
            </div>
            <div style={{ padding: '4px 6px', fontFamily: font.serif, fontStyle: 'italic', fontSize: 9, color: color.ink2, overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>
              {art.title}
            </div>
          </div>
        ))}
        <div onClick={onAddArtwork}
          style={{ width: 72, flexShrink: 0, height: 72, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: color.ink4, border: `1px dashed ${color.rule}`, margin: 0 }}>
          <span style={{ fontSize: 20 }}>+</span>
        </div>
      </div>

      {/* Price breakdown */}
      <div style={{ padding: '10px 14px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
          <span style={{ ...t.caption }}>Listed value</span>
          <span style={{ fontFamily: font.sans, fontSize: 12, color: color.ink3, textDecoration: 'line-through' }}>€{LISTED_PRICE.toLocaleString('de-DE')}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <span style={{ ...t.caption, color: color.ink2 }}>Offered price</span>
          <span style={{ ...t.amount, fontSize: 16, color: color.ink }}>€{OFFERED_PRICE.toLocaleString('de-DE')}</span>
        </div>
        <div style={{ background: color.bgSoft, padding: '6px 10px', display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ ...t.caption, color: color.warn }}>You save</span>
          <span style={{ fontFamily: font.sans, fontSize: 11, fontWeight: 600, color: color.warn }}>€{savings.toLocaleString('de-DE')} ({savingsPct}%)</span>
        </div>
      </div>
    </div>
  );
}

// ── Offer bubble ───────────────────────────────────────────────────────────

function OfferBubble({ amount, fromArtist }: { amount: string; fromArtist: boolean }) {
  return (
    <div style={{
      alignSelf: fromArtist ? 'flex-start' : 'flex-end',
      border: `1px solid ${color.warn}`,
      background: color.bgElev,
      padding: '12px 16px', maxWidth: '75%',
    }}>
      <div style={{ ...t.eyebrow, fontSize: 9, color: color.warn, marginBottom: 4 }}>
        {fromArtist ? 'Artist offer' : 'Collector offer'}
      </div>
      <div style={{ ...t.amount, fontSize: 22, color: color.ink }}>{amount}</div>
      <div style={{ ...t.caption, marginTop: 4 }}>Expires in 24h</div>
    </div>
  );
}

// ── Reaction buttons ───────────────────────────────────────────────────────

function Reactions({ isArtist, onAccept, onCounter }: { isArtist: boolean; onAccept: () => void; onCounter: () => void }) {
  const acceptLabel  = isArtist ? "It's yours" : "Accept offer";
  const declineLabel = isArtist ? "Decline"    : "Maybe later";
  return (
    <div style={{ margin: '4px 14px 8px', border: `1px solid ${color.rule}`, background: color.bgElev, padding: '12px 12px 14px' }}>
      <div style={{ ...t.eyebrow, fontSize: 9, color: color.ink3, textAlign: 'center', marginBottom: 10 }}>
        Respond to offer of €5,200
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        <button onClick={onAccept}  style={{ ...btn }}>          {acceptLabel}</button>
        <button onClick={onCounter} style={{ ...btnGhost }}>     Make counteroffer</button>
        <button style={{ ...btnLine, gridColumn: '1/-1' }}>      {declineLabel}</button>
      </div>
      <div style={{ ...t.caption, textAlign: 'center', marginTop: 8 }}>Offer expires in 23h 41m</div>
    </div>
  );
}

// ── Counteroffer sheet ─────────────────────────────────────────────────────

function CounterSheet({ onClose }: { onClose: () => void }) {
  const [val, setVal] = useState('');
  return (
    <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.35)', display: 'flex', alignItems: 'flex-end', zIndex: 50 }} onClick={onClose}>
      <div style={{ background: color.bgElev, width: '100%', padding: '24px 20px 32px' }} onClick={(e) => e.stopPropagation()}>
        <div style={{ width: 32, height: 2, background: color.rule, margin: '0 auto 20px' }} />
        <div style={{ fontFamily: font.serif, fontStyle: 'italic', fontSize: 22, marginBottom: 4, color: color.ink }}>Send a counteroffer</div>
        <div style={{ ...t.caption, marginBottom: 18 }}>Current offer: €5,200 · Listed: €{LISTED_PRICE.toLocaleString('de-DE')}</div>
        <input
          value={val} onChange={(e) => setVal(e.target.value)}
          placeholder="Your price, e.g. €4,800"
          style={{ width: '100%', border: `1px solid ${color.rule}`, background: color.bg, padding: '12px 14px', fontFamily: font.sans, fontSize: 13, color: color.ink, outline: 'none', boxSizing: 'border-box', marginBottom: 10 }}
        />
        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={onClose} style={{ ...btnLine, flex: 1 }}>Cancel</button>
          <button onClick={onClose} style={{ ...btn, flex: 2 }}>Send counteroffer</button>
        </div>
      </div>
    </div>
  );
}

// ── Add artwork sheet ──────────────────────────────────────────────────────

function AddArtworkSheet({ onClose }: { onClose: () => void }) {
  const [selected, setSelected] = useState<string[]>(['s-02', 's-08']);
  const toggle = (id: string) => setSelected((s) => s.includes(id) ? s.filter((x) => x !== id) : [...s, id]);

  return (
    <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.35)', display: 'flex', alignItems: 'flex-end', zIndex: 50 }} onClick={onClose}>
      <div style={{ background: color.bgElev, width: '100%', maxHeight: '80%', display: 'flex', flexDirection: 'column' }} onClick={(e) => e.stopPropagation()}>
        <div style={{ padding: '20px 20px 14px', borderBottom: `1px solid ${color.rule}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontFamily: font.serif, fontStyle: 'italic', fontSize: 20, color: color.ink }}>Add to negotiation</div>
          <span onClick={onClose} style={{ cursor: 'pointer', color: color.ink3 }}>{Icons.plus}</span>
        </div>
        <div style={{ overflowY: 'auto', padding: '12px 16px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
          {allArtworks.filter((a) => a.available).map((art) => {
            const sel = selected.includes(art.id);
            return (
              <div key={art.id} onClick={() => toggle(art.id)} style={{ cursor: 'pointer', outline: sel ? `2px solid ${color.ink}` : `1px solid ${color.rule}` }}>
                <div style={{ aspectRatio: '1/1', background: color.bgSoft, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                  <img src={art.image} alt={art.title} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
                  {sel && <div style={{ position: 'absolute', top: 4, right: 4, width: 16, height: 16, background: color.ink, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ color: '#fff', fontSize: 10 }}>✓</span>
                  </div>}
                </div>
                <div style={{ padding: '4px 6px 6px' }}>
                  <div style={{ fontFamily: font.serif, fontStyle: 'italic', fontSize: 10, color: color.ink, overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>{art.title}</div>
                  <div style={{ fontFamily: font.sans, fontSize: 9, color: color.ink3 }}>€{art.price?.toLocaleString('de-DE')}</div>
                </div>
              </div>
            );
          })}
        </div>
        <div style={{ padding: '12px 16px', borderTop: `1px solid ${color.rule}` }}>
          <button onClick={onClose} style={{ ...btn }}>Add {selected.length} work{selected.length !== 1 ? 's' : ''} to deal</button>
        </div>
      </div>
    </div>
  );
}

// ── Main ───────────────────────────────────────────────────────────────────

export function NegotiationInterface() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const isArtist = params.get('view') === 'artist';
  const [messages] = useState<Message[]>(initialMessages);
  const [showCounter, setShowCounter] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [inputText, setInputText] = useState('');

  const chips = ['I love it!', 'Can I see more?', 'Need photos', 'Shipping info?'];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: color.bg, position: 'relative' }}>

      {/* ── Header ── */}
      <div style={{ background: color.bgDark, color: '#F0EBE0', position: 'sticky', top: 0, zIndex: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px 14px' }}>
          <span onClick={() => navigate(-1)} style={{ color: '#F0EBE0', cursor: 'pointer' }}>{Icons.back}</span>
          <div style={{ width: 36, height: 36, borderRadius: '50%', background: color.ruleDark, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <span style={{ fontFamily: font.sans, fontSize: 11, fontWeight: 600, letterSpacing: '0.06em', color: '#F0EBE0', textTransform: 'uppercase' }}>
              {isArtist ? 'MS' : 'CB'}
            </span>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: font.sans, fontWeight: 600, fontSize: 13, color: '#F0EBE0', lineHeight: 1.2 }}>
              {isArtist ? 'Maria Santos' : 'Cesar Biojo'}
            </div>
            <div style={{ fontFamily: font.sans, fontSize: 10, color: 'rgba(240,235,224,0.5)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              Negotiating
            </div>
          </div>
          <button style={{ background: 'none', border: `1px solid rgba(240,235,224,0.3)`, color: 'rgba(240,235,224,0.8)', padding: '5px 10px', fontFamily: font.sans, fontSize: 9, letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'pointer' }}>
            Deal
          </button>
        </div>
      </div>

      {/* ── Scrollable content ── */}
      <div style={{ flex: 1, overflowY: 'auto', background: color.bgSoft }}>

        <DealCard onAddArtwork={() => setShowAdd(true)} />

        {/* Messages */}
        <div style={{ padding: '4px 14px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          {messages.map((msg, i) => {
            const isMe = (isArtist && msg.sender === 'artist') || (!isArtist && msg.sender === 'collector');
            if (msg.type === 'offer') {
              return <OfferBubble key={i} amount={msg.offerAmount!} fromArtist={msg.sender === 'artist'} />;
            }
            return (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: isMe ? 'flex-end' : 'flex-start' }}>
                <div style={{
                  background: isMe ? color.bgElev : '#FFFFFF',
                  border: `1px solid ${color.rule}`,
                  padding: '9px 13px', maxWidth: '78%',
                  fontFamily: font.sans, fontSize: 13, color: color.ink, lineHeight: 1.5,
                }}>
                  {msg.text}
                </div>
                <div style={{ ...t.caption, marginTop: 3 }}>{msg.sender} · 2:41 PM</div>
              </div>
            );
          })}
        </div>

        {/* Reactions */}
        <Reactions
          isArtist={isArtist}
          onAccept={() => navigate('/buy-confirm')}
          onCounter={() => setShowCounter(true)}
        />

        <div style={{ height: 8 }} />
      </div>

      {/* ── Input bar ── */}
      <div style={{ borderTop: `1px solid ${color.rule}`, background: color.bg, padding: '8px 10px 10px' }}>
        <div style={{ display: 'flex', gap: 6, overflowX: 'auto', scrollbarWidth: 'none', marginBottom: 7 }}>
          {chips.map((chip) => (
            <button key={chip} onClick={() => setInputText(chip)}
              style={{ background: color.bgElev, border: `1px solid ${color.rule}`, borderRadius: 999, padding: '4px 10px', fontFamily: font.sans, fontSize: 10, color: color.ink2, cursor: 'pointer', whiteSpace: 'nowrap', flexShrink: 0 }}>
              {chip}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span onClick={() => setShowAdd(true)} style={{ width: 36, height: 36, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: color.ink3, cursor: 'pointer' }}>{Icons.plus}</span>
          <div style={{ flex: 1, padding: '10px 16px', border: `1px solid ${color.rule}`, borderRadius: 999, fontSize: 13, color: inputText ? color.ink : color.ink4, background: color.bgElev }}>
            {inputText || 'Send a message…'}
          </div>
          <span style={{ width: 36, height: 36, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: color.ink, cursor: 'pointer' }}>{Icons.send}</span>
        </div>
      </div>

      {showCounter && <CounterSheet onClose={() => setShowCounter(false)} />}
      {showAdd     && <AddArtworkSheet onClose={() => setShowAdd(false)} />}
    </div>
  );
}
