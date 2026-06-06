import { useState } from 'react';
import { Bug } from 'lucide-react';
import { CHIPS } from '../../data/constants';

export default function Bugs() {
  const [filter, setFilter] = useState('all');

  return (
    <div className="fade-up">
      <div className="chips">
        {CHIPS.bugs.map((ch) => (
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
            <Bug size={22} strokeWidth={1.75} style={{ color: 'var(--text-muted)' }} />
          </div>
          <div className="empty-title">No bugs reported</div>
          <div className="empty-desc">
            When users file an issue it&apos;ll show up here for triage.
          </div>
        </div>
      </div>
    </div>
  );
}
