import { useApp } from '../context/AppContext';

export default function NotifPanel() {
  const { notifications, unreadCount, markRead, markAllRead } = useApp();

  return (
    <>
      <div className="notif-header">
        <div className="notif-header-title">
          Notifications
          {unreadCount > 0 && (
            <span
              style={{
                fontFamily: "'JetBrains Mono',monospace",
                fontSize: '10px',
                color: 'var(--text-muted)',
                marginLeft: '6px',
              }}
            >
              ({unreadCount} new)
            </span>
          )}
        </div>
        <button className="notif-mark-read" onClick={markAllRead}>
          Mark all read
        </button>
      </div>
      {notifications.length === 0 ? (
        <div className="notif-empty">No notifications yet.</div>
      ) : (
        notifications.map((n) => (
          <div
            key={n.id}
            className={`notif-item${n.unread ? ' unread' : ''}`}
            onClick={() => markRead(n.id)}
          >
            <div className="notif-dot" />
            <div className="notif-body">
              <div className="notif-title">{n.title}</div>
              <div className="notif-desc">{n.desc}</div>
              <div className="notif-time">{n.time}</div>
            </div>
          </div>
        ))
      )}
    </>
  );
}
