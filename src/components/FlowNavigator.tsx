import { useNavigate, useLocation } from 'react-router-dom';

const flows = {
  Visitor: [
    { name: 'Artist Page', path: '/artist' },
    { name: 'Collection', path: '/collection/0' },
    { name: 'Artwork Detail', path: '/artwork/1' },
    { name: 'Login', path: '/login' },
  ],
  Collector: [
    { name: 'Artist Page', path: '/artist' },
    { name: 'Cart', path: '/cart' },
    { name: 'Negotiate', path: '/negotiate/1' },
    { name: 'Buy Confirm', path: '/buy-confirm' },
    { name: 'Dashboard', path: '/dashboard' },
  ],
  Artist: [
    { name: 'Studio Dashboard', path: '/artist-dashboard' },
    { name: 'Artist Page', path: '/artist?view=artist' },
    { name: 'Add Artwork', path: '/add-artwork' },
    { name: 'Negotiate (Artist)', path: '/negotiate/1?view=artist' },
    { name: 'Conversations', path: '/conversations' },
  ],
};

const flowColors: Record<string, string> = {
  Visitor: '#6366f1',
  Collector: '#0066FF',
  Artist: '#059669',
};

export function FlowNavigator() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div style={{
      position: 'sticky', top: 0, zIndex: 100,
      background: '#111827', borderBottom: '1px solid #1f2937',
      padding: '8px 12px', overflowX: 'auto',
    }}>
      <div style={{ display: 'flex', gap: 20, alignItems: 'flex-start', minWidth: 'max-content' }}>
        {Object.entries(flows).map(([flowName, screens]) => (
          <div key={flowName} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <span style={{ fontFamily: 'monospace', fontSize: 9, color: flowColors[flowName], textTransform: 'uppercase', letterSpacing: 1, fontWeight: 'bold' }}>
              {flowName} Flow
            </span>
            <div style={{ display: 'flex', gap: 4 }}>
              {screens.map((screen) => {
                const isActive = location.pathname === screen.path.split('?')[0];
                return (
                  <button
                    key={screen.path}
                    onClick={() => navigate(screen.path)}
                    style={{
                      background: isActive ? flowColors[flowName] : 'transparent',
                      color: isActive ? 'white' : '#9ca3af',
                      border: `1px solid ${isActive ? flowColors[flowName] : '#374151'}`,
                      padding: '3px 8px', borderRadius: 4,
                      fontFamily: 'monospace', fontSize: 10,
                      cursor: 'pointer', whiteSpace: 'nowrap',
                    }}
                  >
                    {screen.name}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginLeft: 12, borderLeft: '1px solid #374151', paddingLeft: 12 }}>
          <span style={{ fontFamily: 'monospace', fontSize: 9, color: '#6b7280', textTransform: 'uppercase', letterSpacing: 1 }}>Viewport</span>
          <span style={{ fontFamily: 'monospace', fontSize: 10, color: '#0066FF', border: '1px solid #0066FF', padding: '3px 8px', borderRadius: 4 }}>📱 Mobile (375px)</span>
        </div>
      </div>
    </div>
  );
}
