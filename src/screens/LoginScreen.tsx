import { useNavigate } from 'react-router-dom';
import { Icons } from '../icons';
import { color, font, t, btn } from '../theme';

export function LoginScreen() {
  const navigate = useNavigate();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100%', background: color.bg }}>

      {/* Header */}
      <div style={{ background: color.bgDark, color: '#F0EBE0', position: 'sticky', top: 0, zIndex: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px 14px' }}>
          <span onClick={() => navigate(-1)} style={{ color: '#F0EBE0', cursor: 'pointer' }}>{Icons.back}</span>
          <span style={{ ...t.display, fontSize: 13, letterSpacing: '0.16em', color: '#F0EBE0' }}>Cesar Biojo</span>
          <span style={{ width: 18 }} />
        </div>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '48px 28px 32px' }}>

        {/* Monogram */}
        <div style={{ width: 56, height: 56, borderRadius: '50%', background: color.bgSoft, border: `1px solid ${color.rule}`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24 }}>
          <span style={{ fontFamily: font.sans, fontWeight: 700, fontSize: 14, letterSpacing: '0.08em', color: color.ink3, textTransform: 'uppercase' }}>CB</span>
        </div>

        {/* Heading */}
        <div style={{ fontFamily: font.serif, fontStyle: 'italic', fontSize: 32, lineHeight: 1.1, color: color.ink, marginBottom: 6 }}>
          Welcome back
        </div>
        <div style={{ ...t.caption, fontSize: 13, marginBottom: 36, color: color.ink3 }}>
          Sign in to your collector account
        </div>

        {/* Social buttons */}
        <button onClick={() => navigate('/artist')} style={{ ...btn, marginBottom: 10 }}>
          Continue with Google
        </button>
        <button onClick={() => navigate('/artist')} style={{ ...btn, marginBottom: 28 }}>
          Continue with Apple
        </button>

        {/* Divider */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
          <div style={{ flex: 1, height: 1, background: color.rule }} />
          <span style={{ fontFamily: font.sans, fontSize: 10, color: color.ink4, letterSpacing: '0.1em' }}>OR</span>
          <div style={{ flex: 1, height: 1, background: color.rule }} />
        </div>

        {/* Email / Password */}
        <div style={{ marginBottom: 10 }}>
          <div style={{ ...t.eyebrow, fontSize: 9, marginBottom: 5 }}>Email</div>
          <input
            type="email" placeholder="you@example.com"
            style={{ width: '100%', border: `1px solid ${color.rule}`, background: color.bgElev, padding: '12px 14px', fontFamily: font.sans, fontSize: 13, color: color.ink, outline: 'none', boxSizing: 'border-box' }}
          />
        </div>
        <div style={{ marginBottom: 6 }}>
          <div style={{ ...t.eyebrow, fontSize: 9, marginBottom: 5 }}>Password</div>
          <input
            type="password" placeholder="••••••••"
            style={{ width: '100%', border: `1px solid ${color.rule}`, background: color.bgElev, padding: '12px 14px', fontFamily: font.sans, fontSize: 13, color: color.ink, outline: 'none', boxSizing: 'border-box' }}
          />
        </div>
        <div style={{ textAlign: 'right', marginBottom: 24 }}>
          <span style={{ fontFamily: font.sans, fontSize: 11, color: color.ink3, cursor: 'pointer', letterSpacing: '0.04em' }}>Forgot password?</span>
        </div>

        <button onClick={() => navigate('/artist')} style={{ ...btn, marginBottom: 32 }}>
          Sign in
        </button>

        <div style={{ textAlign: 'center' }}>
          <span style={{ fontFamily: font.sans, fontSize: 12, color: color.ink3 }}>
            Don't have an account?{' '}
            <span style={{ color: color.ink, fontWeight: 600, cursor: 'pointer' }}>Sign up</span>
          </span>
        </div>
      </div>
    </div>
  );
}
