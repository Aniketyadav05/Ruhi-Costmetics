import { useState, useMemo } from 'react';
import { Search, Plus, Edit2, AlertCircle, ChevronDown, RefreshCw } from 'lucide-react';
import { useRef, useEffect } from 'react';
import { useProducts } from '../../hooks/useProducts';
import { useVendors } from '../../hooks/useVendors';
import { useCategories } from '../../hooks/useCategories';
import { useToast } from '../../components/ui/ToastProvider';
import Header from '../../components/layout/Header';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Modal } from '../../components/ui/Modal';
import StockDot from '../../components/ui/StockDot';
import { Skeleton } from '../../components/ui/Skeleton';
import { Tooltip } from '../../components/ui/Tooltip';

export default function InventoryPage() {
  const { products, categories: rawCategories, isLoading, addProduct, updateProduct, syncProducts } = useProducts();
  const { categories, addCategory, updateCategory, deleteCategory } = useCategories();
  const { vendors } = useVendors();
  const { showToast } = useToast();
  
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [saving, setSaving] = useState(false);

  const [isSyncing, setIsSyncing] = useState(false);
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    productName: '', category: '', purchasePrice: '',
    sellingPrice: '', stockQty: '', minAlert: '', barcode: '', vendor: ''
  });

  const allCategories = ['All', ...categories.map(c => c.categoryName || c), ...new Set(products?.map(p => p.category).filter(Boolean))];
  const uniqueCategories = [...new Set(allCategories)];

  const filtered = useMemo(() => {
    return (products || []).filter(p => {
      const matchesSearch = String(p.productName || '').toLowerCase().includes(search.toLowerCase()) || String(p.barcode || '').includes(search);
      const matchesCategory = filter === 'All' || p.category === filter;
      return matchesSearch && matchesCategory;
    });
  }, [products, search, filter]);

  const openModal = (product = null) => {
    if (product) {
      setEditingProduct(product);
      setFormData(product);
    } else {
      setEditingProduct(null);
      setFormData({
        productName: '', category: '', purchasePrice: '',
        sellingPrice: '', stockQty: '', minAlert: '5', barcode: '', vendor: ''
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editingProduct) {
        await updateProduct(formData);
        showToast({ type: 'success', message: 'Product updated successfully' });
      } else {
        await addProduct(formData);
        showToast({ type: 'success', message: 'Product added successfully' });
      }
      setIsModalOpen(false);
    } catch (error) {
      showToast({ type: 'error', message: error.message });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex flex-col h-[100dvh] bg-[var(--color-bg)] animate-in fade-in slide-in-from-bottom-2 duration-[var(--t-normal)]">
      <Header title="Inventory" maxWidth="max-w-5xl mx-auto" />
      
      {/* Sticky Top Section */}
      <div className="sticky top-[56px] sm:top-[64px] z-10 bg-[var(--color-bg)]/80 backdrop-blur-md border-b border-[var(--color-divider)]">
        <div className="p-4 sm:p-[var(--space-6)] space-y-4 max-w-5xl mx-auto w-full">
          {/* Search & Actions */}
          <div className="flex gap-2">
            <Input
              icon={Search}
              placeholder="Search name or barcode..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1"
            />
            <Button onClick={() => openModal()} className="px-3" aria-label="Add Product">
              <Plus size={20} className="sm:mr-2" />
              <span className="hidden sm:inline">Add Product</span>
            </Button>
            <Button variant="secondary" onClick={async () => {
              setIsSyncing(true);
              try {
                const res = await syncProducts();
                showToast({ type: 'success', message: res.message || 'Synced successfully' });
              } catch(e) {
                showToast({ type: 'error', message: e.message || 'Sync failed' });
              } finally {
                setIsSyncing(false);
              }
            }} className="px-3 text-[var(--color-primary)] bg-[var(--color-primary)]/10 hover:bg-[var(--color-primary)]/20 border-none" isLoading={isSyncing} aria-label="Sync Sheets">
              <RefreshCw size={20} className="sm:mr-2" />
              <span className="hidden sm:inline">Sync Sheets</span>
            </Button>
          </div>

          {/* Category Chips */}
          <div className="flex overflow-x-auto scrollbar-hide gap-2 pb-1">
            {isLoading ? (
              Array(5).fill(0).map((_, i) => <Skeleton key={i} className="h-[32px] w-[80px] rounded-full shrink-0" />)
            ) : (
              uniqueCategories.map(c => (
                <button
                  key={c}
                  onClick={() => setFilter(c)}
                  className={`h-[32px] px-[16px] rounded-full text-[13px] font-medium whitespace-nowrap transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/50 ${
                    filter === c
                      ? 'bg-[var(--color-text)] text-[var(--color-surface)] shadow-md'
                      : 'bg-[var(--color-surface)] text-[var(--color-text-sec)] border border-[var(--color-border)] hover:bg-[var(--color-hover)] hover:border-[var(--color-border-strong)]'
                  }`}
                >
                  {c}
                </button>
              ))
            )}
            <button onClick={() => setIsCategoryModalOpen(true)} className="h-[32px] px-[16px] shrink-0 rounded-full text-[13px] font-medium whitespace-nowrap transition-colors bg-[var(--color-surface)] text-[var(--color-text-sec)] border border-[var(--color-border)] hover:bg-[var(--color-hover)] hover:border-[var(--color-border-strong)] flex items-center gap-1">
              <Edit2 size={14} /> Manage
            </button>
          </div>
        </div>
      </div>

      {/* Flat List */}
      <div className="flex-1 overflow-y-auto pb-safe">
        <div className="max-w-5xl mx-auto w-full px-4 sm:px-[var(--space-6)]">
          {isLoading ? (
            <div className="divide-y divide-[var(--color-divider)] bg-[var(--color-surface)] sm:rounded-[var(--radius-xl)] sm:border border-[var(--color-border)]">
              {Array(6).fill(0).map((_, i) => (
                <div key={i} className="flex items-center px-4 h-[72px]">
                  <Skeleton className="w-[12px] h-[12px] rounded-full mr-4" />
                  <div className="flex-1">
                    <Skeleton className="h-[16px] w-[180px] mb-2" />
                    <Skeleton className="h-[12px] w-[120px]" />
                  </div>
                </div>
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20 flex flex-col items-center">
               <div className="w-12 h-12 rounded-full bg-[var(--color-bg-sec)] flex items-center justify-center text-[var(--color-text-muted)] mb-3">
                 <AlertCircle size={24} />
               </div>
               <p className="text-[var(--color-text-muted)] text-[14px]">No products found</p>
            </div>
          ) : (
            <div className="space-y-6">
              {filter === 'All' ? (
                uniqueCategories.filter(c => c !== 'All').map(category => {
                  const categoryProducts = filtered.filter(p => p.category === category);
                  if (categoryProducts.length === 0) return null;
                  return (
                    <div key={category} className="bg-[var(--color-surface)] sm:rounded-[var(--radius-xl)] sm:border border-[var(--color-border)] shadow-sm overflow-hidden">
                      <div className="bg-[var(--color-bg-sec)] px-4 py-3 border-b border-[var(--color-divider)]">
                        <h3 className="font-semibold text-[15px] text-[var(--color-text)]">{category}</h3>
                      </div>
                      <div className="divide-y divide-[var(--color-divider)]">
                        {categoryProducts.map(p => (
                          <ProductRow key={p.productId} p={p} openModal={openModal} />
                        ))}
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="divide-y divide-[var(--color-divider)] bg-[var(--color-surface)] sm:rounded-[var(--radius-xl)] sm:border border-[var(--color-border)] shadow-sm">
                  {filtered.map(p => (
                    <ProductRow key={p.productId} p={p} openModal={openModal} />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Bottom Sheet for Add/Edit */}
      <Modal isOpen={isModalOpen} onClose={() => !saving && setIsModalOpen(false)} title={editingProduct ? 'Edit Product' : 'Add Product'}>
        <form onSubmit={handleSubmit} className="space-y-5 pt-2 pb-6">
          <Input label="Product Name" required value={formData.productName} onChange={e => setFormData({...formData, productName: e.target.value})} />
          <div className="grid grid-cols-2 gap-4">
            <CategoryDropdown 
              value={formData.category} 
              onChange={val => setFormData({...formData, category: val})} 
              categories={uniqueCategories.filter(c => c !== 'All')} 
            />
            <VendorDropdown
              value={formData.vendor}
              onChange={val => setFormData({...formData, vendor: val})}
              vendors={vendors}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Barcode" value={formData.barcode} onChange={e => setFormData({...formData, barcode: e.target.value})} />
            <Input label="Purchase Price" type="number" required value={formData.purchasePrice} onChange={e => setFormData({...formData, purchasePrice: e.target.value})} />
            <Input label="Selling Price" type="number" required value={formData.sellingPrice} onChange={e => setFormData({...formData, sellingPrice: e.target.value})} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Current Stock" type="number" required value={formData.stockQty} onChange={e => setFormData({...formData, stockQty: e.target.value})} />
            <Input label="Min Alert Level" type="number" required value={formData.minAlert} onChange={e => setFormData({...formData, minAlert: e.target.value})} />
          </div>
          <div className="pt-4">
            <Button type="submit" className="w-full" isLoading={saving}>
              {editingProduct ? 'Save Changes' : 'Create Product'}
            </Button>
          </div>
        </form>
      </Modal>

      <CategoriesModal 
        isOpen={isCategoryModalOpen} 
        onClose={() => setIsCategoryModalOpen(false)} 
        categories={categories}
        addCategory={addCategory}
        updateCategory={updateCategory}
        deleteCategory={deleteCategory}
      />
    </div>
  );
}

function ProductRow({ p, openModal }) {
  const isLowStock = Number(p.stockQty) <= Number(p.minAlert);
  return (
    <div className={`group flex items-center px-4 h-[72px] hover:bg-[var(--color-hover)] transition-colors ${isLowStock ? 'bg-[var(--color-danger)]/5 hover:bg-[var(--color-danger)]/10' : ''}`}>
      
      {/* Stock indicator */}
      <div className="w-[32px] flex items-center shrink-0">
        <StockDot qty={p.stockQty} minAlert={p.minAlert} />
      </div>
      
      {/* Details */}
      <div className="flex-1 min-w-0 pr-4">
        <p className={`text-[15px] font-medium truncate ${isLowStock ? 'text-[var(--color-danger)]' : 'text-[var(--color-text)]'}`}>
          {p.productName}
        </p>
        <p className="text-[12px] text-[var(--color-text-muted)] truncate mt-0.5">
          {p.category} {p.vendor ? `· ${p.vendor}` : ''} · Stock: <span className={isLowStock ? 'font-semibold text-[var(--color-danger)]' : ''}>{p.stockQty}</span>
        </p>
      </div>
      
      {/* Price & Edit */}
      <div className="flex items-center justify-end gap-3 shrink-0 min-w-[100px]">
        <div className="text-right">
          <p className="text-[15px] font-semibold text-[var(--color-primary)]">₹{p.sellingPrice}</p>
          <p className="text-[11px] text-[var(--color-success)]">Margin: ₹{(Number(p.sellingPrice) - Number(p.purchasePrice)).toFixed(0)}</p>
        </div>
        <Tooltip content="Edit Product" position="left">
          <button onClick={() => openModal(p)} className="p-2 rounded-full text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:bg-[var(--color-bg)] transition-all sm:opacity-0 group-hover:opacity-100 focus:opacity-100 outline-none cursor-pointer">
            <Edit2 size={18} />
          </button>
        </Tooltip>
      </div>
      
    </div>
  );
}

function CategoryDropdown({ value, onChange, categories }) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filtered = useMemo(() => {
    if (!search) return categories;
    return categories.filter(c => c.toLowerCase().includes(search.toLowerCase()));
  }, [categories, search]);

  return (
    <div className="relative flex flex-col" ref={dropdownRef}>
      <label className="text-[12px] font-bold text-[var(--color-text-sec)] mb-1.5 ml-1">Category <span className="text-[var(--color-danger)]">*</span></label>
      <div 
        className="w-full h-[44px] px-3 rounded-lg bg-[var(--color-input)] text-[15px] font-medium text-[var(--color-text)] outline-none border border-[var(--color-input-border)] flex items-center justify-between cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className={value ? "text-[var(--color-text)]" : "text-[var(--color-text-muted)]"}>
          {value || 'Select category...'}
        </span>
        <ChevronDown size={16} className={`text-[var(--color-text-muted)] transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </div>
      
      {isOpen && (
        <div className="absolute top-[calc(100%+4px)] left-0 w-full bg-[var(--color-elevated)] border border-[var(--color-border-strong)] rounded-lg shadow-xl z-[9999] overflow-hidden flex flex-col">
          <div className="p-2 border-b border-[var(--color-divider)] bg-[var(--color-bg-sec)]">
            <input 
              type="text" 
              autoFocus
              placeholder="Search or add new..." 
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full h-[36px] px-3 rounded-md bg-[var(--color-input)] text-[14px] outline-none border border-[var(--color-input-border)] focus:border-[var(--color-primary)] transition-colors"
            />
          </div>
          <div className="max-h-[200px] overflow-y-auto p-1">
            {filtered.map(c => (
              <div 
                key={c} 
                className="px-3 py-2 text-[14px] font-medium hover:bg-[var(--color-primary)]/10 hover:text-[var(--color-primary)] rounded-md cursor-pointer transition-colors"
                onClick={() => { onChange(c); setIsOpen(false); setSearch(''); }}
              >
                {c}
              </div>
            ))}
            {search && !categories.some(c => c.toLowerCase() === search.toLowerCase()) && (
              <div 
                className="px-3 py-2 text-[14px] text-[var(--color-primary)] hover:bg-[var(--color-primary)]/10 rounded-md cursor-pointer font-bold flex items-center gap-2"
                onClick={() => { onChange(search); setIsOpen(false); setSearch(''); }}
              >
                <Plus size={14} strokeWidth={3} /> Add "{search}"
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function VendorDropdown({ value, onChange, vendors }) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filtered = useMemo(() => {
    if (!search) return vendors;
    return vendors.filter(c => (c.vendorName || c).toLowerCase().includes(search.toLowerCase()));
  }, [vendors, search]);

  return (
    <div className="relative flex flex-col" ref={dropdownRef}>
      <label className="text-[12px] font-bold text-[var(--color-text-sec)] mb-1.5 ml-1">Vendor <span className="text-[var(--color-text-muted)] font-normal">(Optional)</span></label>
      <div 
        className="w-full h-[44px] px-3 rounded-lg bg-[var(--color-input)] text-[15px] font-medium text-[var(--color-text)] outline-none border border-[var(--color-input-border)] flex items-center justify-between cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className={value ? "text-[var(--color-text)]" : "text-[var(--color-text-muted)]"}>
          {value || 'Select vendor...'}
        </span>
        <ChevronDown size={16} className={`text-[var(--color-text-muted)] transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </div>
      
      {isOpen && (
        <div className="absolute top-[calc(100%+4px)] left-0 w-full bg-[var(--color-elevated)] border border-[var(--color-border-strong)] rounded-lg shadow-xl z-[9999] overflow-hidden flex flex-col">
          <div className="p-2 border-b border-[var(--color-divider)] bg-[var(--color-bg-sec)]">
            <input 
              type="text" 
              autoFocus
              placeholder="Search vendor..." 
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full h-[36px] px-3 rounded-md bg-[var(--color-input)] text-[14px] outline-none border border-[var(--color-input-border)] focus:border-[var(--color-primary)] transition-colors"
            />
          </div>
          <div className="max-h-[200px] overflow-y-auto p-1">
            {filtered.map(c => {
              const vName = c.vendorName || c;
              return (
                <div 
                  key={vName} 
                  className="px-3 py-2 text-[14px] font-medium hover:bg-[var(--color-primary)]/10 hover:text-[var(--color-primary)] rounded-md cursor-pointer transition-colors"
                  onClick={() => { onChange(vName); setIsOpen(false); setSearch(''); }}
                >
                  {vName}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

function CategoriesModal({ isOpen, onClose, categories, addCategory, updateCategory, deleteCategory }) {
  const [newCat, setNewCat] = useState('');
  const { showToast } = useToast();

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!newCat.trim()) return;
    try {
      await addCategory({ categoryName: newCat });
      setNewCat('');
      showToast({ type: 'success', message: 'Category added' });
    } catch (err) {
      showToast({ type: 'error', message: err.message });
    }
  };

  const handleDelete = async (id) => {
    if(!confirm('Are you sure you want to delete this category?')) return;
    try {
      await deleteCategory(id);
      showToast({ type: 'success', message: 'Category deleted' });
    } catch (err) {
      showToast({ type: 'error', message: err.message });
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Manage Categories">
      <div className="space-y-4 pt-2 pb-6">
        <form onSubmit={handleAdd} className="flex gap-2">
          <Input placeholder="New Category Name..." value={newCat} onChange={e => setNewCat(e.target.value)} className="flex-1" />
          <Button type="submit"><Plus size={20} /></Button>
        </form>

        <div className="divide-y divide-[var(--color-divider)] border border-[var(--color-border)] rounded-lg overflow-hidden max-h-[300px] overflow-y-auto">
          {categories.map(c => (
            <div key={c.categoryId} className="flex items-center justify-between p-3 bg-[var(--color-surface)]">
              <span className="text-[14px] font-medium text-[var(--color-text)]">{c.categoryName}</span>
              <button onClick={() => handleDelete(c.categoryId)} className="p-1.5 text-[var(--color-danger)] hover:bg-[var(--color-danger)]/10 rounded-md transition-colors">
                <AlertCircle size={16} />
              </button>
            </div>
          ))}
          {categories.length === 0 && (
            <div className="p-4 text-center text-[var(--color-text-muted)] text-[13px]">No categories found</div>
          )}
        </div>
      </div>
    </Modal>
  );
}
