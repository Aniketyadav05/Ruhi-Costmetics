import { useState, useEffect, useCallback } from 'react';
import { CacheManager } from '../cache/cacheManager';

export function useCache(key, fetcher, ttlMs = 5 * 60 * 1000) {
  const [data, setData] = useState(() => CacheManager.get(key));
  const [isLoading, setIsLoading] = useState(!data);
  const [error, setError] = useState(null);

  const fetchAndCache = useCallback(async (force = false) => {
    if (!force) {
      const cached = CacheManager.get(key);
      if (cached) {
        setData(cached);
        setIsLoading(false);
        return cached;
      }
    }

    setIsLoading(true);
    setError(null);
    try {
      const result = await fetcher();
      if (result && result.success) {
        CacheManager.set(key, result.data, ttlMs);
        setData(result.data);
        return result.data;
      }
      throw new Error(result?.error || 'Failed to fetch');
    } catch (err) {
      setError(err);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, [key, fetcher, ttlMs]);

  useEffect(() => {
    if (!data) {
      fetchAndCache();
    }
  }, [fetchAndCache, data]);

  const bust = useCallback(() => {
    CacheManager.delete(key);
  }, [key]);

  return { data, setData, isLoading, error, refetch: () => fetchAndCache(true), bust };
}
