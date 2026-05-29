import { useState, useMemo } from 'react';
import { Search, Plus, Edit2, AlertCircle, Phone, Mail, MapPin, FileText } from 'lucide-react';
import { useVendors } from '../../hooks/useVendors';
import { useToast } from '../../components/ui/ToastProvider';
import Header from '../../components/layout/Header';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Modal } from '../../components/ui/Modal';
import { Skeleton } from '../../components/ui/Skeleton';
import { Tooltip } from '../../components/ui/Tooltip';

export default function VendorsPage() {
  const { vendors, isLoading, addVendor, updateVendor } = useVendors();
  const { showToast } = useToast();
  
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingVendor, setEditingVendor] = useState(null);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    vendorName: '', contactPerson: '', mobile: '', whatsapp: '',
    email: '', address: '', gstNumber: '', notes: ''
  });

  const filtered = useMemo(() => {
    return (vendors || []).filter(v => {
      const matchesSearch = String(v.vendorName || '').toLowerCase().includes(search.toLowerCase()) 
        || String(v.contactPerson || '').toLowerCase().includes(search.toLowerCase())
        || String(v.mobile || '').includes(search);
      return matchesSearch;
    });
  }, [vendors, search]);

  const openModal = (vendor = null) => {
    if (vendor) {
      setEditingVendor(vendor);
      setFormData(vendor);
    } else {
      setEditingVendor(null);
      setFormData({
        vendorName: '', contactPerson: '', mobile: '', whatsapp: '',
        email: '', address: '', gstNumber: '', notes: ''
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editingVendor) {
        await updateVendor(formData);
        showToast({ type: 'success', message: 'Vendor updated successfully' });
      } else {
        await addVendor(formData);
        showToast({ type: 'success', message: 'Vendor added successfully' });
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
      <Header title="Vendors" maxWidth="max-w-5xl mx-auto" />
      
      {/* Sticky Top Section */}
      <div className="sticky top-[56px] sm:top-[64px] z-10 bg-[var(--color-bg)]/80 backdrop-blur-md border-b border-[var(--color-divider)]">
        <div className="p-4 sm:p-[var(--space-6)] space-y-4 max-w-5xl mx-auto w-full">
          <div className="flex gap-2">
            <Input
              icon={Search}
              placeholder="Search vendor name, person, or phone..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1"
            />
            <Button onClick={() => openModal()} className="px-3" aria-label="Add Vendor">
              <Plus size={20} className="sm:mr-2" />
              <span className="hidden sm:inline">Add Vendor</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Flat List */}
      <div className="flex-1 overflow-y-auto pb-safe">
        <div className="max-w-5xl mx-auto w-full px-4 sm:px-[var(--space-6)] pt-4 pb-12">
          {isLoading ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {Array(4).fill(0).map((_, i) => (
                <div key={i} className="bg-[var(--color-surface)] rounded-xl border border-[var(--color-border)] p-4 h-[120px]">
                  <Skeleton className="h-[20px] w-[180px] mb-3" />
                  <Skeleton className="h-[14px] w-[120px] mb-2" />
                  <Skeleton className="h-[14px] w-[140px]" />
                </div>
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20 flex flex-col items-center">
               <div className="w-12 h-12 rounded-full bg-[var(--color-bg-sec)] flex items-center justify-center text-[var(--color-text-muted)] mb-3">
                 <AlertCircle size={24} />
               </div>
               <p className="text-[var(--color-text-muted)] text-[14px]">No vendors found</p>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {filtered.map(v => (
                <div key={v.vendorId} className="group relative bg-[var(--color-surface)] rounded-xl border border-[var(--color-border)] shadow-sm hover:shadow-md transition-shadow overflow-hidden">
                  <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-[16px] text-[var(--color-text)] truncate pr-8">{v.vendorName}</h3>
                      <button onClick={() => openModal(v)} className="absolute top-3 right-3 p-2 rounded-full text-[var(--color-text-muted)] hover:text-[var(--color-primary)] hover:bg-[var(--color-primary)]/10 transition-colors">
                        <Edit2 size={16} />
                      </button>
                    </div>
                    
                    {v.contactPerson && (
                      <p className="text-[14px] text-[var(--color-text-sec)] font-medium mb-3">{v.contactPerson}</p>
                    )}

                    <div className="space-y-1.5">
                      {v.mobile && (
                        <div className="flex items-center text-[13px] text-[var(--color-text-muted)]">
                          <Phone size={14} className="mr-2 shrink-0" />
                          <span className="truncate">{v.mobile}</span>
                        </div>
                      )}
                      {v.email && (
                        <div className="flex items-center text-[13px] text-[var(--color-text-muted)]">
                          <Mail size={14} className="mr-2 shrink-0" />
                          <span className="truncate">{v.email}</span>
                        </div>
                      )}
                      {v.address && (
                        <div className="flex items-center text-[13px] text-[var(--color-text-muted)]">
                          <MapPin size={14} className="mr-2 shrink-0" />
                          <span className="truncate">{v.address}</span>
                        </div>
                      )}
                      {v.gstNumber && (
                        <div className="flex items-center text-[13px] text-[var(--color-text-muted)]">
                          <FileText size={14} className="mr-2 shrink-0" />
                          <span className="truncate">GST: <span className="font-medium text-[var(--color-text)]">{v.gstNumber}</span></span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => !saving && setIsModalOpen(false)} title={editingVendor ? 'Edit Vendor' : 'Add Vendor'}>
        <form onSubmit={handleSubmit} className="space-y-4 pt-2 pb-6">
          <Input label="Vendor Name / Company" required value={formData.vendorName} onChange={e => setFormData({...formData, vendorName: e.target.value})} />
          <Input label="Contact Person" value={formData.contactPerson} onChange={e => setFormData({...formData, contactPerson: e.target.value})} />
          
          <div className="grid grid-cols-2 gap-4">
            <Input label="Mobile" value={formData.mobile} onChange={e => setFormData({...formData, mobile: e.target.value})} />
            <Input label="WhatsApp" value={formData.whatsapp} onChange={e => setFormData({...formData, whatsapp: e.target.value})} />
          </div>
          
          <Input label="Email Address" type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
          <Input label="Physical Address" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} />
          <Input label="GST Number" value={formData.gstNumber} onChange={e => setFormData({...formData, gstNumber: e.target.value})} />
          
          <div className="flex flex-col">
            <label className="text-[12px] font-bold text-[var(--color-text-sec)] mb-1.5 ml-1">Notes</label>
            <textarea 
              className="w-full min-h-[80px] p-3 rounded-lg bg-[var(--color-input)] text-[15px] font-medium text-[var(--color-text)] outline-none border border-[var(--color-input-border)] focus:border-[var(--color-primary)] focus:bg-[var(--color-surface)] transition-colors resize-y"
              value={formData.notes}
              onChange={e => setFormData({...formData, notes: e.target.value})}
              placeholder="Any additional information..."
            />
          </div>

          <div className="pt-4">
            <Button type="submit" className="w-full" isLoading={saving}>
              {editingVendor ? 'Save Changes' : 'Create Vendor'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
