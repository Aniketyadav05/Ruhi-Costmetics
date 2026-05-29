import { useCallback } from 'react';
import { useData } from '../context/DataContext';
import * as api from '../api/sheets';
import { CACHE_KEYS } from '../utils/constants';
import { CacheManager } from '../cache/cacheManager';

export function useProducts() {
  const { products, setProducts, categories, isInitializing, refresh } = useData();

  const addProduct = useCallback(async (newProduct) => {
    const tempId = `temp_${Date.now()}`;
    const optimisticProduct = { ...newProduct, productId: tempId };

    setProducts(prev => [...prev, optimisticProduct]);

    try {
      const res = await api.addProduct(newProduct);
      if (res.success) {
        CacheManager.delete(CACHE_KEYS.PRODUCTS);
        CacheManager.delete(CACHE_KEYS.DASHBOARD);
        await refresh(); // Silently refresh all to get accurate IDs
        return true;
      }
      throw new Error(res.error || 'Failed');
    } catch (err) {
      setProducts(prev => prev.filter(p => p.productId !== tempId));
      throw err;
    }
  }, [setProducts, refresh]);

  const updateProduct = useCallback(async (updatedProduct) => {
    const originalProducts = [...products];
    setProducts(prev => prev.map(p => p.productId === updatedProduct.productId ? updatedProduct : p));

    try {
      const res = await api.updateProduct(updatedProduct);
      if (res.success) {
        CacheManager.delete(CACHE_KEYS.PRODUCTS);
        return true;
      }
      throw new Error(res.error || 'Failed');
    } catch (err) {
      setProducts(originalProducts);
      throw err;
    }
  }, [products, setProducts]);

  const deleteProduct = useCallback(async (productId) => {
    const originalProducts = [...products];
    setProducts(prev => prev.filter(p => p.productId !== productId));

    try {
      const res = await api.deleteProduct(productId);
      if (res.success) {
        CacheManager.delete(CACHE_KEYS.PRODUCTS);
        CacheManager.delete(CACHE_KEYS.DASHBOARD);
        return true;
      }
      throw new Error(res.error || 'Failed');
    } catch (err) {
      setProducts(originalProducts);
      throw err;
    }
  }, [products, setProducts]);

  const syncProducts = useCallback(async () => {
    try {
      const res = await api.syncProducts();
      if (res.success) {
        CacheManager.delete(CACHE_KEYS.PRODUCTS);
        CacheManager.delete(CACHE_KEYS.DASHBOARD);
        await refresh();
        return res;
      }
      throw new Error(res.error || 'Sync Failed');
    } catch (err) {
      throw err;
    }
  }, [refresh]);

  return {
    products,
    categories,
    isLoading: isInitializing,
    refetch: refresh,
    addProduct,
    updateProduct,
    deleteProduct,
    syncProducts
  };
}
