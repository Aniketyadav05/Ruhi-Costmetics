import { useState, useRef, useMemo } from 'react';
import { Search, Plus, Minus, X, Banknote, CreditCard, Smartphone, ScanBarcode, Package } from 'lucide-react';
import { useProducts } from '../../hooks/useProducts';
import { useSales } from '../../hooks/useSales';
import { useToast } from '../../components/ui/ToastProvider';
import Header from '../../components/layout/Header';
import { Button } from '../../components/ui/Button';
import StockDot from '../../components/ui/StockDot';
import { formatCurrency, calculateProfit } from '../../utils/formatters';

export default function BillingPage() {
  const { products, isLoading } = useProducts();
  const { recordSale, isRecording } = useSales();
  const { showToast } = useToast();
  
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState([]);
  const [paymentMode, setPaymentMode] = useState('Cash');
  const [billComplete, setBillComplete] = useState(false);
  const searchRef = useRef(null);

  const searchResults = useMemo(() => {
    if (search.trim().length < 1 || !products) return [];
    return products.filter(p => p.stockQty > 0 && (
      String(p.productName || '').toLowerCase().includes(search.toLowerCase()) ||
      String(p.barcode || '').includes(search)
    )).slice(0, 5);
  }, [search, products]);

  const addToCart = (product) => {
    const existing = cart.find(item => item.productId === product.productId);
    if (existing) {
      if (existing.qty >= product.stockQty) {
        showToast({ type: 'error', message: `Only ${product.stockQty} in stock` });
        return;
      }
      setCart(cart.map(item => item.productId === product.productId ? { ...item, qty: item.qty + 1 } : item));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
    setSearch('');
    searchRef.current?.focus();
  };

  const updateQty = (productId, delta) => {
    setCart(cart.map(item => {
      if (item.productId === productId) {
        const newQty = item.qty + delta;
        if (newQty <= 0) return null;
        if (newQty > item.stockQty) {
          showToast({ type: 'error', message: `Max stock: ${item.stockQty}` });
          return item;
        }
        return { ...item, qty: newQty };
      }
      return item;
    }).filter(Boolean));
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.sellingPrice * item.qty), 0);

  const handleCharge = async () => {
    if (cart.length === 0 || isRecording) return;
    
    try {
      const res = await recordSale(cart, paymentMode);
      if (res) {
          // If billNumber was returned in res (which we'd need to adapt useSales to return) we could show it.
          // For now, we rely on the checkmark animation.
      }
      
      setBillComplete(true);
      setTimeout(() => {
        setCart([]);
        setBillComplete(false);
        setPaymentMode('Cash');
      }, 2000);
    } catch (err) {
      showToast({ type: 'error', message: err.message });
    }
  };

  if (billComplete) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[var(--color-bg)] bg-opacity-95 animate-in fade-in duration-300">
        <div className="w-[80px] h-[80px] relative mb-6">
          <svg className="w-full h-full" viewBox="0 0 72 72">
            <circle 
              cx="36" cy="36" r="34" 
              fill="none" stroke="var(--color-success)" strokeWidth="3" 
              strokeDasharray="214" strokeDashoffset="0"
              className="animate-[dash_1s_ease-out_forwards]"
            />
            <path 
              d="M20 36 l10 10 l22 -22" 
              fill="none" stroke="var(--color-success)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
              strokeDasharray="100" strokeDashoffset="0"
              className="animate-[dash_1s_ease-out_forwards]"
            />
          </svg>
        </div>
        <p className="text-[42px] font-semibold text-[var(--color-text)] tabular-nums mb-3 animate-in slide-in-from-bottom-4 fade-in duration-300">
          {formatCurrency(cartTotal)}
        </p>
        <span className="bg-[var(--color-success)]/15 text-[var(--color-success)] px-4 py-2 rounded-[var(--radius-full)] text-[14px] font-medium animate-in slide-in-from-bottom-4 fade-in duration-300 delay-100">
          Paid via {paymentMode}
        </span>
      </div>
    );
  }

  const modes = [
    { id: 'Cash', icon: Banknote },
    { id: 'UPI', icon: Smartphone },
    { id: 'Card', icon: CreditCard },
  ];

  return (
    <div className="flex flex-col h-[100dvh] bg-[var(--color-bg)] animate-in fade-in slide-in-from-bottom-2 duration-[var(--t-normal)]">
      <Header title="New Sale" maxWidth="max-w-4xl mx-auto" />

      {/* Sticky Search Bar */}
      <div className="sticky top-[52px] sm:top-[60px] z-10 p-4 sm:px-[var(--space-6)] bg-[var(--color-bg)]">
        <div className="relative max-w-4xl mx-auto">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] pointer-events-none">
            <Search size={18} />
          </div>
          <input
            ref={searchRef}
            type="text"
            placeholder="Product name or barcode..."
            value={search}
            disabled={isLoading}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-[48px] pl-10 pr-10 rounded-[var(--radius-md)] border border-[var(--color-input-border)] bg-[var(--color-input)] text-[var(--text-base)] text-[var(--color-text)] outline-none focus:border-[var(--color-primary)] focus:ring-[3px] focus:ring-[var(--color-primary)]/15 transition-all placeholder-[var(--color-text-muted)]"
          />
          {search ? (
            <button onClick={() => setSearch('')} className="absolute right-2 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] p-1.5 hover:text-[var(--color-text)]">
              <X size={18} />
            </button>
          ) : (
            <button className="absolute right-2 top-1/2 -translate-y-1/2 text-[var(--color-primary)] p-1.5 hover:bg-[var(--color-hover)] rounded-md transition-colors">
              <ScanBarcode size={20} />
            </button>
          )}

          {/* Search Results Dropdown */}
          {search.trim().length > 0 && (
            <div className="absolute left-0 right-0 top-[calc(100%+8px)] bg-[var(--color-elevated)] rounded-[var(--radius-md)] border border-[var(--color-border)] shadow-xl overflow-y-auto max-h-[280px] z-20">
              {searchResults.length === 0 ? (
                <div className="p-4 text-center text-[13px] text-[var(--color-text-muted)]">No products found</div>
              ) : (
                <div className="divide-y divide-[var(--color-divider)]">
                  {searchResults.map(p => (
                    <button
                      key={p.productId}
                      onClick={() => addToCart(p)}
                      className="w-full p-4 flex items-center justify-between text-left hover:bg-[var(--color-hover)] active:bg-[var(--color-active)] transition-colors"
                    >
                      <div>
                        <p className="text-[15px] font-medium text-[var(--color-text)]">{p.productName}</p>
                        <p className="text-[12px] text-[var(--color-text-muted)] mt-0.5">{p.category}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[16px] font-semibold text-[var(--color-primary)]">{formatCurrency(p.sellingPrice)}</p>
                        <p className="text-[12px] text-[var(--color-success)] font-medium mt-0.5">{p.stockQty} left</p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Cart List */}
      <div className="flex-1 overflow-y-auto pb-[160px] sm:pb-[140px]">
        {cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center pt-[10vh]">
            <Package size={56} className="text-[var(--color-border-strong)] mb-4" strokeWidth={1.5} />
            <h2 className="text-[20px] font-semibold text-[var(--color-text-sec)]">No items yet</h2>
            <p className="text-[14px] text-[var(--color-text-muted)] mt-2">Search above to add products to the cart</p>
          </div>
        ) : (
          <div className="border-t border-b border-[var(--color-divider)] divide-y divide-[var(--color-divider)] bg-[var(--color-surface)] max-w-4xl mx-auto">
            {cart.map(item => (
              <div key={item.productId} className="min-h-[72px] py-3 flex items-center px-4 sm:px-6">
                <div className="w-[32px] flex items-center shrink-0">
                  <StockDot qty={item.stockQty} />
                </div>
                
                <div className="flex-1 min-w-0 pr-4">
                  <h4 className="text-[15px] font-medium text-[var(--color-text)] truncate">{item.productName}</h4>
                  <p className="text-[13px] text-[var(--color-text-muted)] truncate mt-1">₹{item.sellingPrice} each</p>
                </div>
                
                <div className="flex items-center gap-4 sm:gap-6 shrink-0">
                  <div className="flex items-center bg-[var(--color-input)] border border-[var(--color-border-strong)] rounded-[var(--radius-md)] p-0.5">
                    <button 
                      onClick={() => updateQty(item.productId, -1)}
                      className="w-[32px] h-[32px] flex items-center justify-center rounded-[var(--radius-sm)] text-[var(--color-text-sec)] hover:bg-[var(--color-hover)] hover:text-[var(--color-text)] transition-colors"
                    >
                      <Minus size={16} />
                    </button>
                    <div className="w-[40px] text-center text-[15px] font-medium text-[var(--color-text)] tabular-nums">
                      {item.qty}
                    </div>
                    <button 
                      onClick={() => updateQty(item.productId, 1)}
                      className="w-[32px] h-[32px] flex items-center justify-center rounded-[var(--radius-sm)] text-[var(--color-text-sec)] hover:bg-[var(--color-hover)] hover:text-[var(--color-text)] transition-colors"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                  <p className="w-[80px] text-right text-[16px] font-semibold text-[var(--color-primary)] tabular-nums">
                    {formatCurrency(item.sellingPrice * item.qty)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Sticky Bottom Actions */}
      {cart.length > 0 && (
        <div className="fixed bottom-[64px] sm:bottom-0 left-0 right-0 lg:left-[240px] bg-[var(--color-elevated)] border-t border-[var(--color-border)] px-4 sm:px-6 py-4 z-30 pb-[calc(16px+env(safe-area-inset-bottom,0px))] shadow-[0_-4px_16px_rgba(0,0,0,0.05)]">
          <div className="max-w-4xl mx-auto space-y-4">
            <div className="flex gap-3">
              {modes.map(m => (
                <button
                  key={m.id}
                  onClick={() => setPaymentMode(m.id)}
                  className={`flex-1 h-[44px] flex items-center justify-center rounded-[var(--radius-md)] transition-colors border ${
                    paymentMode === m.id 
                      ? 'bg-[var(--color-primary)]/10 border-[var(--color-primary)] text-[var(--color-primary)]' 
                      : 'bg-[var(--color-surface)] border-[var(--color-border)] text-[var(--color-text-sec)] hover:bg-[var(--color-hover)]'
                  }`}
                >
                  <m.icon size={18} className="mr-2" />
                  <span className="text-[14px] font-semibold">{m.id}</span>
                </button>
              ))}
            </div>
            
            <Button
              className="w-full justify-between h-[56px] px-6 text-[16px]"
              isLoading={isRecording}
              onClick={handleCharge}
            >
              <span>Charge</span>
              {!isRecording && (
                <span className="text-[20px] font-semibold tabular-nums">{formatCurrency(cartTotal)}</span>
              )}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
