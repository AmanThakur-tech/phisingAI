import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../utils/api';
import RiskGauge from '../components/RiskGauge';

function StatCard({ label, value, sub, color = '#00c8ff' }) {
  return (
    <div style={{
      background: 'rgba(10,22,40,0.8)',
      border: '1px solid rgba(0,200,255,0.12)',
      borderRadius: '12px',
      padding: '20px',
      flex: 1,
    }}>
      <div style={{ fontSize: '11px', color: '#8899aa', letterSpacing: '1px', marginBottom: '8px', fontFamily: 'monospace' }}>{label}</div>
      <div style={{ fontSize: '32px', fontWeight: '900', color, fontFamily: '"Courier New", monospace' }}>{value}</div>
      {sub && <div style={{ fontSize: '11px', color: '#667788', marginTop: '4px' }}>{sub}</div>}
    </div>
  );
}

function SimRow({ sim }) {
  const isPhishing = sim.is_phishing;
  const action = sim.user_action;
  const correct = (isPhishing && action === 'reported') || (!isPhishing && action !== 'reported');

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      padding: '12px 16px',
      borderBottom: '1px solid rgba(255,255,255,0.04)',
      gap: '12px',
      fontSize: '13px',
    }}>
      <span style={{ color: isPhishing ? '#ff4444' : '#00ff88', fontSize: '16px', flexShrink: 0 }}>
        {isPhishing ? '🎣' : '✉'}
      </span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ color: '#ccd9ee', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {sim.email_subject}
        </div>
        <div style={{ color: '#667788', fontSize: '11px', marginTop: '2px' }}>
          {new Date(sim.created_at).toLocaleDateString()}
        </div>
      </div>
      <span style={{
        padding: '3px 8px',
        borderRadius: '4px',
        fontSize: '11px',
        fontFamily: 'monospace',
        background: action === 'clicked' ? 'rgba(255,68,68,0.15)' : action === 'reported' ? 'rgba(0,255,136,0.1)' : 'rgba(255,255,255,0.05)',
        color: action === 'clicked' ? '#ff4444' : action === 'reported' ? '#00ff88' : '#8899aa',
      }}>
        {action?.toUpperCase()}
      </span>
      <span style={{ color: correct ? '#00ff88' : '#ff4444', fontSize: '16px' }}>
        {correct ? '✓' : '✗'}
      </span>
      <span style={{
        fontFamily: 'monospace',
        fontSize: '12px',
        color: sim.risk_delta > 0 ? '#ff6060' : '#00ff88',
        minWidth: '52px',
        textAlign: 'right',
      }}>
        {sim.risk_delta > 0 ? '+' : ''}{sim.risk_delta}
      </span>
    </div>
  );
}

export default function Dashboard() {
  const { user } = useAuth();
  const [simulations, setSimulations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getMySimulations().then(setSimulations).finally(() => setLoading(false));
  }, []);

  const accuracy = user?.total_simulations > 0
    ? Math.round((user.phishing_caught / user.total_simulations) * 100)
    : 0;

  return (
    <div>
      <div style={{ marginBottom: '28px' }}>
        <div style={{ fontSize: '10px', color: '#00c8ff', letterSpacing: '4px', fontFamily: 'monospace', marginBottom: '4px' }}>SECURITY DASHBOARD</div>
        <h1 style={{ fontSize: '28px', fontWeight: '900', margin: 0, fontFamily: '"Courier New", monospace' }}>
          Welcome back, <span style={{ color: '#00c8ff' }}>{user?.username}</span>
        </h1>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '20px', marginBottom: '24px' }}>
        {/* Gauge card */}
        <div style={{
          background: 'rgba(10,22,40,0.8)',
          border: '1px solid rgba(0,200,255,0.12)',
          borderRadius: '12px',
          padding: '24px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}>
          <div style={{ fontSize: '10px', color: '#8899aa', letterSpacing: '2px', fontFamily: 'monospace', marginBottom: '16px' }}>YOUR SECURITY POSTURE</div>
          <RiskGauge score={user?.risk_score || 50} />
          <div style={{ marginTop: '12px', fontSize: '11px', color: '#667788', textAlign: 'center', fontFamily: 'monospace' }}>
            Lower score = better security
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', gap: '16px' }}>
            <StatCard label="TOTAL SIMULATIONS" value={user?.total_simulations || 0} />
            <StatCard label="PHISHING CAUGHT" value={user?.phishing_caught || 0} color="#00ff88" />
            <StatCard label="PHISHING MISSED" value={user?.phishing_missed || 0} color="#ff4444" />
          </div>
          <div style={{ display: 'flex', gap: '16px' }}>
            <StatCard
              label="DETECTION ACCURACY"
              value={`${accuracy}%`}
              sub={`${user?.phishing_caught} correct detections`}
              color={accuracy > 70 ? '#00ff88' : accuracy > 40 ? '#ffcc00' : '#ff4444'}
            />
            <StatCard
              label="SECURITY RATING"
              value={user?.risk_score < 30 ? 'A+' : user?.risk_score < 50 ? 'B' : user?.risk_score < 70 ? 'C' : 'D'}
              sub="Based on risk score"
              color={user?.risk_score < 30 ? '#00ff88' : user?.risk_score < 60 ? '#ffcc00' : '#ff4444'}
            />
            <StatCard
              label="ACCOUNT ROLE"
              value={user?.role?.toUpperCase()}
              sub={user?.role === 'admin' ? 'Full platform access' : 'Standard access'}
              color={user?.role === 'admin' ? '#ffaa00' : '#00c8ff'}
            />
          </div>
        </div>
      </div>

      {/* Recent simulations */}
      <div style={{
        background: 'rgba(10,22,40,0.8)',
        border: '1px solid rgba(0,200,255,0.12)',
        borderRadius: '12px',
        overflow: 'hidden',
      }}>
        <div style={{ padding: '18px 20px', borderBottom: '1px solid rgba(0,200,255,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: '11px', letterSpacing: '2px', color: '#8899aa', fontFamily: 'monospace' }}>RECENT SIMULATIONS</div>
          <div style={{ fontSize: '11px', color: '#445566', fontFamily: 'monospace' }}>
            ✓ = correct &nbsp;|&nbsp; ✗ = incorrect
          </div>
        </div>
        {loading ? (
          <div style={{ padding: '40px', textAlign: 'center', color: '#445566' }}>Loading...</div>
        ) : simulations.length === 0 ? (
          <div style={{ padding: '40px', textAlign: 'center', color: '#445566', fontFamily: 'monospace' }}>
            No simulations yet. Start your first simulation!
          </div>
        ) : (
          simulations.slice(0, 10).map(sim => <SimRow key={sim.id} sim={sim} />)
        )}
      </div>
    </div>
  );
}
