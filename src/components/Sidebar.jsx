import { Home, Calendar, Bug, MessageSquare, Users, Settings, MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext';

const NAV_ITEMS = [
  { page: 'dashboard', label: 'Dashboard', icon: Home },
  { page: 'events', label: 'Events', icon: Calendar },
  { page: 'bugs', label: 'Bug Reports', icon: Bug },
  { page: 'reports', label: 'Reports', icon: MessageSquare },
  { page: 'users', label: 'Users', icon: Users },
];

export default function Sidebar() {
  const { currentPage, navigate, user, getInitials } = useApp();

  return (
    <aside id="sidebar">
      <div id="s-head">
        <div className="s-logo-icon">
          <MapPin size={18} strokeWidth={2.2} color="#0c0c0c" />
        </div>
        <div className="s-logo-text">
          <div className="brand">CampAuse</div>
          <div className="sub">Admin Panel</div>
        </div>
      </div>

      <nav id="sidebar-nav">
        <div className="nav-section-label">Main</div>
        {NAV_ITEMS.map(({ page, label, icon: Icon }) => (
          <button
            key={page}
            className={`nav-item${currentPage === page ? ' active' : ''}`}
            data-page={page}
            onClick={() => navigate(page)}
          >
            <div className="nav-icon">
              <Icon size={16} strokeWidth={1.8} />
            </div>
            <span className="s-label">{label}</span>
          </button>
        ))}

        <div className="nav-section-label" style={{ marginTop: '8px' }}>
          Account
        </div>
        <button
          className={`nav-item${currentPage === 'settings' ? ' active' : ''}`}
          data-page="settings"
          onClick={() => navigate('settings')}
        >
          <div className="nav-icon">
            <Settings size={16} strokeWidth={1.8} />
          </div>
          <span className="s-label">Settings</span>
        </button>
      </nav>

      <div className="s-footer">
        <button className="s-avatar-btn" onClick={() => navigate('settings')}>
          {getInitials()}
        </button>
        <div className="s-user-info">
          <div className="s-user-name">{user?.name}</div>
          <div className="s-user-email">{user?.email}</div>
        </div>
      </div>
    </aside>
  );
}
