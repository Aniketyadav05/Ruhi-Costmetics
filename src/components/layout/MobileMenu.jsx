import { useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Package, ShoppingCart, BarChart3,
  Receipt, IndianRupee, Settings, LogOut, Sun, Moon, Monitor, X, Users
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useUI } from '../../context/UIContext';

const items = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/sale', label: 'Sale', icon: ShoppingCart },
  { path: '/products', label: 'Inventory', icon: Package },
  { path: '/vendors', label: 'Vendors', icon: Users },
  { path: '/purchases', label: 'Purchases', icon: Receipt },
  { path: '/expenses', label: 'Expenses', icon: IndianRupee },
  { path: '/reports', label: 'Reports', icon: BarChart3 },
  { path: '/settings', label: 'Settings', icon: Settings },
];

export default function MobileMenu() {
  const location = useLocation();
  const navigate = useNavigate();
  const { shopName, logout } = useAuth();
  const { theme, setTheme } = useTheme();
  const { mobileMenuOpen, setMobileMenuOpen } = useUI();

  if (!mobileMenuOpen) return null;

  const handleThemeToggle = () => {
    if (theme === 'light') setTheme('dark');
    else if (theme === 'dark') setTheme('system');
    else setTheme('light');
  };

  const ThemeIcon = theme === 'dark' ? Moon : theme === 'system' ? Monitor : Sun;

  const handleNav = (path) => {
    navigate(path);
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] sm:hidden transition-opacity duration-300 animate-in fade-in"
        onClick={() => setMobileMenuOpen(false)}
      />

      {/* Drawer */}
      <div className="fixed bottom-0 left-0 right-0 max-h-[90dvh] bg-[var(--color-bg)] rounded-t-3xl z-[70] sm:hidden shadow-[0_-10px_40px_rgba(0,0,0,0.1)] flex flex-col animate-in slide-in-from-bottom-full duration-300">
        
        {/* Drag Handle & Close */}
        <div className="flex items-center justify-between px-6 pt-5 pb-3 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-[var(--radius-md)] bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-info)] flex items-center justify-center text-white font-bold text-lg shadow-sm">
              {shopName?.charAt(0) || 'R'}
            </div>
            <div>
              <p className="font-bold text-[17px] text-[var(--color-text)] leading-tight">{shopName}</p>
              <p className="text-[12px] font-medium text-[var(--color-text-muted)]">Menu</p>
            </div>
          </div>
          <button 
            onClick={() => setMobileMenuOpen(false)}
            className="w-10 h-10 bg-[var(--color-bg-sec)] rounded-full flex items-center justify-center text-[var(--color-text-sec)] active:scale-95 transition-transform outline-none"
          >
            <X size={20} />
          </button>
        </div>

        {/* Links */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
          {items.map((item) => {
            const active = item.path === '/' ? location.pathname === '/' : location.pathname.startsWith(item.path);
            return (
              <button
                key={item.path}
                onClick={() => handleNav(item.path)}
                className={`w-full flex items-center h-[52px] px-4 rounded-[var(--radius-lg)] transition-all ${
                  active 
                    ? 'bg-[var(--color-primary)]/10 text-[var(--color-primary)] font-semibold' 
                    : 'text-[var(--color-text)] hover:bg-[var(--color-hover)] font-medium'
                }`}
              >
                <item.icon size={22} className={`mr-4 ${active ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-muted)]'}`} />
                <span className="text-[16px]">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-[var(--color-surface)] border-t border-[var(--color-divider)] rounded-t-2xl pb-safe flex gap-3 shrink-0">
          <button
            onClick={handleThemeToggle}
            className="flex-1 flex items-center justify-center h-[52px] bg-[var(--color-bg)] border border-[var(--color-border)] rounded-[var(--radius-lg)] text-[var(--color-text)] font-medium active:scale-95 transition-transform"
          >
            <ThemeIcon size={20} className="mr-2 text-[var(--color-text-muted)]" />
            <span className="capitalize">{theme} Theme</span>
          </button>
          
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              logout();
            }}
            className="w-[52px] h-[52px] bg-red-500/10 text-red-500 rounded-[var(--radius-lg)] flex items-center justify-center active:scale-95 transition-transform"
          >
            <LogOut size={22} />
          </button>
        </div>

      </div>
    </>
  );
}
