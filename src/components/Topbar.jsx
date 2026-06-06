import { useState, useRef, useEffect } from 'react';
import { Search, Moon, Sun, Bell } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PAGE_META } from '../data/constants';
import NotifPanel from './NotifPanel';
import ProfileMenu from './ProfileMenu';

export default function Topbar() {
  const { currentPage, isLight, toggleTheme, unreadCount, getInitials } = useApp();
  const meta = PAGE_META[currentPage] || { title: currentPage, sub: '' };

  const [notifOpen, setNotifOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const notifRef = useRef(null);
  const menuRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false);
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false);
    };
    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, []);

  return (
    <div id="topbar">
      <div className="topbar-left">
        <div>
          <div className="page-title">{meta.title}</div>
          <div className="page-sub">{meta.sub}</div>
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div className="search-wrap">
          <Search size={13} strokeWidth={2} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
          <input placeholder="Search anything…" />
          <span
            style={{
              fontFamily: "'JetBrains Mono',monospace",
              fontSize: '10px',
              color: 'var(--text-dim)',
              border: '1px solid var(--border2)',
              borderRadius: '4px',
              padding: '1px 5px',
              whiteSpace: 'nowrap',
              flexShrink: 0,
            }}
          >
            ⌘K
          </span>
        </div>

        <button className="tb-btn" onClick={toggleTheme} title="Toggle light/dark mode">
          {isLight ? <Sun size={15} strokeWidth={1.75} /> : <Moon size={15} strokeWidth={1.75} />}
        </button>

        <div className="notif-wrap" ref={notifRef}>
          <button
            className="tb-btn"
            onClick={(e) => {
              e.stopPropagation();
              setNotifOpen((p) => !p);
              setMenuOpen(false);
            }}
            title="Notifications"
          >
            <Bell size={15} strokeWidth={1.75} />
            {unreadCount > 0 && (
              <span className="notif-badge">{unreadCount > 9 ? '9+' : unreadCount}</span>
            )}
          </button>
          <div className={`notif-panel${notifOpen ? ' open' : ''}`} style={{ right: 0, top: '44px' }}>
            <NotifPanel />
          </div>
        </div>

        <div style={{ position: 'relative' }} ref={menuRef}>
          <button
            className="tb-avatar"
            onClick={(e) => {
              e.stopPropagation();
              setMenuOpen((p) => !p);
              setNotifOpen(false);
            }}
          >
            {getInitials()}
          </button>
          <div className={`dropdown${menuOpen ? ' open' : ''}`} style={{ right: 0, top: '44px' }}>
            <ProfileMenu onClose={() => setMenuOpen(false)} />
          </div>
        </div>
      </div>
    </div>
  );
}
