import { useState } from 'react';
import { api } from '../utils/api';
import { useAuth } from '../context/AuthContext';

const PHASES = { IDLE: 'idle', EMAIL: 'email', RESULT: 'result' };

export default function SimulationPage() {
  const [phase, setPhase] = useState(PHASES.IDLE);
  const [email, setEmail] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { refreshUser } = useAuth();

  const startSim = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await api.startSimulation();
      setEmail(data);
      setPhase(PHASES.EMAIL);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const submitAction = async (action) => {
    setLoading(true);
    try {
      const data = await api.submitAction({ simulation_id: email.simulation_id, action });
      setResult(data);
      setPhase(PHASES.RESULT);
      await refreshUser();
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setPhase(PHASES.IDLE);
    setEmail(null);
    setResult(null);
    setError('');
  };

  if (phase === PHASES.IDLE) {
    return (
      <div style={{ maxWidth: '700px', margin: '0 auto' }}>
        <div style={{ marginBottom: '28px' }}>
          <div style={{ fontSize: '10px', color: '#00c8ff', letterSpacing: '4px', fontFamily: 'monospace', marginBottom: '4px' }}>TRAINING MODULE</div>
          <h1 style={{ fontSize: '28px', fontWeight: '900', margin: 0, fontFamily: '"Courier New", monospace' }}>
            Phishing <span style={{ color: '#00c8ff' }}>Simulation</span>
          </h1>
        </div>

        <div style={{
          background: 'rgba(10,22,40,0.8)',
          border: '1px solid rgba(0,200,255,0.12)',
          borderRadius: '16px',
          padding: '40px',
          textAlign: 'center',
        }}>
          <div style={{ fontSize: '64px', marginBottom: '20px' }}>🎯</div>
          <h2 style={{ fontFamily: '"Courier New", monospace', marginBottom: '12px' }}>Ready for Training?</h2>
          <p style={{ color: '#8899aa', lineHeight: '1.6', marginBottom: '24px', maxWidth: '400px', margin: '0 auto 24px' }}>
            You'll receive a simulated email — some legitimate, some phishing attempts. 
            Analyze it carefully and choose your action. Your risk score will update based on your choices.
          </p>

          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', marginBottom: '28px', flexWrap: 'wrap' }}>
            {[
              { icon: '🔍', text: 'Inspect the email' },
              { icon: '🚨', text: 'Report if phishing' },
              { icon: '✅', text: 'Click if legitimate' },
            ].map((tip, i) => (
              <div key={i} style={{
                background: 'rgba(0,200,255,0.05)',
                border: '1px solid rgba(0,200,255,0.1)',
                borderRadius: '10px',
                padding: '14px 18px',
                fontSize: '13px',
                color: '#aab8cc',
              }}>
                <div style={{ fontSize: '24px', marginBottom: '6px' }}>{tip.icon}</div>
                {tip.text}
              </div>
            ))}
          </div>

          {error && (
            <div style={{ color: '#ff6060', marginBottom: '16px', fontFamily: 'monospace', fontSize: '13px' }}>⚠ {error}</div>
          )}

          <button
            onClick={startSim}
            disabled={loading}
            style={{
              padding: '16px 48px',
              borderRadius: '10px',
              border: 'none',
              background: 'linear-gradient(90deg, #00c8ff, #0088ff)',
              color: '#fff',
              fontSize: '16px',
              fontWeight: '800',
              letterSpacing: '2px',
              cursor: loading ? 'not-allowed' : 'pointer',
              fontFamily: 'monospace',
            }}
          >
            {loading ? 'LOADING...' : '⚡ START SIMULATION'}
          </button>
        </div>
      </div>
    );
  }

  if (phase === PHASES.EMAIL) {
    return (
      <div style={{ maxWidth: '750px', margin: '0 auto' }}>
        <div style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ fontFamily: 'monospace', fontSize: '11px', color: '#8899aa', letterSpacing: '2px' }}>ANALYZING EMAIL →</div>
          <div style={{ flex: 1, height: '1px', background: 'rgba(0,200,255,0.1)' }} />
          <div style={{ fontFamily: 'monospace', fontSize: '11px', color: '#00c8ff' }}>SIMULATION ACTIVE</div>
        </div>

        {/* Email client mock */}
        <div style={{
          background: '#0d1729',
          border: '1px solid rgba(0,200,255,0.15)',
          borderRadius: '12px',
          overflow: 'hidden',
          marginBottom: '20px',
        }}>
          {/* Email header bar */}
          <div style={{ background: '#0a1222', padding: '14px 20px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', gap: '8px', alignItems: 'center' }}>
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ff5f57' }} />
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#febc2e' }} />
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#28c840' }} />
            <div style={{ flex: 1, textAlign: 'center', fontFamily: 'monospace', fontSize: '12px', color: '#445566' }}>
              PHISHGUARD MAIL CLIENT — SIMULATION MODE
            </div>
          </div>

          {/* Email metadata */}
          <div style={{ padding: '20px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
            <div style={{ marginBottom: '10px' }}>
              <span style={{ color: '#445566', fontSize: '12px', fontFamily: 'monospace', minWidth: '60px', display: 'inline-block' }}>FROM:</span>
              <span style={{ color: '#ccd9ee', fontSize: '14px', fontFamily: 'monospace' }}>{email?.sender}</span>
            </div>
            <div>
              <span style={{ color: '#445566', fontSize: '12px', fontFamily: 'monospace', minWidth: '60px', display: 'inline-block' }}>SUBJECT:</span>
              <span style={{ color: '#fff', fontSize: '16px', fontWeight: '700' }}>{email?.subject}</span>
            </div>
          </div>

          {/* Email body */}
          <div style={{ padding: '24px 28px', minHeight: '200px' }}>
            <pre style={{
              fontFamily: 'Arial, sans-serif',
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
              color: '#ccd9ee',
              lineHeight: '1.7',
              fontSize: '14px',
              margin: 0,
            }}>
              {email?.body}
            </pre>
          </div>
        </div>

        {/* Action buttons */}
        <div style={{
          background: 'rgba(10,22,40,0.8)',
          border: '1px solid rgba(0,200,255,0.12)',
          borderRadius: '12px',
          padding: '24px',
        }}>
          <div style={{ fontSize: '12px', color: '#8899aa', fontFamily: 'monospace', letterSpacing: '1px', marginBottom: '16px', textAlign: 'center' }}>
            WHAT DO YOU DO WITH THIS EMAIL?
          </div>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            {[
              { action: 'clicked', label: '🖱 CLICK THE LINK', desc: 'Treat as legitimate', color: '#ffcc00', hoverBg: 'rgba(255,204,0,0.15)', border: 'rgba(255,204,0,0.3)' },
              { action: 'reported', label: '🚨 REPORT PHISHING', desc: 'Flag as suspicious', color: '#ff4444', hoverBg: 'rgba(255,68,68,0.15)', border: 'rgba(255,68,68,0.3)' },
              { action: 'ignored', label: '🗑 IGNORE & DELETE', desc: 'Do nothing', color: '#8899aa', hoverBg: 'rgba(136,153,170,0.1)', border: 'rgba(136,153,170,0.2)' },
            ].map(btn => (
              <button
                key={btn.action}
                onClick={() => submitAction(btn.action)}
                disabled={loading}
                style={{
                  flex: '1',
                  minWidth: '160px',
                  padding: '18px 20px',
                  borderRadius: '10px',
                  border: `1px solid ${btn.border}`,
                  background: 'transparent',
                  color: btn.color,
                  cursor: loading ? 'not-allowed' : 'pointer',
                  fontFamily: 'monospace',
                  fontWeight: '700',
                  fontSize: '13px',
                  letterSpacing: '1px',
                  transition: 'all 0.2s',
                  textAlign: 'center',
                }}
                onMouseOver={e => e.currentTarget.style.background = btn.hoverBg}
                onMouseOut={e => e.currentTarget.style.background = 'transparent'}
              >
                <div>{btn.label}</div>
                <div style={{ fontSize: '11px', fontWeight: '400', marginTop: '4px', color: '#667788' }}>{btn.desc}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (phase === PHASES.RESULT) {
    const correct = (result?.is_phishing && result?.user_action === 'reported') ||
                    (!result?.is_phishing && result?.user_action !== 'reported');
    const indicators = result?.risk_indicators ? JSON.parse(result.risk_indicators) : [];

    return (
      <div style={{ maxWidth: '650px', margin: '0 auto' }}>
        <div style={{
          background: 'rgba(10,22,40,0.9)',
          border: `1px solid ${correct ? 'rgba(0,255,136,0.2)' : 'rgba(255,68,68,0.2)'}`,
          borderRadius: '16px',
          overflow: 'hidden',
        }}>
          {/* Result header */}
          <div style={{
            padding: '28px',
            background: correct ? 'rgba(0,255,136,0.05)' : 'rgba(255,68,68,0.05)',
            textAlign: 'center',
            borderBottom: '1px solid rgba(255,255,255,0.06)',
          }}>
            <div style={{ fontSize: '52px', marginBottom: '12px' }}>{correct ? '✅' : '❌'}</div>
            <div style={{ fontFamily: '"Courier New", monospace', fontSize: '22px', fontWeight: '900', color: correct ? '#00ff88' : '#ff4444' }}>
              {correct ? 'CORRECT IDENTIFICATION' : 'INCORRECT RESPONSE'}
            </div>
            <div style={{ color: '#8899aa', marginTop: '8px', fontSize: '14px' }}>
              {result?.is_phishing ? 'This was a PHISHING email' : 'This was a LEGITIMATE email'}
            </div>
          </div>

          <div style={{ padding: '24px' }}>
            {/* Stats row */}
            <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
              <div style={{ flex: 1, background: 'rgba(0,0,0,0.3)', borderRadius: '8px', padding: '14px', textAlign: 'center' }}>
                <div style={{ fontSize: '10px', color: '#667788', fontFamily: 'monospace', marginBottom: '4px' }}>YOUR ACTION</div>
                <div style={{ fontFamily: 'monospace', fontWeight: '700', color: '#ccd9ee', textTransform: 'uppercase' }}>{result?.user_action}</div>
              </div>
              <div style={{ flex: 1, background: 'rgba(0,0,0,0.3)', borderRadius: '8px', padding: '14px', textAlign: 'center' }}>
                <div style={{ fontSize: '10px', color: '#667788', fontFamily: 'monospace', marginBottom: '4px' }}>AI CONFIDENCE</div>
                <div style={{ fontFamily: 'monospace', fontWeight: '700', color: '#00c8ff' }}>{Math.round((result?.ai_confidence || 0) * 100)}%</div>
              </div>
              <div style={{ flex: 1, background: 'rgba(0,0,0,0.3)', borderRadius: '8px', padding: '14px', textAlign: 'center' }}>
                <div style={{ fontSize: '10px', color: '#667788', fontFamily: 'monospace', marginBottom: '4px' }}>RISK CHANGE</div>
                <div style={{ fontFamily: 'monospace', fontWeight: '700', color: result?.risk_delta > 0 ? '#ff6060' : '#00ff88' }}>
                  {result?.risk_delta > 0 ? '+' : ''}{result?.risk_delta}
                </div>
              </div>
            </div>

            {/* AI indicators */}
            {indicators.length > 0 && (
              <div style={{ marginBottom: '20px' }}>
                <div style={{ fontSize: '11px', color: '#8899aa', fontFamily: 'monospace', letterSpacing: '1px', marginBottom: '10px' }}>
                  AI DETECTED INDICATORS:
                </div>
                {indicators.map((ind, i) => (
                  <div key={i} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '8px 12px',
                    marginBottom: '6px',
                    background: 'rgba(255,68,68,0.08)',
                    border: '1px solid rgba(255,68,68,0.15)',
                    borderRadius: '6px',
                    fontSize: '13px',
                    color: '#cc8888',
                    fontFamily: 'monospace',
                  }}>
                    <span>⚠</span> {ind}
                  </div>
                ))}
              </div>
            )}

            <button
              onClick={reset}
              style={{
                width: '100%',
                padding: '14px',
                borderRadius: '8px',
                border: 'none',
                background: 'linear-gradient(90deg, #00c8ff, #0088ff)',
                color: '#fff',
                fontSize: '14px',
                fontWeight: '800',
                letterSpacing: '2px',
                cursor: 'pointer',
                fontFamily: 'monospace',
              }}
            >
              ⚡ NEXT SIMULATION
            </button>
          </div>
        </div>
      </div>
    );
  }
}
