import { useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Package, ShoppingCart, BarChart3,
  Receipt, IndianRupee, Settings, LogOut, Sun, Moon, Monitor, PanelLeftClose, PanelLeftOpen, Store, Plus, AlertCircle, Users
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useUI } from '../../context/UIContext';
import { useProducts } from '../../hooks/useProducts';
import { Tooltip } from '../ui/Tooltip';

const NAV_ITEMS = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/products', label: 'Products', icon: Package },
  { path: '/vendors', label: 'Vendors', icon: Users },
  { path: '/purchases', label: 'Purchases', icon: Receipt },
  { path: '/expenses', label: 'Expenses', icon: IndianRupee },
  { path: '/reports', label: 'Reports', icon: BarChart3 },
];

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { shopName, logout } = useAuth();
  const { theme, setTheme } = useTheme();
  const { sidebarCollapsed, toggleSidebar } = useUI();
  const { products } = useProducts();

  const lowStockCount = products?.filter(p => p.stockQty <= (p.minStockLevel || 5))?.length || 0;

  const handleThemeToggle = () => {
    if (theme === 'light') setTheme('dark');
    else if (theme === 'dark') setTheme('system');
    else setTheme('light');
  };

  const ThemeIcon = theme === 'dark' ? Moon : theme === 'system' ? Monitor : Sun;

  return (
    <aside 
      className={`hidden sm:flex flex-col h-[100vh] fixed left-0 top-0 z-30 transition-all duration-[var(--t-normal)] bg-[var(--color-surface)] border-r border-[var(--color-border-strong)] ${sidebarCollapsed ? 'w-[72px]' : 'w-[240px]'}`}
    >
      {/* 1. Business Profile Header */}
      <div className={`h-[64px] sm:h-[72px] w-full flex items-center px-4 border-b border-[var(--color-border)] shrink-0 transition-all duration-[var(--t-normal)] ${sidebarCollapsed ? 'justify-center' : 'justify-between'}`}>
        <div className={`flex items-center overflow-hidden transition-all duration-[var(--t-normal)] ${sidebarCollapsed ? 'w-0 opacity-0' : 'w-auto opacity-100 gap-3'}`}>
          <div className="w-9 h-9 rounded-lg bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/20 flex items-center justify-center shrink-0">
            <Store size={18} className="text-[var(--color-primary)]" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-bold text-[14px] text-[var(--color-text)] leading-tight truncate">{shopName || 'Business'}</span>
            <span className="text-[11px] font-semibold text-[var(--color-text-muted)] truncate">Retail Store</span>
          </div>
        </div>

        {sidebarCollapsed ? (
          <button 
            onClick={toggleSidebar}
            className="w-9 h-9 rounded-lg flex items-center justify-center text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:bg-[var(--color-hover)] transition-colors active:scale-95 shrink-0"
            title="Expand Sidebar"
          >
            <PanelLeftOpen size={18} strokeWidth={2.5} />
          </button>
        ) : (
          <Tooltip content="Collapse Sidebar" position="right">
            <button 
              onClick={toggleSidebar}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:bg-[var(--color-hover)] transition-colors active:scale-95 shrink-0 ml-1"
            >
              <PanelLeftClose size={18} strokeWidth={2.5} />
            </button>
          </Tooltip>
        )}
      </div>

      {/* 2. Primary Action */}
      <div className="p-4 border-b border-[var(--color-divider)] shrink-0">
        {sidebarCollapsed ? (
          <Tooltip content="New Sale" position="right">
            <button
              onClick={() => navigate('/sale')}
              className="w-10 h-10 rounded-[12px] flex items-center justify-center bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-hover)] shadow-md shadow-[var(--color-primary)]/20 transition-all mx-auto active:scale-95"
            >
              <Plus size={20} strokeWidth={2.5} />
            </button>
          </Tooltip>
        ) : (
          <button
            onClick={() => navigate('/sale')}
            className="w-full h-12 rounded-[12px] flex items-center justify-center gap-2 bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-hover)] shadow-md shadow-[var(--color-primary)]/20 transition-all font-bold text-[15px] active:scale-95"
          >
            <Plus size={20} strokeWidth={2.5} />
            New Sale
          </button>
        )}
      </div>

      {/* 3. Navigation Links */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1 scrollbar-hide">
        {NAV_ITEMS.map(item => {
          const active = item.path === '/' ? location.pathname === '/' : location.pathname.startsWith(item.path);
          const btn = (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`w-full flex items-center h-[44px] transition-all group ${
                sidebarCollapsed ? 'justify-center rounded-[12px]' : 'px-3 rounded-[10px]'
              } ${
                active 
                  ? 'bg-[var(--color-primary)]/10 text-[var(--color-primary)]' 
                  : 'text-[var(--color-text-sec)] hover:bg-[var(--color-hover)] hover:text-[var(--color-text)]'
              }`}
            >
              <item.icon size={20} strokeWidth={active ? 2.5 : 2} className={`shrink-0 transition-colors ${active ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-muted)] group-hover:text-[var(--color-text)]'}`} />
              <span className={`font-semibold text-[14px] whitespace-nowrap overflow-hidden transition-all duration-[var(--t-normal)] ${sidebarCollapsed ? 'max-w-0 opacity-0 ml-0' : 'max-w-[150px] opacity-100 ml-3'} ${active ? 'text-[var(--color-primary)]' : ''}`}>
                {item.label}
              </span>
            </button>
          );
          return sidebarCollapsed ? <Tooltip key={item.path} content={item.label} position="right">{btn}</Tooltip> : btn;
        })}

        {/* Low Stock Shortcut */}
        {lowStockCount > 0 && (
          <div className="pt-4 mt-4 border-t border-[var(--color-divider)]">
            {sidebarCollapsed ? (
              <Tooltip content={`${lowStockCount} Low Stock`} position="right">
                <button
                  onClick={() => navigate('/products')}
                  className="w-10 h-10 rounded-[12px] flex items-center justify-center bg-[var(--color-warning)]/10 text-[var(--color-warning)] hover:bg-[var(--color-warning)]/20 transition-all mx-auto"
                >
                  <AlertCircle size={20} strokeWidth={2.5} />
                </button>
              </Tooltip>
            ) : (
              <button
                onClick={() => navigate('/products')}
                className="w-full flex items-center justify-between h-[44px] px-3 rounded-[10px] bg-[var(--color-warning)]/10 hover:bg-[var(--color-warning)]/15 transition-colors text-[var(--color-warning)] group"
              >
                <div className="flex items-center gap-3">
                  <AlertCircle size={20} strokeWidth={2.5} />
                  <span className="font-semibold text-[14px]">Low Stock</span>
                </div>
                <span className="text-[12px] font-bold bg-[var(--color-warning)] text-[var(--color-surface)] px-2 py-0.5 rounded-full">
                  {lowStockCount}
                </span>
              </button>
            )}
          </div>
        )}
      </nav>

      {/* 4. Footer Settings */}
      <div className="p-3 border-t border-[var(--color-divider)] space-y-1 bg-[var(--color-bg-sec)]">
        {/* Settings */}
        {(() => {
          const active = location.pathname.startsWith('/settings');
          const btn = (
            <button
              onClick={() => navigate('/settings')}
              className={`w-full flex items-center h-[40px] transition-all group ${
                sidebarCollapsed ? 'justify-center rounded-[10px]' : 'px-3 rounded-[10px]'
              } ${
                active 
                  ? 'bg-[var(--color-primary)]/10 text-[var(--color-primary)]' 
                  : 'text-[var(--color-text-sec)] hover:bg-[var(--color-hover)] hover:text-[var(--color-text)]'
              }`}
            >
              <Settings size={18} strokeWidth={active ? 2.5 : 2} className={`shrink-0 transition-colors ${active ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-muted)] group-hover:text-[var(--color-text)]'}`} />
              <span className={`font-medium text-[13px] whitespace-nowrap overflow-hidden transition-all duration-[var(--t-normal)] ${sidebarCollapsed ? 'max-w-0 opacity-0 ml-0' : 'max-w-[150px] opacity-100 ml-3'} ${active ? 'text-[var(--color-primary)]' : ''}`}>
                Settings
              </span>
            </button>
          );
          return sidebarCollapsed ? <Tooltip content="Settings" position="right">{btn}</Tooltip> : btn;
        })()}

        {/* Theme Toggle */}
        <button
          onClick={handleThemeToggle}
          className={`w-full flex items-center h-[40px] text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:bg-[var(--color-hover)] transition-colors active:scale-95 ${sidebarCollapsed ? 'justify-center rounded-[10px]' : 'px-3 justify-between rounded-[10px]'}`}
        >
          <div className="flex items-center overflow-hidden">
            <ThemeIcon size={18} className="shrink-0" />
            <span className={`text-[13px] font-medium capitalize whitespace-nowrap overflow-hidden transition-all duration-[var(--t-normal)] ${sidebarCollapsed ? 'max-w-0 opacity-0 ml-0' : 'max-w-[150px] opacity-100 ml-3'}`}>
              {theme} Mode
            </span>
          </div>
        </button>

        {/* Logout */}
        <button
          onClick={logout}
          className={`w-full flex items-center h-[40px] text-[var(--color-text-muted)] hover:text-[var(--color-danger)] hover:bg-[var(--color-danger)]/10 transition-colors active:scale-95 group ${sidebarCollapsed ? 'justify-center rounded-[10px]' : 'px-3 rounded-[10px]'}`}
        >
          <LogOut size={18} className="shrink-0 group-hover:text-[var(--color-danger)]" />
          <span className={`text-[13px] font-medium group-hover:text-[var(--color-danger)] whitespace-nowrap overflow-hidden transition-all duration-[var(--t-normal)] ${sidebarCollapsed ? 'max-w-0 opacity-0 ml-0' : 'max-w-[150px] opacity-100 ml-3'}`}>
            Logout
          </span>
        </button>
      </div>
    </aside>
  );
}
