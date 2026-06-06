import { createContext, useContext, useState, useCallback, useEffect } from 'react';

const AppContext = createContext(null);

const INITIAL_NOTIFICATIONS = [
  {
    id: 1,
    title: 'Welcome to CampAuse Admin',
    desc: 'Your admin panel is ready. Connect your backend to see live data.',
    time: 'Just now',
    unread: true,
  },
  {
    id: 2,
    title: 'No critical bugs detected',
    desc: "All systems running smoothly. You'll be notified of issues here.",
    time: '1 min ago',
    unread: true,
  },
];

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [isLight, setIsLight] = useState(false);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);

  const navigate = useCallback((page) => {
    setCurrentPage(page);
  }, []);

  const toggleTheme = useCallback(() => {
    setIsLight((prev) => !prev);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('light', isLight);
  }, [isLight]);

  const unreadCount = notifications.filter((n) => n.unread).length;

  const markRead = useCallback((id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, unread: false } : n))
    );
  }, []);

  const markAllRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  }, []);

  const signIn = useCallback((name, email) => {
    setUser({ name, email });
  }, []);

  const signOut = useCallback(() => {
    setUser(null);
    setCurrentPage('dashboard');
  }, []);

  const getInitials = useCallback(() => {
    if (!user) return '';
    return user.name
      .split(' ')
      .map((s) => s[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();
  }, [user]);

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        signIn,
        signOut,
        currentPage,
        navigate,
        isLight,
        toggleTheme,
        notifications,
        unreadCount,
        markRead,
        markAllRead,
        getInitials,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
