import { useState } from 'react';
import { LogOut } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function Settings() {
  const { signOut } = useApp();
  const [displayName, setDisplayName] = useState('Campus Admin');
  const [emailVal, setEmailVal] = useState('admin@campus.edu');
  const [toggles, setToggles] = useState({ critical: true, signups: false, digest: true });

  const toggle = (key) => setToggles((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <div className="fade-up">
      <div className="card" style={{ padding: '20px', marginBottom: '14px' }}>
        <div
          style={{
            fontFamily: "'JetBrains Mono',monospace",
            fontSize: '10px',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: 'var(--text-muted)',
            marginBottom: '14px',
          }}
        >
          General
        </div>
        <div
          style={{
            padding: '12px 0',
            borderBottom: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <div style={{ flex: 1, fontSize: '13px', fontWeight: 500 }}>Display name</div>
          <input
            className="s-input"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            style={{ width: '52%' }}
          />
        </div>
        <div
          style={{ padding: '12px 0', display: 'flex', alignItems: 'center', gap: '12px' }}
        >
          <div style={{ flex: 1, fontSize: '13px', fontWeight: 500 }}>Email</div>
          <input
            className="s-input"
            value={emailVal}
            onChange={(e) => setEmailVal(e.target.value)}
            style={{ width: '52%' }}
          />
        </div>
      </div>

      <div className="card" style={{ padding: '20px', marginBottom: '14px' }}>
        <div
          style={{
            fontFamily: "'JetBrains Mono',monospace",
            fontSize: '10px',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: 'var(--text-muted)',
            marginBottom: '14px',
          }}
        >
          Notifications
        </div>

        {[
          {
            key: 'critical',
            title: 'Critical bug alerts',
            desc: 'Push notify when a critical bug is reported.',
            border: true,
          },
          {
            key: 'signups',
            title: 'New user signups',
            desc: 'Get notified when someone joins.',
            border: true,
          },
          {
            key: 'digest',
            title: 'Weekly digest',
            desc: 'A summary every Monday morning.',
            border: false,
          },
        ].map(({ key, title, desc, border }) => (
          <div
            key={key}
            style={{
              padding: '12px 0',
              borderBottom: border ? '1px solid var(--border)' : 'none',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '12px',
            }}
          >
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '13px', fontWeight: 500 }}>{title}</div>
              <div
                style={{
                  fontSize: '11.5px',
                  color: 'var(--text-muted)',
                  marginTop: '2px',
                }}
              >
                {desc}
              </div>
            </div>
            <div
              className={`tog${toggles[key] ? ' on' : ''}`}
              onClick={() => toggle(key)}
            >
              <div className="tog-thumb" />
            </div>
          </div>
        ))}
      </div>

      <button
        style={{
          width: '100%',
          height: '46px',
          borderRadius: '10px',
          background: 'var(--text)',
          color: 'var(--bg)',
          fontWeight: 700,
          fontSize: '14px',
          border: 'none',
          cursor: 'pointer',
          marginBottom: '10px',
          letterSpacing: '-0.01em',
        }}
      >
        Save changes
      </button>
      <button
        onClick={signOut}
        style={{
          width: '100%',
          height: '46px',
          borderRadius: '10px',
          border: '1px solid rgba(247,85,85,0.3)',
          color: 'var(--red)',
          fontWeight: 500,
          fontSize: '14px',
          background: 'none',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
        }}
      >
        <LogOut size={15} strokeWidth={1.75} />
        Sign out
      </button>
      <p
        style={{
          textAlign: 'center',
          fontFamily: "'JetBrains Mono',monospace",
          fontSize: '10px',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          color: 'var(--text-dim)',
          marginTop: '16px',
        }}
      >
        CampAuse Admin · v1.0
      </p>
    </div>
  );
}
