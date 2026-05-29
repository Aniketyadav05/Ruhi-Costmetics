import { useState, useCallback } from 'react';
import * as api from '../api/sheets';
import { CACHE_KEYS } from '../utils/constants';
import { CacheManager } from '../cache/cacheManager';
import { useData } from '../context/DataContext';

export function useSales() {
  const [isRecording, setIsRecording] = useState(false);
  const { refresh } = useData();

  const recordSale = useCallback(async (cartItems, paymentMode = 'Cash') => {
    setIsRecording(true);
    try {
      const payload = {
        items: cartItems.map(item => ({
          productId: item.productId,
          productName: item.productName,
          qty: item.qty,
          sellingPrice: item.sellingPrice
        })),
        paymentMode
      };
      
      const res = await api.recordBulkSale(payload);
      if (!res.success) throw new Error(res.error || 'Failed to record sale');
      
      // Bust relevant caches
      CacheManager.delete(CACHE_KEYS.PRODUCTS);
      CacheManager.delete(CACHE_KEYS.DASHBOARD);
      CacheManager.delete(CACHE_KEYS.REPORTS);
      
      // Refresh products in background so UI gets the new stock counts
      refresh();
      return true;
    } catch (error) {
      throw error;
    } finally {
      setIsRecording(false);
    }
  }, [refresh]);

  return {
    recordSale,
    isRecording
  };
}
