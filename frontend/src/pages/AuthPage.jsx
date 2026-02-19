import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function AuthPage() {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, register } = useAuth();

  const handleSubmit = async () => {
    setError('');
    setLoading(true);
    try {
      if (mode === 'login') {
        await login({ username: form.username, password: form.password });
      } else {
        await register(form);
      }
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    width: '100%',
    padding: '13px 16px',
    borderRadius: '8px',
    border: '1px solid rgba(0,200,255,0.2)',
    background: 'rgba(0,200,255,0.04)',
    color: '#e0e8ff',
    fontSize: '14px',
    outline: 'none',
    boxSizing: 'border-box',
    transition: 'border-color 0.2s',
    fontFamily: '"Courier New", monospace',
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#050b18',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Background grid */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(rgba(0,200,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,200,255,0.03) 1px, transparent 1px)',
        backgroundSize: '40px 40px',
      }} />

      {/* Glow orbs */}
      <div style={{ position: 'absolute', width: '400px', height: '400px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,200,255,0.06) 0%, transparent 70%)', top: '-100px', left: '-100px' }} />
      <div style={{ position: 'absolute', width: '300px', height: '300px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,100,255,0.05) 0%, transparent 70%)', bottom: '-50px', right: '10%' }} />

      <div style={{
        position: 'relative',
        width: '100%',
        maxWidth: '420px',
        background: 'linear-gradient(135deg, rgba(10,22,40,0.95), rgba(13,31,60,0.9))',
        border: '1px solid rgba(0,200,255,0.15)',
        borderRadius: '16px',
        padding: '40px',
        backdropFilter: 'blur(20px)',
        boxShadow: '0 0 60px rgba(0,200,255,0.08)',
      }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ fontSize: '36px', marginBottom: '8px' }}>🛡️</div>
          <div style={{ fontSize: '10px', letterSpacing: '5px', color: '#00c8ff', fontFamily: 'monospace' }}>PHISHGUARD</div>
          <div style={{ fontSize: '26px', fontWeight: '900', fontFamily: '"Courier New", monospace', color: '#fff', letterSpacing: '-1px' }}>
            AI <span style={{ color: '#00c8ff' }}>SHIELD</span>
          </div>
          <div style={{ fontSize: '12px', color: '#556677', marginTop: '4px', letterSpacing: '1px' }}>
            CYBERSECURITY TRAINING PLATFORM
          </div>
        </div>

        {/* Tab toggle */}
        <div style={{ display: 'flex', marginBottom: '28px', borderRadius: '8px', background: 'rgba(0,0,0,0.3)', padding: '4px' }}>
          {['login', 'register'].map(m => (
            <button
              key={m}
              onClick={() => { setMode(m); setError(''); }}
              style={{
                flex: 1,
                padding: '9px',
                borderRadius: '6px',
                border: 'none',
                cursor: 'pointer',
                background: mode === m ? 'rgba(0,200,255,0.15)' : 'transparent',
                color: mode === m ? '#00c8ff' : '#556677',
                fontWeight: mode === m ? '700' : '400',
                fontSize: '13px',
                letterSpacing: '1px',
                fontFamily: 'monospace',
                transition: 'all 0.2s',
                textTransform: 'uppercase',
              }}
            >
              {m === 'login' ? 'Sign In' : 'Register'}
            </button>
          ))}
        </div>

        {/* Form */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '11px', color: '#8899aa', letterSpacing: '1px', marginBottom: '6px', fontFamily: 'monospace' }}>USERNAME</label>
            <input
              style={inputStyle}
              value={form.username}
              onChange={e => setForm(f => ({ ...f, username: e.target.value }))}
              placeholder="enter username"
              onKeyDown={e => e.key === 'Enter' && handleSubmit()}
              onFocus={e => e.target.style.borderColor = 'rgba(0,200,255,0.5)'}
              onBlur={e => e.target.style.borderColor = 'rgba(0,200,255,0.2)'}
            />
          </div>

          {mode === 'register' && (
            <div>
              <label style={{ display: 'block', fontSize: '11px', color: '#8899aa', letterSpacing: '1px', marginBottom: '6px', fontFamily: 'monospace' }}>EMAIL</label>
              <input
                style={inputStyle}
                type="email"
                value={form.email}
                onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                placeholder="enter email"
                onFocus={e => e.target.style.borderColor = 'rgba(0,200,255,0.5)'}
                onBlur={e => e.target.style.borderColor = 'rgba(0,200,255,0.2)'}
              />
            </div>
          )}

          <div>
            <label style={{ display: 'block', fontSize: '11px', color: '#8899aa', letterSpacing: '1px', marginBottom: '6px', fontFamily: 'monospace' }}>PASSWORD</label>
            <input
              style={inputStyle}
              type="password"
              value={form.password}
              onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
              placeholder="••••••••"
              onKeyDown={e => e.key === 'Enter' && handleSubmit()}
              onFocus={e => e.target.style.borderColor = 'rgba(0,200,255,0.5)'}
              onBlur={e => e.target.style.borderColor = 'rgba(0,200,255,0.2)'}
            />
          </div>

          {error && (
            <div style={{
              padding: '10px 14px',
              background: 'rgba(255,60,60,0.1)',
              border: '1px solid rgba(255,60,60,0.3)',
              borderRadius: '6px',
              color: '#ff6060',
              fontSize: '13px',
              fontFamily: 'monospace',
            }}>
              ⚠ {error}
            </div>
          )}

          <button
            onClick={handleSubmit}
            disabled={loading}
            style={{
              padding: '14px',
              borderRadius: '8px',
              border: 'none',
              background: loading ? 'rgba(0,200,255,0.1)' : 'linear-gradient(90deg, #00c8ff, #0088ff)',
              color: loading ? '#8899aa' : '#fff',
              fontSize: '14px',
              fontWeight: '800',
              letterSpacing: '2px',
              cursor: loading ? 'not-allowed' : 'pointer',
              fontFamily: 'monospace',
              transition: 'all 0.2s',
              marginTop: '4px',
            }}
          >
            {loading ? 'PROCESSING...' : mode === 'login' ? 'AUTHENTICATE' : 'CREATE ACCOUNT'}
          </button>
        </div>

        {mode === 'register' && (
          <div style={{ textAlign: 'center', marginTop: '16px', fontSize: '11px', color: '#445566', fontFamily: 'monospace' }}>
            First registered account becomes admin
          </div>
        )}
      </div>
    </div>
  );
}
