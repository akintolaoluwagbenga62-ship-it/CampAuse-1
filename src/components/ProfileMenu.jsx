import { Settings, LogOut } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function ProfileMenu({ onClose }) {
  const { user, navigate, signOut } = useApp();
  if (!user) return null;

  return (
    <>
      <div className="dd-header">
        <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text)' }}>
          {user.name}
        </div>
        <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
          {user.email}
        </div>
      </div>
      <button
        className="dd-item"
        onClick={() => {
          navigate('settings');
          onClose();
        }}
      >
        <Settings size={14} strokeWidth={1.75} />
        Settings
      </button>
      <button className="dd-item danger" onClick={signOut}>
        <LogOut size={14} strokeWidth={1.75} />
        Sign out
      </button>
    </>
  );
}
