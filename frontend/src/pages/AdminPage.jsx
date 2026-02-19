import { useState, useEffect } from 'react';
import { api } from '../utils/api';

function StatBox({ label, value, color = '#00c8ff' }) {
  return (
    <div style={{ background: 'rgba(0,0,0,0.3)', borderRadius: '8px', padding: '18px', flex: 1 }}>
      <div style={{ fontSize: '10px', color: '#667788', fontFamily: 'monospace', letterSpacing: '1px', marginBottom: '6px' }}>{label}</div>
      <div style={{ fontSize: '28px', fontWeight: '900', color, fontFamily: '"Courier New", monospace' }}>{value}</div>
    </div>
  );
}

export default function AdminPage() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('stats');
  const [actionLoading, setActionLoading] = useState(null);

  const loadData = async () => {
    setLoading(true);
    try {
      const [s, u] = await Promise.all([api.getAdminStats(), api.getAllUsers()]);
      setStats(s);
      setUsers(u);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadData(); }, []);

  const toggleUser = async (userId, isActive) => {
    setActionLoading(userId);
    try {
      await api.updateUser(userId, { is_active: !isActive });
      await loadData();
    } finally {
      setActionLoading(null);
    }
  };

  const toggleRole = async (userId, currentRole) => {
    setActionLoading(userId);
    try {
      await api.updateUser(userId, { role: currentRole === 'admin' ? 'user' : 'admin' });
      await loadData();
    } finally {
      setActionLoading(null);
    }
  };

  const deleteUser = async (userId, username) => {
    if (!confirm(`Delete user "${username}"? This cannot be undone.`)) return;
    setActionLoading(userId);
    try {
      await api.deleteUser(userId);
      await loadData();
    } finally {
      setActionLoading(null);
    }
  };

  return (
    <div>
      <div style={{ marginBottom: '28px' }}>
        <div style={{ fontSize: '10px', color: '#ffaa00', letterSpacing: '4px', fontFamily: 'monospace', marginBottom: '4px' }}>ADMINISTRATOR</div>
        <h1 style={{ fontSize: '28px', fontWeight: '900', margin: 0, fontFamily: '"Courier New", monospace' }}>
          Admin <span style={{ color: '#ffaa00' }}>Control Panel</span>
        </h1>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '4px', marginBottom: '24px', background: 'rgba(0,0,0,0.3)', padding: '4px', borderRadius: '8px', width: 'fit-content' }}>
        {['stats', 'users'].map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            style={{
              padding: '9px 24px',
              borderRadius: '6px',
              border: 'none',
              background: tab === t ? 'rgba(255,170,0,0.15)' : 'transparent',
              color: tab === t ? '#ffaa00' : '#667788',
              cursor: 'pointer',
              fontFamily: 'monospace',
              fontWeight: tab === t ? '700' : '400',
              fontSize: '13px',
              letterSpacing: '1px',
              textTransform: 'uppercase',
            }}
          >
            {t === 'stats' ? 'Platform Stats' : 'User Management'}
          </button>
        ))}
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '60px', color: '#445566', fontFamily: 'monospace' }}>Loading...</div>
      ) : tab === 'stats' ? (
        <div>
          <div style={{ display: 'flex', gap: '16px', marginBottom: '20px', flexWrap: 'wrap' }}>
            <StatBox label="TOTAL USERS" value={stats?.total_users} />
            <StatBox label="ACTIVE USERS" value={stats?.active_users} color="#00ff88" />
            <StatBox label="TOTAL SIMULATIONS" value={stats?.total_simulations} color="#00c8ff" />
            <StatBox label="AVG RISK SCORE" value={stats?.avg_risk_score?.toFixed(1)} color={stats?.avg_risk_score < 50 ? '#00ff88' : '#ffcc00'} />
            <StatBox label="PHISHING RATE" value={`${stats?.phishing_rate?.toFixed(1)}%`} color="#ff8844" />
          </div>
        </div>
      ) : (
        <div style={{
          background: 'rgba(10,22,40,0.8)',
          border: '1px solid rgba(255,170,0,0.12)',
          borderRadius: '12px',
          overflow: 'hidden',
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '40px 1fr 150px 80px 80px 100px 100px',
            padding: '12px 16px',
            borderBottom: '1px solid rgba(255,255,255,0.06)',
            fontSize: '10px',
            color: '#445566',
            fontFamily: 'monospace',
            letterSpacing: '1px',
          }}>
            <div>ID</div><div>USER</div><div>EMAIL</div><div>SIMS</div><div>RISK</div><div>ROLE</div><div>ACTIONS</div>
          </div>

          {users.map(u => (
            <div
              key={u.id}
              style={{
                display: 'grid',
                gridTemplateColumns: '40px 1fr 150px 80px 80px 100px 100px',
                padding: '14px 16px',
                borderBottom: '1px solid rgba(255,255,255,0.03)',
                alignItems: 'center',
                opacity: u.is_active ? 1 : 0.5,
              }}
            >
              <div style={{ color: '#445566', fontFamily: 'monospace', fontSize: '12px' }}>#{u.id}</div>
              <div>
                <div style={{ fontWeight: '700', color: '#ccd9ee', fontFamily: 'monospace' }}>{u.username}</div>
                {!u.is_active && <div style={{ fontSize: '10px', color: '#ff4444', fontFamily: 'monospace' }}>SUSPENDED</div>}
              </div>
              <div style={{ color: '#667788', fontSize: '12px', overflow: 'hidden', textOverflow: 'ellipsis' }}>{u.email}</div>
              <div style={{ textAlign: 'center', color: '#8899aa', fontFamily: 'monospace' }}>{u.total_simulations}</div>
              <div style={{ textAlign: 'center', fontFamily: 'monospace', color: u.risk_score < 30 ? '#00ff88' : u.risk_score < 60 ? '#ffcc00' : '#ff4444', fontWeight: '700' }}>
                {u.risk_score?.toFixed(0)}
              </div>
              <div>
                <span style={{
                  padding: '3px 8px',
                  borderRadius: '4px',
                  fontSize: '10px',
                  fontFamily: 'monospace',
                  background: u.role === 'admin' ? 'rgba(255,170,0,0.15)' : 'rgba(0,200,255,0.1)',
                  color: u.role === 'admin' ? '#ffaa00' : '#00c8ff',
                }}>
                  {u.role.toUpperCase()}
                </span>
              </div>
              <div style={{ display: 'flex', gap: '6px' }}>
                <button
                  onClick={() => toggleUser(u.id, u.is_active)}
                  disabled={actionLoading === u.id}
                  title={u.is_active ? 'Suspend' : 'Activate'}
                  style={{
                    padding: '4px 8px',
                    borderRadius: '4px',
                    border: 'none',
                    background: u.is_active ? 'rgba(255,68,68,0.15)' : 'rgba(0,255,136,0.15)',
                    color: u.is_active ? '#ff6060' : '#00ff88',
                    cursor: 'pointer',
                    fontSize: '12px',
                  }}
                >
                  {u.is_active ? '⏸' : '▶'}
                </button>
                <button
                  onClick={() => toggleRole(u.id, u.role)}
                  disabled={actionLoading === u.id}
                  title="Toggle Admin"
                  style={{
                    padding: '4px 8px',
                    borderRadius: '4px',
                    border: 'none',
                    background: 'rgba(255,170,0,0.1)',
                    color: '#ffaa00',
                    cursor: 'pointer',
                    fontSize: '12px',
                  }}
                >
                  ⚙
                </button>
                <button
                  onClick={() => deleteUser(u.id, u.username)}
                  disabled={actionLoading === u.id}
                  title="Delete user"
                  style={{
                    padding: '4px 8px',
                    borderRadius: '4px',
                    border: 'none',
                    background: 'rgba(255,68,68,0.1)',
                    color: '#ff4444',
                    cursor: 'pointer',
                    fontSize: '12px',
                  }}
                >
                  🗑
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
