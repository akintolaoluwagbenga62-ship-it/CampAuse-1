import { useRef, useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import OrbLayer from './components/OrbLayer';
import LoginPage from './components/LoginPage';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import MobileHeader from './components/MobileHeader';
import BottomNav from './components/BottomNav';
import Dashboard from './components/pages/Dashboard';
import Events from './components/pages/Events';
import Bugs from './components/pages/Bugs';
import Reports from './components/pages/Reports';
import UsersPage from './components/pages/Users';
import Settings from './components/pages/Settings';
import './App.css';

const PAGES = {
  dashboard: Dashboard,
  events: Events,
  bugs: Bugs,
  reports: Reports,
  users: UsersPage,
  settings: Settings,
};

function AppContent() {
  const { user, currentPage } = useApp();
  const pageWrapRef = useRef(null);

  useEffect(() => {
    if (pageWrapRef.current) {
      pageWrapRef.current.scrollTop = 0;
    }
  }, [currentPage]);

  const PageComponent = PAGES[currentPage] || Dashboard;

  if (!user) {
    return (
      <>
        <OrbLayer />
        <LoginPage />
      </>
    );
  }

  return (
    <>
      <OrbLayer />
      <div id="main-app" style={{ height: '100vh', overflow: 'hidden', position: 'relative', zIndex: 1 }}>
        <div id="app-root">
          <Sidebar />
          <div id="main-area">
            <Topbar />
            <MobileHeader />
            <div id="page-wrap" ref={pageWrapRef}>
              <PageComponent key={currentPage} />
            </div>
          </div>
        </div>
      </div>
      <BottomNav />
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
