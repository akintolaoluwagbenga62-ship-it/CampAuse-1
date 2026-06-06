import { useState } from 'react';
import { MessageSquare } from 'lucide-react';
import { CHIPS } from '../../data/constants';

export default function Reports() {
  const [filter, setFilter] = useState('all');

  return (
    <div className="fade-up">
      <div className="chips">
        {CHIPS.reports.map((ch) => (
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
            <MessageSquare
              size={22}
              strokeWidth={1.75}
              style={{ color: 'var(--text-muted)' }}
            />
          </div>
          <div className="empty-title">No reports yet</div>
          <div className="empty-desc">
            Feedback submitted from the app will appear here.
          </div>
        </div>
      </div>
    </div>
  );
}
