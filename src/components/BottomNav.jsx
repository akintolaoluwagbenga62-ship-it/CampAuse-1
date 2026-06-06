import { Home, Calendar, Bug, MessageSquare, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';

const NAV_ITEMS = [
  { page: 'dashboard', label: 'Home', icon: Home },
  { page: 'events', label: 'Events', icon: Calendar },
  { page: 'bugs', label: 'Bugs', icon: Bug },
  { page: 'reports', label: 'Reports', icon: MessageSquare },
  { page: 'users', label: 'Users', icon: Users },
];

export default function BottomNav() {
  const { currentPage, navigate } = useApp();

  return (
    <nav id="bottom-nav">
      <div className="bnav-row">
        {NAV_ITEMS.map(({ page, label, icon: Icon }) => (
          <button
            key={page}
            className={`mbn${currentPage === page ? ' active' : ''}`}
            data-page={page}
            onClick={() => navigate(page)}
          >
            <div className="mbn-icon">
              <Icon size={18} strokeWidth={2} />
            </div>
            <span className="mbn-lbl">{label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
