const CACHE_VERSION = 'v3';

export const CacheManager = {
  get(key) {
    const raw = localStorage.getItem(`${CACHE_VERSION}_${key}`);
    if (!raw) return null;
    try {
      const { data, expiresAt } = JSON.parse(raw);
      if (Date.now() > expiresAt) {
        this.delete(key);
        return null;
      }
      return data;
    } catch {
      return null;
    }
  },
  
  set(key, data, ttlMs = 5 * 60 * 1000) {
    try {
      localStorage.setItem(`${CACHE_VERSION}_${key}`, JSON.stringify({
        data,
        expiresAt: Date.now() + ttlMs,
        cachedAt: Date.now()
      }));
    } catch {
      // Storage full, ignore caching
    }
  },
  
  delete(key) {
    localStorage.removeItem(`${CACHE_VERSION}_${key}`);
  },
  
  bustAll() {
    Object.keys(localStorage).forEach(k => {
      if (k.startsWith(`${CACHE_VERSION}_`)) {
        localStorage.removeItem(k);
      }
    });
  },
  
  isStale(key) {
    return this.get(key) === null;
  }
};
