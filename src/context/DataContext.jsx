import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { getBulkInit } from '../api/sheets';
import { CacheManager } from '../cache/cacheManager';
import { CACHE_KEYS } from '../utils/constants';

const DataContext = createContext(null);

export function DataProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [isInitializing, setIsInitializing] = useState(true);

  // Background refresh logic
  useEffect(() => {
    let timeout;
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        // If app becomes visible, consider cache stale if it's been a while
        CacheManager.bustAll();
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  const initData = useCallback(async (force = false) => {
    setIsInitializing(true);
    try {
      const pProducts = (!force && CacheManager.get(CACHE_KEYS.PRODUCTS))
        ? Promise.resolve(CacheManager.get(CACHE_KEYS.PRODUCTS))
        : null;

      const pCategories = (!force && CacheManager.get(CACHE_KEYS.CATEGORIES))
        ? Promise.resolve(CacheManager.get(CACHE_KEYS.CATEGORIES))
        : null;
        
      const pDashboard = (!force && CacheManager.get(CACHE_KEYS.DASHBOARD))
        ? Promise.resolve(CacheManager.get(CACHE_KEYS.DASHBOARD))
        : null;

      const pVendors = (!force && CacheManager.get(CACHE_KEYS.VENDORS))
        ? Promise.resolve(CacheManager.get(CACHE_KEYS.VENDORS))
        : null;

      // If any of them are missing, fetch all together via bulkInit
      if (!pProducts || !pCategories || !pDashboard || !pVendors) {
         const res = await getBulkInit();
         if (res.success && res.data) {
            CacheManager.set(CACHE_KEYS.PRODUCTS, res.data.products);
            CacheManager.set(CACHE_KEYS.CATEGORIES, res.data.categories);
            CacheManager.set(CACHE_KEYS.DASHBOARD, res.data.dashboard);
            CacheManager.set(CACHE_KEYS.VENDORS, res.data.vendors);
            setProducts(res.data.products || []);
            setCategories(res.data.categories || []);
            setVendors(res.data.vendors || []);
         }
      } else {
         const [prodData, catData, vendorData] = await Promise.all([pProducts, pCategories, pVendors]);
         setProducts(prodData || []);
         setCategories(catData || []);
         setVendors(vendorData || []);
      }
    } catch (err) {
      console.error('Init data failed', err);
    } finally {
      setIsInitializing(false);
    }
  }, []);

  useEffect(() => {
    initData();
  }, [initData]);

  return (
    <DataContext.Provider value={{
      products,
      setProducts,
      categories,
      setCategories,
      vendors,
      setVendors,
      isInitializing,
      refresh: () => initData(true)
    }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) throw new Error('useData must be used within DataProvider');
  return context;
}
