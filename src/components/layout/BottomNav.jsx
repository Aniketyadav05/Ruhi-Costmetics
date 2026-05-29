import { useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Package, Plus, IndianRupee, Menu } from 'lucide-react';
import { useUI } from '../../context/UIContext';

export default function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();
  const { toggleMobileMenu } = useUI();

  if (location.pathname === '/login') return null;

  const NavItem = ({ path, label, icon: Icon, onClick }) => {
    // Treat active states, special logic for '#' path
    let active = false;
    if (path !== '#') {
      active = path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);
    }
    
    return (
      <button
        onClick={onClick || (() => navigate(path))}
        className="flex-1 flex flex-col items-center justify-center transition-all duration-300 relative outline-none group h-[60px]"
      >
        {active && <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-[3px] bg-[var(--color-primary)] rounded-b-full animate-in fade-in zoom-in-50 duration-300" />}
        <Icon 
          size={22} 
          strokeWidth={active ? 2.5 : 2} 
          className={`transition-colors duration-300 ${active ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-muted)] group-hover:text-[var(--color-text)]'}`} 
        />
        <span className={`text-[10px] font-medium tracking-wide transition-colors duration-300 mt-1 ${active ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-muted)] group-hover:text-[var(--color-text)]'}`}>
          {label}
        </span>
      </button>
    );
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-[var(--color-surface)]/95 backdrop-blur-md border-t border-[var(--color-divider)] sm:hidden safe-bottom transition-colors shadow-[0_-4px_24px_rgba(0,0,0,0.06)]">
      <div className="flex items-center w-full max-w-md mx-auto relative px-1 h-[68px]">
        
        {/* Left items */}
        <NavItem path="/" label="Dashboard" icon={LayoutDashboard} />
        <NavItem path="/products" label="Products" icon={Package} />
        
        {/* Center Action (New Sale) */}
        <div className="flex-1 flex justify-center relative z-50">
          <button 
            onClick={() => navigate('/sale')}
            className="absolute -bottom-[22px] w-[56px] h-[56px] bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-info)] text-white rounded-full flex flex-col items-center justify-center shadow-lg shadow-[var(--color-primary)]/30 hover:shadow-xl active:scale-95 transition-all outline-none border-[4px] border-[var(--color-surface)] group"
          >
            <Plus size={26} strokeWidth={2.5} className="group-hover:rotate-90 transition-transform duration-300" />
            <span className="sr-only">New Sale</span>
          </button>
        </div>

        {/* Right items */}
        <NavItem path="/reports" label="Finance" icon={IndianRupee} />
        <NavItem path="#" label="More" icon={Menu} onClick={toggleMobileMenu} />
        
      </div>
    </nav>
  );
}
