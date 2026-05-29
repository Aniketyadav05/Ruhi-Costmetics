import { useCallback } from 'react';
import { useData } from '../context/DataContext';
import * as api from '../api/sheets';
import { CACHE_KEYS } from '../utils/constants';
import { CacheManager } from '../cache/cacheManager';

export function useVendors() {
  const { vendors, setVendors, isInitializing, refresh } = useData();

  const addVendor = useCallback(async (newVendor) => {
    const tempId = `temp_${Date.now()}`;
    const optimistic = { ...newVendor, vendorId: tempId };
    setVendors(prev => [...prev, optimistic]);

    try {
      const res = await api.addVendor(newVendor);
      if (res.success) {
        CacheManager.delete(CACHE_KEYS.VENDORS);
        await refresh();
        return true;
      }
      throw new Error(res.error || 'Failed');
    } catch (err) {
      setVendors(prev => prev.filter(v => v.vendorId !== tempId));
      throw err;
    }
  }, [setVendors, refresh]);

  const updateVendor = useCallback(async (updatedVendor) => {
    const original = [...vendors];
    setVendors(prev => prev.map(v => v.vendorId === updatedVendor.vendorId ? updatedVendor : v));

    try {
      const res = await api.updateVendor(updatedVendor);
      if (res.success) {
        CacheManager.delete(CACHE_KEYS.VENDORS);
        return true;
      }
      throw new Error(res.error || 'Failed');
    } catch (err) {
      setVendors(original);
      throw err;
    }
  }, [vendors, setVendors]);

  const deleteVendor = useCallback(async (vendorId) => {
    const original = [...vendors];
    setVendors(prev => prev.filter(v => v.vendorId !== vendorId));

    try {
      const res = await api.deleteVendor(vendorId);
      if (res.success) {
        CacheManager.delete(CACHE_KEYS.VENDORS);
        return true;
      }
      throw new Error(res.error || 'Failed');
    } catch (err) {
      setVendors(original);
      throw err;
    }
  }, [vendors, setVendors]);

  return {
    vendors,
    isLoading: isInitializing,
    refetch: refresh,
    addVendor,
    updateVendor,
    deleteVendor
  };
}
