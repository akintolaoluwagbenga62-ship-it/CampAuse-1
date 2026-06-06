import { useState, useRef, useEffect } from 'react';
import { Moon, Sun, Search, Bell, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PAGE_META } from '../data/constants';
import NotifPanel from './NotifPanel';
import ProfileMenu from './ProfileMenu';

export default function MobileHeader() {
  const { currentPage, isLight, toggleTheme, unreadCount, getInitials } = useApp();
  const meta = PAGE_META[currentPage] || { title: currentPage, sub: '' };

  const [searchOpen, setSearchOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const notifRef = useRef(null);
  const menuRef = useRef(null);
  const searchInputRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false);
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false);
    };
    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, []);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      setTimeout(() => searchInputRef.current.focus(), 50);
    }
  }, [searchOpen]);

  return (
    <header id="mob-header">
      <div className="mob-header-top">
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              fontFamily: "'JetBrains Mono',monospace",
              fontSize: '9px',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: 'var(--text-muted)',
              marginBottom: '2px',
            }}
          >
            CampAuse · Admin
          </div>
          <h1 style={{ fontSize: '22px', fontWeight: 700, letterSpacing: '-0.03em' }}>
            {meta.title}
          </h1>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
          <button className="tb-btn" onClick={toggleTheme} title="Toggle theme">
            {isLight ? <Sun size={15} strokeWidth={1.75} /> : <Moon size={15} strokeWidth={1.75} />}
          </button>
          <button className="tb-btn" onClick={() => setSearchOpen((p) => !p)}>
            <Search size={15} strokeWidth={2} />
          </button>
          <div className="notif-wrap" ref={notifRef}>
            <button
              className="tb-btn"
              onClick={(e) => {
                e.stopPropagation();
                setNotifOpen((p) => !p);
                setMenuOpen(false);
              }}
            >
              <Bell size={15} strokeWidth={1.75} />
              {unreadCount > 0 && (
                <span className="notif-badge">{unreadCount > 9 ? '9+' : unreadCount}</span>
              )}
            </button>
            <div
              className={`notif-panel${notifOpen ? ' open' : ''}`}
              style={{ right: 0, top: '44px' }}
            >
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
            <div
              className={`dropdown${menuOpen ? ' open' : ''}`}
              style={{ right: 0, top: '44px' }}
            >
              <ProfileMenu onClose={() => setMenuOpen(false)} />
            </div>
          </div>
        </div>
      </div>
      <div id="search-row" style={{ display: searchOpen ? 'block' : 'none' }}>
        <div className="mob-search-inner">
          <Search size={13} strokeWidth={2} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
          <input id="mob-search-input" ref={searchInputRef} placeholder="Search anything…" />
          <button
            onClick={() => setSearchOpen(false)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--text-muted)',
              padding: 0,
              lineHeight: 0,
              flexShrink: 0,
            }}
          >
            <X size={13} strokeWidth={2} />
          </button>
        </div>
      </div>
    </header>
  );
}
