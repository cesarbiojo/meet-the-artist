import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { allArtworks } from '../data/artworks';
import { Icons } from '../icons';
import { color, font, t } from '../theme';

type ConvStatus = 'active' | 'waiting' | 'closed';
type FilterTab  = 'all' | 'active' | 'waiting' | 'closed';

const artworkById = (id: string) => allArtworks.find((a) => a.id === id);

const conversations = [
  {
    id: 1, name: 'Maria Santos',
    preview: 'Let me think about the counteroffer…', time: '2:41 PM', unread: 2,
    status: 'active' as ConvStatus,
    artworkIds: ['svtp-23', 'svtp-24'], offer: '€6,500',
  },
  {
    id: 2, name: 'James Whitfield',
    preview: 'Can you send more photos of the back?', time: '11:05 AM', unread: 1,
    status: 'waiting' as ConvStatus,
    artworkIds: ['s-08'], offer: '€3,000',
  },
  {
    id: 3, name: 'Galerie Lumière',
    preview: 'We represent several collectors who…', time: 'Yesterday', unread: 0,
    status: 'active' as ConvStatus,
    artworkIds: ['svtp-19', 'svtp-20', 'svtp-21'], offer: '€6,200',
  },
  {
    id: 4, name: 'Ana Kovač',
    preview: 'Thank you! Confirmed ✓', time: 'Mon', unread: 0,
    status: 'closed' as ConvStatus,
    artworkIds: ['s-10'], offer: '€3,800',
  },
  {
    id: 5, name: 'Thomas Berg',
    preview: 'Is this work still available?', time: 'Mon', unread: 3,
    status: 'active' as ConvStatus,
    artworkIds: ['svtp-22'], offer: null,
  },
  {
    id: 6, name: 'Sofia Andrade',
    preview: 'I\'d love to arrange a studio visit', time: 'Sun', unread: 0,
    status: 'waiting' as ConvStatus,
    artworkIds: [], offer: null,
  },
];

const statusLabel: Record<ConvStatus, string> = {
  active:  'Active',
  waiting: 'Waiting',
  closed:  'Closed',
};

export function ConversationsPage() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<FilterTab>('all');

  const filtered    = conversations.filter((c) => filter === 'all' || c.status === filter);
  const totalUnread = conversations.reduce((s, c) => s + c.unread, 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100%', background: color.bg }}>

      {/* ── Header ── */}
      <div style={{ background: color.bgDark, color: '#F0EBE0', position: 'sticky', top: 0, zIndex: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px 14px' }}>
          <span onClick={() => navigate(-1)} style={{ color: '#F0EBE0', cursor: 'pointer' }}>{Icons.back}</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ ...t.display, fontSize: 13, letterSpacing: '0.16em', color: '#F0EBE0' }}>Conversations</span>
            {totalUnread > 0 && (
              <span style={{ background: color.warn, color: '#fff', borderRadius: '50%', width: 16, height: 16, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: font.sans, fontSize: 9, fontWeight: 700 }}>
                {totalUnread}
              </span>
            )}
          </div>
          <span style={{ color: '#F0EBE0', cursor: 'pointer' }}>{Icons.edit}</span>
        </div>
      </div>

      {/* ── Filter tabs ── */}
      <div style={{ background: color.bgElev, display: 'flex', borderBottom: `1px solid ${color.rule}`, position: 'sticky', top: 50, zIndex: 10 }}>
        {(['all', 'active', 'waiting', 'closed'] as FilterTab[]).map((f) => (
          <button key={f} onClick={() => setFilter(f)}
            style={{
              flex: 1, padding: '11px 4px', background: 'none', border: 'none',
              borderBottom: filter === f ? `2px solid ${color.ink}` : '2px solid transparent',
              fontFamily: font.sans, fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase',
              color: filter === f ? color.ink : color.ink3, fontWeight: filter === f ? 600 : 400,
              cursor: 'pointer',
            }}>
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* ── List ── */}
      <div style={{ flex: 1, overflowY: 'auto', background: color.bgElev }}>
        {filtered.map((conv) => {
          const artworks = conv.artworkIds.map(artworkById).filter(Boolean) as typeof allArtworks;
          const initials = conv.name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase();
          return (
            <div key={conv.id} onClick={() => navigate('/negotiate/1')}
              style={{ display: 'flex', alignItems: 'flex-start', gap: 12, padding: '14px 16px', borderBottom: `1px solid ${color.rule2}`, cursor: 'pointer', background: conv.unread > 0 ? color.bg : color.bgElev }}>

              {/* Avatar */}
              <div style={{ position: 'relative', flexShrink: 0 }}>
                <div style={{ width: 44, height: 44, borderRadius: '50%', background: color.bgSoft, border: `1px solid ${color.rule}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ fontFamily: font.sans, fontWeight: 600, fontSize: 12, letterSpacing: '0.04em', color: color.ink3 }}>{initials}</span>
                </div>
                {conv.unread > 0 && (
                  <div style={{ position: 'absolute', top: -2, right: -2, background: color.warn, color: '#fff', borderRadius: '50%', width: 16, height: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: font.sans, fontSize: 9, fontWeight: 700, border: `2px solid ${color.bgElev}` }}>
                    {conv.unread}
                  </div>
                )}
              </div>

              {/* Content */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 2 }}>
                  <span style={{ fontFamily: font.sans, fontSize: 13, fontWeight: conv.unread > 0 ? 700 : 500, color: color.ink }}>
                    {conv.name}
                  </span>
                  <span style={{ ...t.caption, flexShrink: 0 }}>{conv.time}</span>
                </div>

                <div style={{ fontFamily: font.sans, fontSize: 12, color: color.ink3, overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis', marginBottom: 7 }}>
                  {conv.preview}
                </div>

                {/* Artwork thumbnails + status row */}
                <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                  {artworks.slice(0, 3).map((art) => (
                    <div key={art.id} style={{ width: 28, height: 28, background: color.bgSoft, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <img src={art.image} alt="" style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
                    </div>
                  ))}
                  {conv.artworkIds.length > 3 && (
                    <span style={{ ...t.caption }}>+{conv.artworkIds.length - 3}</span>
                  )}
                  {conv.offer && (
                    <span style={{ fontFamily: font.sans, fontSize: 11, fontWeight: 600, color: color.warn, marginLeft: 2 }}>
                      {conv.offer}
                    </span>
                  )}
                  <span style={{ marginLeft: 'auto', ...t.eyebrow, fontSize: 8,
                    color: conv.status === 'active' ? '#166534' : conv.status === 'waiting' ? color.warn : color.ink4,
                    background: conv.status === 'active' ? '#dcfce7' : conv.status === 'waiting' ? '#fef3c7' : color.bgSoft,
                    padding: '2px 7px',
                  }}>
                    {statusLabel[conv.status]}
                  </span>
                </div>
              </div>
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div style={{ padding: '60px 20px', textAlign: 'center', fontFamily: font.serif, fontStyle: 'italic', fontSize: 18, color: color.ink3 }}>
            No {filter} conversations
          </div>
        )}

        <div style={{ height: 16 }} />
      </div>
    </div>
  );
}
