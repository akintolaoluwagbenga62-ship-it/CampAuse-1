import { useState } from 'react';
import { Users as UsersIcon } from 'lucide-react';
import { CHIPS } from '../../data/constants';

export default function UsersPage() {
  const [filter, setFilter] = useState('all');

  return (
    <div className="fade-up">
      <div className="chips">
        {CHIPS.users.map((ch) => (
          <button
            key={ch.v}
            className={`chip${filter === ch.v ? ' active' : ''}`}
            onClick={() => setFilter(ch.v)}
          >
            {ch.l}
          </button>
        ))}
      </div>
      <div className="card">
        <div className="empty">
          <div className="empty-icon">
            <UsersIcon size={22} strokeWidth={1.75} style={{ color: 'var(--text-muted)' }} />
          </div>
          <div className="empty-title">No users yet</div>
          <div className="empty-desc">
            When people sign up you&apos;ll find them here.
          </div>
        </div>
      </div>
    </div>
  );
}
