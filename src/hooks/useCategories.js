import { useCallback } from 'react';
import { useData } from '../context/DataContext';
import * as api from '../api/sheets';
import { CACHE_KEYS } from '../utils/constants';
import { CacheManager } from '../cache/cacheManager';

export function useCategories() {
  const { categories, setCategories, isInitializing, refresh } = useData();

  const addCategory = useCallback(async (newCategory) => {
    const tempId = `temp_${Date.now()}`;
    const optimistic = { ...newCategory, categoryId: tempId };
    setCategories(prev => [...prev, optimistic]);

    try {
      const res = await api.addCategory(newCategory);
      if (res.success) {
        CacheManager.delete(CACHE_KEYS.CATEGORIES);
        await refresh();
        return true;
      }
      throw new Error(res.error || 'Failed');
    } catch (err) {
      setCategories(prev => prev.filter(c => c.categoryId !== tempId));
      throw err;
    }
  }, [setCategories, refresh]);

  const updateCategory = useCallback(async (updatedCategory) => {
    const original = [...categories];
    setCategories(prev => prev.map(c => c.categoryId === updatedCategory.categoryId ? updatedCategory : c));

    try {
      const res = await api.updateCategory(updatedCategory);
      if (res.success) {
        CacheManager.delete(CACHE_KEYS.CATEGORIES);
        return true;
      }
      throw new Error(res.error || 'Failed');
    } catch (err) {
      setCategories(original);
      throw err;
    }
  }, [categories, setCategories]);

  const deleteCategory = useCallback(async (categoryId) => {
    const original = [...categories];
    setCategories(prev => prev.filter(c => c.categoryId !== categoryId));

    try {
      const res = await api.deleteCategory(categoryId);
      if (res.success) {
        CacheManager.delete(CACHE_KEYS.CATEGORIES);
        return true;
      }
      throw new Error(res.error || 'Failed');
    } catch (err) {
      setCategories(original);
      throw err;
    }
  }, [categories, setCategories]);

  return {
    categories,
    isLoading: isInitializing,
    refetch: refresh,
    addCategory,
    updateCategory,
    deleteCategory
  };
}
