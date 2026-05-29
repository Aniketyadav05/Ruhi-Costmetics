import { useState, useMemo, useRef, useEffect } from 'react';
import { ArrowDown, Search, X, Package, TrendingUp, Truck, Clock, Plus, IndianRupee } from 'lucide-react';
import { useProducts } from '../../hooks/useProducts';
import { useVendors } from '../../hooks/useVendors';
import { useToast } from '../../components/ui/ToastProvider';
import * as api from '../../api/sheets';
import Header from '../../components/layout/Header';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { formatCurrency } from '../../utils/formatters';
import { useLocalPurchases } from '../../hooks/useLocalPurchases';
import { createPortal } from 'react-dom';

export default function PurchasesPage() {
  const { products, refetch } = useProducts();
  const { vendors } = useVendors();
  const { showToast } = useToast();
  const { history, addLocalPurchase } = useLocalPurchases();
  
  const [search, setSearch] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [qty, setQty] = useState('');
  const [price, setPrice] = useState('');
  const [vendor, setVendor] = useState('');
  const [saving, setSaving] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  
  const searchInputRef = useRef(null);
  const dropdownRef = useRef(null);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target) && !searchInputRef.current?.contains(event.target)) {
        setIsFocused(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const searchResults = useMemo(() => {
    if (search.trim().length < 1 || !products) return [];
    return products.filter(p => 
      String(p.productName || '').toLowerCase().includes(search.toLowerCase()) || 
      String(p.barcode || '').includes(search)
    ).slice(0, 8);
  }, [search, products]);

  const handleSelect = (product) => {
    setSelectedProduct(product);
    setPrice(product.purchasePrice || '');
    setQty('');
    setSearch('');
    setIsFocused(false);
  };

  const clearSelection = () => {
    setSelectedProduct(null);
    setQty('');
    setPrice('');
    setTimeout(() => searchInputRef.current?.focus(), 100);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!selectedProduct || !qty || !price) {
      showToast({ type: 'warning', message: 'Fill required fields' });
      return;
    }
    setSaving(true);
    try {
      const purchaseData = {
        productId: selectedProduct.productId,
        productName: selectedProduct.productName,
        category: selectedProduct.category,
        qty: Number(qty),
        purchasePrice: Number(price),
        totalCost: Number(qty) * Number(price),
        vendor: vendor || 'Unknown Vendor',
        date: new Date().toISOString()
      };
      
      const result = await api.recordPurchase({
        productId: purchaseData.productId,
        productName: purchaseData.productName,
        qty: purchaseData.qty,
        purchasePrice: purchaseData.purchasePrice,
        totalCost: purchaseData.totalCost,
        vendorName: purchaseData.vendor
      });
      
      if (!result.success) throw new Error(result.error || 'Failed to record purchase');
      
      showToast({ type: 'success', message: 'Purchase recorded successfully' });
      addLocalPurchase(purchaseData);
      refetch(); // Background refresh to update global stock
      clearSelection();
      setVendor('');
    } catch (err) {
      showToast({ type: 'error', message: err.message });
    } finally {
      setSaving(false);
    }
  };

  const todayPurchases = useMemo(() => {
    const today = new Date().toDateString();
    return history.filter(h => new Date(h.date).toDateString() === today);
  }, [history]);

  const todayStats = useMemo(() => {
    return todayPurchases.reduce((acc, h) => {
      acc.totalValue += h.totalCost;
      acc.units += h.qty;
      return acc;
    }, { totalValue: 0, units: 0 });
  }, [todayPurchases]);

  // Portal Dropdown Position
  const [dropdownStyle, setDropdownStyle] = useState({});
  useEffect(() => {
    if (isFocused && searchInputRef.current) {
      const rect = searchInputRef.current.getBoundingClientRect();
      setDropdownStyle({
        top: rect.bottom + 8,
        left: rect.left,
        width: rect.width
      });
    }
  }, [isFocused, search]);

  return (
    <div className="flex flex-col min-h-[100dvh] bg-[var(--color-bg)] pb-safe animate-in fade-in duration-300">
      <Header title="Purchase Management" maxWidth="max-w-[1200px] mx-auto" />
      
      <div className="p-4 sm:p-[var(--space-6)] max-w-[1200px] mx-auto w-full space-y-6">
        
        {/* Insights Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-4 flex flex-col justify-center">
            <span className="text-[12px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)] flex items-center gap-2">
              <TrendingUp size={14} className="text-[var(--color-primary)]" /> Purchases Today
            </span>
            <span className="text-[24px] font-bold mt-1 text-[var(--color-text)]">{todayPurchases.length}</span>
          </div>
          <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-4 flex flex-col justify-center">
            <span className="text-[12px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)] flex items-center gap-2">
              <Package size={14} className="text-[var(--color-info)]" /> Units Added
            </span>
            <span className="text-[24px] font-bold mt-1 text-[var(--color-text)]">{todayStats.units}</span>
          </div>
          <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-4 flex flex-col justify-center">
            <span className="text-[12px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)] flex items-center gap-2">
              <IndianRupee size={14} className="text-[var(--color-success)]" /> Inventory Value
            </span>
            <span className="text-[24px] font-bold mt-1 text-[var(--color-text)]">{formatCurrency(todayStats.totalValue)}</span>
          </div>
          <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-4 flex flex-col justify-center">
            <span className="text-[12px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)] flex items-center gap-2">
              <Truck size={14} className="text-[var(--color-warning)]" /> Last Supplier
            </span>
            <span className="text-[15px] font-semibold mt-1 text-[var(--color-text)] truncate">
              {todayPurchases.length > 0 ? (todayPurchases[0].vendor || 'Unknown') : '-'}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Column: Purchase Workflow */}
          <div className="lg:col-span-5 space-y-6">
            <Card className="!p-6 shadow-sm border-[var(--color-border)]">
              <h2 className="text-[16px] font-bold text-[var(--color-text)] mb-6">1. Select Product</h2>

              {!selectedProduct ? (
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]">
                    <Search size={18} />
                  </div>
                  <input
                    ref={searchInputRef}
                    type="text"
                    placeholder="Search product by name or barcode..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    onFocus={() => setIsFocused(true)}
                    className="w-full h-[52px] pl-11 pr-4 rounded-[var(--radius-lg)] bg-[var(--color-input)] text-[15px] text-[var(--color-text)] outline-none border border-[var(--color-input-border)] focus:border-[var(--color-info)] focus:shadow-[0_0_0_4px_var(--color-info)]/10 transition-all placeholder:text-[var(--color-text-muted)]"
                  />
                  
                  {/* Portal for Dropdown to avoid clipping */}
                  {isFocused && search && createPortal(
                    <div 
                      ref={dropdownRef}
                      style={dropdownStyle}
                      className="absolute bg-[var(--color-elevated)] border border-[var(--color-border-strong)] rounded-xl shadow-2xl z-[9999] overflow-hidden max-h-[300px] overflow-y-auto animate-in fade-in slide-in-from-top-2 duration-200"
                    >
                      {searchResults.length === 0 ? (
                        <div className="p-4 text-center flex flex-col items-center justify-center">
                           <Package size={24} className="text-[var(--color-text-muted)] mb-2" />
                           <span className="text-[14px] font-medium text-[var(--color-text)]">No product found</span>
                           <span className="text-[12px] text-[var(--color-text-muted)] mt-1">Check barcode or add to inventory first.</span>
                        </div>
                      ) : (
                        <div className="p-1.5 space-y-1">
                          {searchResults.map(p => (
                            <button
                              key={p.productId}
                              onClick={() => handleSelect(p)}
                              className="w-full flex items-center justify-between px-4 py-3 rounded-lg text-left hover:bg-[var(--color-primary)]/5 transition-colors active:bg-[var(--color-active)] outline-none group"
                            >
                              <div className="flex flex-col">
                                <span className="text-[14px] font-semibold text-[var(--color-text)] group-hover:text-[var(--color-primary)] transition-colors">{p.productName}</span>
                                <span className="text-[12px] text-[var(--color-text-muted)] mt-0.5">{p.category}</span>
                              </div>
                              <div className="flex flex-col items-end">
                                <span className="text-[12px] font-medium text-[var(--color-text-sec)]">Stock: {p.stockQty}</span>
                                <span className="text-[12px] text-[var(--color-text-muted)]">₹{p.purchasePrice}</span>
                              </div>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>,
                    document.body
                  )}
                </div>
              ) : (
                <div className="flex flex-col animate-in slide-in-from-right-4 fade-in duration-300">
                  {/* Selected Product Banner */}
                  <div className="flex items-center justify-between bg-[var(--color-bg-sec)] p-3 rounded-xl border border-[var(--color-border-strong)] mb-6">
                    <div className="flex items-center gap-3 overflow-hidden">
                      <div className="w-10 h-10 rounded-lg bg-[var(--color-info)]/10 text-[var(--color-info)] flex items-center justify-center shrink-0">
                        <Package size={20} />
                      </div>
                      <div className="truncate">
                        <p className="text-[14px] font-bold text-[var(--color-text)] truncate">{selectedProduct.productName}</p>
                        <p className="text-[12px] font-medium text-[var(--color-text-muted)]">Category: {selectedProduct.category}</p>
                      </div>
                    </div>
                    <button type="button" onClick={clearSelection} className="p-2 text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:bg-[var(--color-hover)] rounded-lg transition-colors outline-none shrink-0">
                      <X size={16} />
                    </button>
                  </div>

                  <h2 className="text-[16px] font-bold text-[var(--color-text)] mb-4">2. Purchase Details</h2>
                  
                  <form onSubmit={handleSave} className="space-y-5">
                    <div className="grid grid-cols-2 gap-4">
                      {/* Quantity */}
                      <div className="space-y-1.5">
                        <label className="text-[12px] font-bold text-[var(--color-text-sec)] uppercase tracking-wider">Quantity Added</label>
                        <input 
                          type="number" 
                          placeholder="0"
                          value={qty} 
                          onChange={e => setQty(e.target.value)} 
                          required 
                          className="w-full h-[48px] px-4 rounded-lg bg-[var(--color-input)] text-[16px] font-medium text-[var(--color-text)] outline-none border border-[var(--color-input-border)] focus:border-[var(--color-info)] transition-all"
                        />
                      </div>

                      {/* Purchase Price */}
                      <div className="space-y-1.5">
                        <label className="text-[12px] font-bold text-[var(--color-text-sec)] uppercase tracking-wider">Unit Cost (₹)</label>
                        <input 
                          type="number" 
                          placeholder="0.00"
                          value={price} 
                          onChange={e => setPrice(e.target.value)} 
                          required 
                          className="w-full h-[48px] px-4 rounded-lg bg-[var(--color-input)] text-[16px] font-medium text-[var(--color-text)] outline-none border border-[var(--color-input-border)] focus:border-[var(--color-info)] transition-all"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[12px] font-bold text-[var(--color-text-sec)] uppercase tracking-wider">Supplier / Vendor (Optional)</label>
                      <select
                        value={vendor}
                        onChange={e => setVendor(e.target.value)}
                        className="w-full h-[48px] px-4 rounded-lg bg-[var(--color-input)] text-[15px] font-medium text-[var(--color-text)] outline-none border border-[var(--color-input-border)] focus:border-[var(--color-info)] transition-all"
                      >
                        <option value="">Select Vendor...</option>
                        {vendors.map(v => (
                          <option key={v.vendorId} value={v.vendorName || v}>{v.vendorName || v}</option>
                        ))}
                      </select>
                    </div>

                    {/* Live Preview Box */}
                    {qty && price && (
                      <div className="bg-[var(--color-elevated)] p-4 rounded-xl border border-[var(--color-border-strong)] mt-2 animate-in fade-in duration-300">
                        <h3 className="text-[12px] font-bold text-[var(--color-primary)] uppercase tracking-wider mb-3">Live Preview</h3>
                        <div className="grid grid-cols-2 gap-y-3">
                          <div>
                            <p className="text-[12px] text-[var(--color-text-muted)]">Current Stock</p>
                            <p className="text-[16px] font-semibold text-[var(--color-text)]">{selectedProduct.stockQty}</p>
                          </div>
                          <div>
                            <p className="text-[12px] text-[var(--color-text-muted)]">New Stock</p>
                            <div className="flex items-center gap-1.5">
                              <p className="text-[16px] font-bold text-[var(--color-success)]">{Number(selectedProduct.stockQty) + Number(qty)}</p>
                              <span className="text-[11px] font-bold px-1.5 py-0.5 rounded bg-[var(--color-success)]/10 text-[var(--color-success)]">+{qty}</span>
                            </div>
                          </div>
                          <div className="col-span-2 pt-3 border-t border-[var(--color-divider)]">
                            <p className="text-[12px] text-[var(--color-text-muted)]">Total Investment</p>
                            <p className="text-[24px] font-bold text-[var(--color-info)] tabular-nums">{formatCurrency(Number(qty) * Number(price))}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    <Button type="submit" className="w-full h-[52px] text-[15px] font-bold rounded-xl mt-4" isLoading={saving}>
                      Confirm & Save Purchase
                    </Button>
                  </form>
                </div>
              )}
            </Card>
          </div>

          {/* Right Column: Timeline History */}
          <div className="lg:col-span-7 h-full">
            <Card className="!p-0 h-full max-h-[800px] flex flex-col border-[var(--color-border)]">
              <div className="p-5 border-b border-[var(--color-divider)] flex justify-between items-center bg-[var(--color-bg-sec)]">
                <h3 className="font-bold text-[16px] text-[var(--color-text)] flex items-center">
                  <Clock size={18} className="mr-2 text-[var(--color-primary)]" />
                  Recent Restocks Timeline
                </h3>
              </div>
              
              <div className="flex-1 overflow-y-auto p-5">
                {history.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center max-w-sm mx-auto">
                    <div className="w-20 h-20 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border-strong)] shadow-sm flex items-center justify-center text-[var(--color-text-muted)] mb-5 rotate-12">
                      <Truck size={36} strokeWidth={1.5} />
                    </div>
                    <p className="text-[18px] font-bold text-[var(--color-text)] mb-2">No purchases yet</p>
                    <p className="text-[14px] text-[var(--color-text-sec)]">
                      Your recent inventory arrivals will appear here as a timeline. Start by searching for a product and recording a purchase!
                    </p>
                  </div>
                ) : (
                  <div className="relative border-l-2 border-[var(--color-border-strong)] ml-4 space-y-8 pb-4">
                    {history.map((purchase, idx) => (
                      <div key={purchase.id || idx} className="relative pl-6 sm:pl-8 group">
                        {/* Timeline Node */}
                        <div className="absolute w-4 h-4 rounded-full bg-[var(--color-surface)] border-2 border-[var(--color-primary)] -left-[9px] top-1 group-hover:scale-125 transition-transform" />
                        
                        <div className="bg-[var(--color-surface)] border border-[var(--color-border)] p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-2">
                            <div>
                              <h4 className="font-bold text-[15px] text-[var(--color-text)] leading-tight">{purchase.productName}</h4>
                              <p className="text-[12px] font-medium text-[var(--color-text-muted)] mt-0.5">{purchase.vendor || 'Unknown Vendor'}</p>
                            </div>
                            <div className="text-left sm:text-right">
                              <p className="font-bold text-[15px] text-[var(--color-info)] tabular-nums">{formatCurrency(purchase.totalCost)}</p>
                              <p className="text-[11px] font-bold text-[var(--color-text-muted)] uppercase tracking-wider">{new Date(purchase.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-2 mt-3 pt-3 border-t border-[var(--color-divider)]">
                            <span className="px-2 py-1 rounded bg-[var(--color-success)]/10 text-[var(--color-success)] text-[12px] font-bold">
                              +{purchase.qty} units
                            </span>
                            <span className="text-[12px] font-medium text-[var(--color-text-sec)]">
                              @ {formatCurrency(purchase.purchasePrice)} / unit
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </Card>
          </div>
          
        </div>
      </div>
    </div>
  );
}
