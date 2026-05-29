import { Outlet, useLocation } from 'react-router-dom';
import BottomNav from './BottomNav';
import Sidebar from './Sidebar';
import MobileMenu from './MobileMenu';
import { useUI } from '../../context/UIContext';

export default function AppLayout() {
  const location = useLocation();
  const { sidebarCollapsed } = useUI();
  
  const isLoginPage = location.pathname === '/login';

  if (isLoginPage) return <Outlet />;

  return (
    <div className="min-h-screen bg-[var(--color-bg)] transition-colors flex flex-col">
      <Sidebar />
      <MobileMenu />
      <main className={`flex-1 transition-all duration-[var(--t-normal)] ${sidebarCollapsed ? 'sm:ml-[72px]' : 'sm:ml-[240px]'} pb-[64px] sm:pb-0`}>
        <Outlet />
      </main>
      <BottomNav />
    </div>
  );
}
