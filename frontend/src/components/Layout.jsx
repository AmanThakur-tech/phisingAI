import { useAuth } from '../context/AuthContext';

const navItems = [
  { id: 'dashboard', icon: '◈', label: 'Dashboard' },
  { id: 'simulation', icon: '⚡', label: 'Simulation' },
  { id: 'leaderboard', icon: '◆', label: 'Leaderboard' },
];

export default function Layout({ children, currentPage, onNavigate }) {
  const { user, logout } = useAuth();

  const riskColor = user?.risk_score < 30 ? '#00ff88' : user?.risk_score < 60 ? '#ffcc00' : '#ff4444';

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#050b18', color: '#e0e8ff' }}>
      {/* Sidebar */}
      <nav style={{
        width: '240px',
        minHeight: '100vh',
        background: 'linear-gradient(180deg, #0a1628 0%, #0d1f3c 100%)',
        borderRight: '1px solid rgba(0,200,255,0.1)',
        display: 'flex',
        flexDirection: 'column',
        padding: '0',
        position: 'fixed',
        top: 0, left: 0, bottom: 0,
        zIndex: 100,
      }}>
        {/* Logo */}
        <div style={{ padding: '28px 24px 24px', borderBottom: '1px solid rgba(0,200,255,0.1)' }}>
          <div style={{ fontSize: '11px', letterSpacing: '4px', color: '#00c8ff', fontFamily: 'monospace', marginBottom: '4px' }}>PHISHGUARD</div>
          <div style={{ fontSize: '22px', fontWeight: '800', letterSpacing: '-0.5px', fontFamily: '"Courier New", monospace' }}>
            <span style={{ color: '#00c8ff' }}>AI</span>
            <span style={{ color: '#fff', marginLeft: '6px' }}>SHIELD</span>
          </div>
        </div>

        {/* User Info */}
        <div style={{
          margin: '16px 16px 8px',
          padding: '14px',
          background: 'rgba(0,200,255,0.05)',
          borderRadius: '10px',
          border: '1px solid rgba(0,200,255,0.15)',
        }}>
          <div style={{ fontSize: '12px', color: '#8899aa', marginBottom: '4px' }}>Logged in as</div>
          <div style={{ fontWeight: '700', fontSize: '14px', marginBottom: '8px' }}>{user?.username}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ fontSize: '11px', color: '#8899aa' }}>Risk Score</div>
            <div style={{ fontWeight: '800', fontSize: '14px', color: riskColor }}>{user?.risk_score?.toFixed(0)}</div>
          </div>
          {user?.role === 'admin' && (
            <div style={{
              marginTop: '8px',
              fontSize: '10px',
              background: 'rgba(255,170,0,0.15)',
              color: '#ffaa00',
              padding: '2px 8px',
              borderRadius: '4px',
              display: 'inline-block',
              letterSpacing: '1px',
            }}>ADMIN</div>
          )}
        </div>

        {/* Nav */}
        <div style={{ flex: 1, padding: '8px 12px' }}>
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 14px',
                marginBottom: '4px',
                borderRadius: '8px',
                border: 'none',
                cursor: 'pointer',
                background: currentPage === item.id
                  ? 'linear-gradient(90deg, rgba(0,200,255,0.15), rgba(0,200,255,0.05))'
                  : 'transparent',
                color: currentPage === item.id ? '#00c8ff' : '#8899aa',
                fontSize: '14px',
                fontWeight: currentPage === item.id ? '600' : '400',
                transition: 'all 0.2s',
                textAlign: 'left',
                borderLeft: currentPage === item.id ? '2px solid #00c8ff' : '2px solid transparent',
              }}
            >
              <span style={{ fontSize: '16px' }}>{item.icon}</span>
              {item.label}
            </button>
          ))}
          {user?.role === 'admin' && (
            <button
              onClick={() => onNavigate('admin')}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 14px',
                marginBottom: '4px',
                borderRadius: '8px',
                border: 'none',
                cursor: 'pointer',
                background: currentPage === 'admin'
                  ? 'linear-gradient(90deg, rgba(255,170,0,0.15), rgba(255,170,0,0.05))'
                  : 'transparent',
                color: currentPage === 'admin' ? '#ffaa00' : '#8899aa',
                fontSize: '14px',
                fontWeight: currentPage === 'admin' ? '600' : '400',
                transition: 'all 0.2s',
                textAlign: 'left',
                borderLeft: currentPage === 'admin' ? '2px solid #ffaa00' : '2px solid transparent',
              }}
            >
              <span style={{ fontSize: '16px' }}>⚙</span>
              Admin Panel
            </button>
          )}
        </div>

        {/* Logout */}
        <div style={{ padding: '16px' }}>
          <button
            onClick={logout}
            style={{
              width: '100%',
              padding: '11px',
              borderRadius: '8px',
              border: '1px solid rgba(255,80,80,0.3)',
              background: 'rgba(255,80,80,0.05)',
              color: '#ff6060',
              cursor: 'pointer',
              fontSize: '13px',
              fontWeight: '600',
              transition: 'all 0.2s',
            }}
            onMouseOver={e => e.currentTarget.style.background = 'rgba(255,80,80,0.15)'}
            onMouseOut={e => e.currentTarget.style.background = 'rgba(255,80,80,0.05)'}
          >
            ⏻ Sign Out
          </button>
        </div>
      </nav>

      {/* Main content */}
      <main style={{ marginLeft: '240px', flex: 1, padding: '32px', minHeight: '100vh' }}>
        {children}
      </main>
    </div>
  );
}
