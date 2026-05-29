import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { createPortal } from 'react-dom';
import { Search, LayoutDashboard, ShoppingCart, Package, Receipt, IndianRupee, BarChart3, Settings, Plus } from 'lucide-react';
import { useUI } from '../../context/UIContext';

const ACTIONS = [
  { id: 'dash', label: 'Go to Dashboard', path: '/', icon: LayoutDashboard },
  { id: 'new_sale', label: 'Create New Sale', path: '/sale', icon: Plus },
  { id: 'sale', label: 'Go to Sales', path: '/sale', icon: ShoppingCart },
  { id: 'inv', label: 'Go to Inventory', path: '/products', icon: Package },
  { id: 'purch', label: 'Go to Purchases', path: '/purchases', icon: Receipt },
  { id: 'exp', label: 'Go to Expenses', path: '/expenses', icon: IndianRupee },
  { id: 'rep', label: 'Go to Reports', path: '/reports', icon: BarChart3 },
  { id: 'set', label: 'Go to Settings', path: '/settings', icon: Settings },
];

export default function CommandPalette() {
  const { commandPaletteOpen, setCommandPaletteOpen } = useUI();
  const [search, setSearch] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  // Handle Ctrl+K shortcut globally
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setCommandPaletteOpen]);

  // Focus input on open and reset state
  useEffect(() => {
    if (commandPaletteOpen) {
      setSearch('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [commandPaletteOpen]);

  // Filter actions
  const filteredActions = ACTIONS.filter(action => 
    action.label.toLowerCase().includes(search.toLowerCase())
  );

  // Keyboard navigation within the palette
  useEffect(() => {
    const handleNavigation = (e) => {
      if (!commandPaletteOpen) return;
      
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(prev => (prev + 1) % filteredActions.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(prev => (prev - 1 + filteredActions.length) % filteredActions.length);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredActions[selectedIndex]) {
          navigate(filteredActions[selectedIndex].path);
          setCommandPaletteOpen(false);
        }
      } else if (e.key === 'Escape') {
        e.preventDefault();
        setCommandPaletteOpen(false);
      }
    };

    window.addEventListener('keydown', handleNavigation);
    return () => window.removeEventListener('keydown', handleNavigation);
  }, [commandPaletteOpen, filteredActions, selectedIndex, navigate, setCommandPaletteOpen]);

  // Reset index when search changes
  useEffect(() => {
    setSelectedIndex(0);
  }, [search]);

  if (!commandPaletteOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] px-4">
      <div 
        className="fixed inset-0 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200" 
        onClick={() => setCommandPaletteOpen(false)}
      />
      <div className="relative w-full max-w-xl bg-[var(--color-surface)] rounded-[var(--radius-xl)] shadow-2xl overflow-hidden border border-[var(--color-border-strong)] animate-in zoom-in-95 fade-in duration-200">
        
        {/* Search Input */}
        <div className="flex items-center px-4 h-16 border-b border-[var(--color-divider)]">
          <Search size={22} className="text-[var(--color-text-muted)] mr-3 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Type a command or search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 bg-transparent text-[17px] text-[var(--color-text)] outline-none placeholder:text-[var(--color-text-disabled)]"
          />
          <div className="flex items-center gap-1 shrink-0 bg-[var(--color-bg-sec)] px-2 py-1 rounded-md border border-[var(--color-divider)]">
            <span className="text-[10px] font-semibold text-[var(--color-text-muted)]">ESC</span>
          </div>
        </div>

        {/* Results */}
        <div className="max-h-[300px] overflow-y-auto p-2">
          {filteredActions.length === 0 ? (
            <div className="py-8 text-center text-[14px] text-[var(--color-text-muted)]">
              No results found for "{search}"
            </div>
          ) : (
            <div className="space-y-1">
              <div className="px-3 pt-2 pb-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                Actions
              </div>
              {filteredActions.map((action, i) => {
                const isSelected = i === selectedIndex;
                return (
                  <button
                    key={action.id}
                    onClick={() => {
                      navigate(action.path);
                      setCommandPaletteOpen(false);
                    }}
                    onMouseEnter={() => setSelectedIndex(i)}
                    className={`w-full flex items-center px-3 h-12 rounded-[var(--radius-lg)] transition-colors outline-none ${
                      isSelected 
                        ? 'bg-[var(--color-primary)]/10 text-[var(--color-primary)]' 
                        : 'text-[var(--color-text-sec)] hover:bg-[var(--color-hover)] hover:text-[var(--color-text)]'
                    }`}
                  >
                    <action.icon size={18} className={`mr-3 ${isSelected ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-muted)]'}`} />
                    <span className="font-medium text-[14px]">{action.label}</span>
                    {isSelected && (
                      <span className="ml-auto text-[11px] font-semibold text-[var(--color-primary)]">
                        Enter
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
        
      </div>
    </div>,
    document.body
  );
}
