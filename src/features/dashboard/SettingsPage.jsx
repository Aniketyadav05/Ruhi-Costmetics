import { LogOut, Monitor, Moon, Sun, ChevronRight, Download, HelpCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import Header from '../../components/layout/Header';
import { Card } from '../../components/ui/Card';

export default function SettingsPage() {
  const { logout, shopName } = useAuth();
  const { theme, setTheme } = useTheme();

  return (
    <div className="flex flex-col min-h-screen bg-[var(--color-bg)] pb-safe animate-in fade-in duration-300">
      <Header title="Settings" />

      <div className="p-4 sm:p-[var(--space-5)] max-w-2xl mx-auto w-full space-y-6">
        
        {/* Profile Card */}
        <Card className="flex items-center gap-4 border-l-[4px] border-l-[var(--color-primary)]">
          <div className="w-14 h-14 rounded-[var(--radius-full)] bg-[var(--color-primary)]/10 flex items-center justify-center text-[var(--color-primary)] font-semibold text-xl">
            {shopName?.charAt(0) || 'R'}
          </div>
          <div>
            <h2 className="text-[18px] font-semibold text-[var(--color-text)]">{shopName}</h2>
            <p className="text-[14px] text-[var(--color-text-sec)]">Administrator</p>
          </div>
        </Card>

        {/* Preferences */}
        <div className="space-y-3">
          <h3 className="text-[13px] font-medium text-[var(--color-text-muted)] uppercase tracking-wider pl-1">Preferences</h3>
          <Card className="!p-0 divide-y divide-[var(--color-divider)] overflow-hidden">
            <div className="p-4 flex items-center justify-between bg-[var(--color-surface)]">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-[var(--radius-sm)] bg-[var(--color-bg-sec)] text-[var(--color-text-sec)]">
                  {theme === 'dark' ? <Moon size={18} /> : theme === 'system' ? <Monitor size={18} /> : <Sun size={18} />}
                </div>
                <span className="text-[15px] font-medium text-[var(--color-text)]">Appearance</span>
              </div>
              <div className="flex bg-[var(--color-bg-sec)] rounded-[var(--radius-md)] p-1 border border-[var(--color-border)]">
                <button 
                  onClick={() => setTheme('light')}
                  className={`px-3 py-1.5 text-[13px] font-medium rounded-[var(--radius-sm)] transition-colors ${theme === 'light' ? 'bg-[var(--color-surface)] text-[var(--color-text)] shadow-sm border border-[var(--color-border-strong)]' : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-sec)]'}`}
                >
                  Light
                </button>
                <button 
                  onClick={() => setTheme('dark')}
                  className={`px-3 py-1.5 text-[13px] font-medium rounded-[var(--radius-sm)] transition-colors ${theme === 'dark' ? 'bg-[var(--color-surface)] text-[var(--color-text)] shadow-sm border border-[var(--color-border-strong)]' : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-sec)]'}`}
                >
                  Dark
                </button>
                <button 
                  onClick={() => setTheme('system')}
                  className={`px-3 py-1.5 text-[13px] font-medium rounded-[var(--radius-sm)] transition-colors ${theme === 'system' ? 'bg-[var(--color-surface)] text-[var(--color-text)] shadow-sm border border-[var(--color-border-strong)]' : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-sec)]'}`}
                >
                  Auto
                </button>
              </div>
            </div>
          </Card>
        </div>

        {/* Data & Support */}
        <div className="space-y-3">
          <h3 className="text-[13px] font-medium text-[var(--color-text-muted)] uppercase tracking-wider pl-1">Data & Support</h3>
          <Card className="!p-0 divide-y divide-[var(--color-divider)] overflow-hidden">
            <button className="w-full p-4 flex items-center justify-between bg-[var(--color-surface)] hover:bg-[var(--color-hover)] transition-colors">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-[var(--radius-sm)] bg-[var(--color-bg-sec)] text-[var(--color-text-sec)]">
                  <Download size={18} />
                </div>
                <span className="text-[15px] font-medium text-[var(--color-text)]">Export All Data</span>
              </div>
              <ChevronRight size={18} className="text-[var(--color-text-muted)]" />
            </button>
            <button className="w-full p-4 flex items-center justify-between bg-[var(--color-surface)] hover:bg-[var(--color-hover)] transition-colors">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-[var(--radius-sm)] bg-[var(--color-bg-sec)] text-[var(--color-text-sec)]">
                  <HelpCircle size={18} />
                </div>
                <span className="text-[15px] font-medium text-[var(--color-text)]">Help & Support</span>
              </div>
              <ChevronRight size={18} className="text-[var(--color-text-muted)]" />
            </button>
          </Card>
        </div>

        {/* Logout */}
        <div className="pt-4">
          <button 
            onClick={logout}
            className="w-full flex items-center justify-center gap-2 h-[56px] rounded-[var(--radius-md)] bg-[var(--color-danger)]/10 text-[var(--color-danger)] font-semibold active:scale-95 transition-transform"
          >
            <LogOut size={20} />
            <span>Sign Out</span>
          </button>
        </div>
        
        <p className="text-center text-[12px] text-[var(--color-text-muted)] pt-4">
          Ruhi Cosmetics v3.0.0 (Arctic Mint)
        </p>
      </div>
    </div>
  );
}
