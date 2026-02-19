import { useState, useEffect } from 'react';
import { api } from '../utils/api';
import { useAuth } from '../context/AuthContext';

export default function LeaderboardPage() {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    api.getLeaderboard().then(setEntries).finally(() => setLoading(false));
  }, []);

  const getRiskColor = (score) => score < 30 ? '#00ff88' : score < 60 ? '#ffcc00' : '#ff4444';
  const getMedal = (rank) => rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : null;

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
      <div style={{ marginBottom: '28px' }}>
        <div style={{ fontSize: '10px', color: '#00c8ff', letterSpacing: '4px', fontFamily: 'monospace', marginBottom: '4px' }}>GLOBAL RANKINGS</div>
        <h1 style={{ fontSize: '28px', fontWeight: '900', margin: 0, fontFamily: '"Courier New", monospace' }}>
          Security <span style={{ color: '#00c8ff' }}>Leaderboard</span>
        </h1>
        <p style={{ color: '#667788', marginTop: '8px', fontSize: '14px' }}>
          Ranked by lowest risk score. Complete more simulations to improve your standing.
        </p>
      </div>

      <div style={{
        background: 'rgba(10,22,40,0.8)',
        border: '1px solid rgba(0,200,255,0.12)',
        borderRadius: '12px',
        overflow: 'hidden',
      }}>
        {/* Table header */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '60px 1fr 100px 120px 120px 100px',
          padding: '14px 20px',
          borderBottom: '1px solid rgba(0,200,255,0.1)',
          fontSize: '10px',
          color: '#445566',
          letterSpacing: '1px',
          fontFamily: 'monospace',
        }}>
          <div>RANK</div>
          <div>AGENT</div>
          <div style={{ textAlign: 'center' }}>RISK</div>
          <div style={{ textAlign: 'center' }}>SIMULATIONS</div>
          <div style={{ textAlign: 'center' }}>CAUGHT</div>
          <div style={{ textAlign: 'center' }}>ACCURACY</div>
        </div>

        {loading ? (
          <div style={{ padding: '60px', textAlign: 'center', color: '#445566', fontFamily: 'monospace' }}>Loading rankings...</div>
        ) : entries.length === 0 ? (
          <div style={{ padding: '60px', textAlign: 'center', color: '#445566', fontFamily: 'monospace' }}>
            No rankings yet. Complete simulations to appear here!
          </div>
        ) : (
          entries.map(entry => {
            const isMe = entry.username === user?.username;
            const medal = getMedal(entry.rank);

            return (
              <div
                key={entry.rank}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '60px 1fr 100px 120px 120px 100px',
                  padding: '16px 20px',
                  borderBottom: '1px solid rgba(255,255,255,0.03)',
                  alignItems: 'center',
                  background: isMe ? 'rgba(0,200,255,0.04)' : 'transparent',
                  borderLeft: isMe ? '2px solid #00c8ff' : '2px solid transparent',
                  transition: 'background 0.2s',
                }}
                onMouseOver={e => !isMe && (e.currentTarget.style.background = 'rgba(255,255,255,0.02)')}
                onMouseOut={e => !isMe && (e.currentTarget.style.background = 'transparent')}
              >
                <div style={{ fontFamily: 'monospace', fontWeight: '700', color: entry.rank <= 3 ? '#ffaa00' : '#445566', fontSize: '15px' }}>
                  {medal ? medal : `#${entry.rank}`}
                </div>
                <div>
                  <div style={{ fontWeight: '700', color: isMe ? '#00c8ff' : '#ccd9ee', fontFamily: 'monospace' }}>
                    {entry.username}
                    {isMe && <span style={{ marginLeft: '8px', fontSize: '10px', color: '#00c8ff', letterSpacing: '1px' }}>YOU</span>}
                  </div>
                </div>
                <div style={{ textAlign: 'center', fontFamily: 'monospace', fontWeight: '700', color: getRiskColor(entry.risk_score) }}>
                  {entry.risk_score.toFixed(0)}
                </div>
                <div style={{ textAlign: 'center', color: '#8899aa', fontFamily: 'monospace' }}>{entry.total_simulations}</div>
                <div style={{ textAlign: 'center', color: '#00ff88', fontFamily: 'monospace' }}>{entry.phishing_caught}</div>
                <div style={{ textAlign: 'center' }}>
                  <span style={{
                    padding: '3px 10px',
                    borderRadius: '12px',
                    fontSize: '12px',
                    fontFamily: 'monospace',
                    fontWeight: '700',
                    background: entry.accuracy > 70 ? 'rgba(0,255,136,0.1)' : entry.accuracy > 40 ? 'rgba(255,204,0,0.1)' : 'rgba(255,68,68,0.1)',
                    color: entry.accuracy > 70 ? '#00ff88' : entry.accuracy > 40 ? '#ffcc00' : '#ff4444',
                  }}>
                    {entry.accuracy}%
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>

      <div style={{ marginTop: '16px', fontSize: '12px', color: '#334455', fontFamily: 'monospace', textAlign: 'center' }}>
        Rankings update in real-time • Only users with completed simulations are shown
      </div>
    </div>
  );
}
