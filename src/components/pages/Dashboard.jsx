import { Users, Activity, Bug, Calendar, MessageSquare } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function Dashboard() {
  const { navigate } = useApp();

  return (
    <div className="fade-up">
      <div className="stat-grid">
        <div className="stat-card">
          <div className="stat-icon">
            <Users size={17} strokeWidth={1.8} />
          </div>
          <div className="stat-label">Total Users</div>
          <div className="stat-value" style={{ color: 'var(--text-muted)' }}>—</div>
          <div className="stat-sub">No data yet</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">
            <Activity size={17} strokeWidth={1.8} />
          </div>
          <div className="stat-label">Active Now</div>
          <div className="stat-value" style={{ color: 'var(--text-muted)' }}>—</div>
          <div className="stat-sub">No data yet</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">
            <Bug size={17} strokeWidth={1.8} />
          </div>
          <div className="stat-label">Open Bugs</div>
          <div className="stat-value" style={{ color: 'var(--text-muted)' }}>—</div>
          <div className="stat-sub">No data yet</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">
            <Calendar size={17} strokeWidth={1.8} />
          </div>
          <div className="stat-label">Events</div>
          <div className="stat-value" style={{ color: 'var(--text-muted)' }}>—</div>
          <div className="stat-sub">No data yet</div>
        </div>
      </div>

      <div className="dash-grid">
        <div className="dash-main">
          <div className="card">
            <div className="chart-wrap">
              <div className="chart-header">
                <div>
                  <div className="chart-title">Weekly Activity</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
                    User interactions this week
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <div className="live-dot" />
                  <span
                    style={{
                      fontFamily: "'JetBrains Mono',monospace",
                      fontSize: '10px',
                      color: 'var(--text-muted)',
                    }}
                  >
                    LIVE
                  </span>
                </div>
              </div>
              <div className="chart-bars">
                {[
                  { h: '35%', bg: 'linear-gradient(to top,#333333,#777777)', day: 'Mon' },
                  { h: '60%', bg: 'linear-gradient(to top,#555555,#aaaaaa)', day: 'Tue' },
                  { h: '45%', bg: 'linear-gradient(to top,#444444,#999999)', day: 'Wed' },
                  {
                    h: '80%',
                    bg: 'linear-gradient(to top,#777777,#e0e0e0)',
                    day: 'Thu',
                    shadow: '0 0 12px rgba(255,255,255,0.12)',
                  },
                  { h: '55%', bg: 'linear-gradient(to top,#555555,#bbbbbb)', day: 'Fri' },
                  { h: '30%', bg: 'linear-gradient(to top,#222222,#555555)', day: 'Sat' },
                  { h: '20%', bg: 'linear-gradient(to top,#1a1a1a,#333333)', day: 'Sun' },
                ].map(({ h, bg, day, shadow }) => (
                  <div className="bar-col" key={day}>
                    <div
                      className="bar"
                      style={{ height: h, background: bg, boxShadow: shadow || 'none' }}
                    />
                    <div className="bar-lbl">{day}</div>
                  </div>
                ))}
              </div>
              <div
                style={{
                  marginTop: '8px',
                  fontSize: '11px',
                  color: 'var(--text-dim)',
                  fontFamily: "'JetBrains Mono',monospace",
                }}
              >
                Waiting on first data point — chart shows placeholder.
              </div>
            </div>
          </div>

          <div className="card" style={{ padding: '18px' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '14px',
              }}
            >
              <div style={{ fontSize: '14px', fontWeight: 600 }}>Recent Bugs</div>
              <button
                onClick={() => navigate('bugs')}
                style={{
                  fontSize: '12px',
                  color: 'var(--text-muted)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontFamily: "'Sora',sans-serif",
                }}
              >
                View all →
              </button>
            </div>
            <div className="empty" style={{ padding: '28px 16px' }}>
              <div className="empty-icon">
                <Bug size={20} strokeWidth={1.75} style={{ color: 'var(--text-muted)' }} />
              </div>
              <div className="empty-title">No bugs reported</div>
              <div className="empty-desc">
                Issues filed by users will appear here for triage.
              </div>
            </div>
          </div>

          <div className="card" style={{ padding: '18px' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '14px',
              }}
            >
              <div style={{ fontSize: '14px', fontWeight: 600 }}>Recent Reports</div>
              <button
                onClick={() => navigate('reports')}
                style={{
                  fontSize: '12px',
                  color: 'var(--text-muted)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontFamily: "'Sora',sans-serif",
                }}
              >
                View all →
              </button>
            </div>
            <div className="empty" style={{ padding: '28px 16px' }}>
              <div className="empty-icon">
                <MessageSquare
                  size={20}
                  strokeWidth={1.75}
                  style={{ color: 'var(--text-muted)' }}
                />
              </div>
              <div className="empty-title">No reports yet</div>
              <div className="empty-desc">
                Feedback, suggestions and complaints will land here.
              </div>
            </div>
          </div>
        </div>

        <div className="dash-side">
          <div className="card-dark" style={{ padding: '18px' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '14px',
              }}
            >
              <div style={{ fontSize: '14px', fontWeight: 600 }}>Quick Stats</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <div className="live-dot" />
                <span
                  style={{
                    fontFamily: "'JetBrains Mono',monospace",
                    fontSize: '10px',
                    color: 'var(--text-muted)',
                  }}
                >
                  LIVE
                </span>
              </div>
            </div>
            {[
              { label: 'Unread reports', val: '0' },
              { label: 'Critical bugs', val: '0' },
              { label: 'Events today', val: '0' },
              { label: 'Daily active users', val: '0' },
            ].map(({ label, val }) => (
              <div className="qs-row" key={label}>
                <span className="qs-label">{label}</span>
                <span className="qs-val">{val}</span>
              </div>
            ))}
            <div
              style={{
                marginTop: '12px',
                fontSize: '11px',
                color: 'var(--text-dim)',
                fontFamily: "'JetBrains Mono',monospace",
              }}
            >
              Waiting on first data point.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
