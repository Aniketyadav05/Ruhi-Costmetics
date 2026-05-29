import { useCache } from './useCache';
import * as api from '../api/sheets';
import { CACHE_KEYS } from '../utils/constants';

export function useDashboard() {
  const { data: stats, isLoading, error, refetch } = useCache(
    CACHE_KEYS.DASHBOARD,
    api.getDashboardStats
  );

  return {
    stats,
    isLoading,
    error,
    refetch
  };
}
