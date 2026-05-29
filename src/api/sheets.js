import { API_URL, API_TOKEN } from '../utils/constants';
import { normalizeDataKeys } from './normalizer';
import { ENDPOINTS } from './endpoints';
import { getMockData } from './mockData'; // I will extract the mock data to a separate file

class ApiError extends Error {
  constructor(message, action) {
    super(message);
    this.name = 'ApiError';
    this.action = action;
  }
}

// Strip null, undefined, and empty string fields
const cleanPayload = (obj) => {
  if (!obj || typeof obj !== 'object') return obj;
  return Object.fromEntries(
    Object.entries(obj).filter(([_, v]) => v !== null && v !== undefined && v !== '')
  );
};

// Request deduplication for GETs
const inFlightRequests = new Map();

/**
 * Unified request gateway
 */
async function request(method, action, payload = null, opts = {}) {
  // Mock mode fallback
  if (!API_URL) {
    if (['getBulkInit', 'getProducts', 'getDashboardStats', 'getDailyReport', 'getMonthlyReport', 'getLowStockProducts', 'searchProducts', 'getCategories', 'getVendors'].includes(action)) {
      console.warn('RUNNING IN MOCK MODE FOR ACTION:', action);
      return getMockData(action, payload);
    }
    throw new ApiError('Demo Mode: Actions disabled. Set VITE_API_URL.', action);
  }

  const url = new URL(API_URL);
  
  if (method === 'GET') {
    url.searchParams.append('action', action);
    url.searchParams.append('token', API_TOKEN);
    if (payload) {
      Object.entries(payload).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          url.searchParams.append(key, value);
        }
      });
    }

    const cacheKey = url.toString();
    
    // Deduplication
    if (inFlightRequests.has(cacheKey)) {
      return inFlightRequests.get(cacheKey);
    }

    const promise = fetch(cacheKey, { method: 'GET', redirect: 'follow' })
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(result => {
        if (!result.success) throw new Error(result.error || 'Request failed');
        if (result.data) result.data = normalizeDataKeys(result.data);
        return result;
      })
      .catch(error => {
        throw new ApiError(error.message, action);
      })
      .finally(() => {
        inFlightRequests.delete(cacheKey);
      });

    inFlightRequests.set(cacheKey, promise);
    return promise;
  } else {
    // POST Request
    const cleanedPayload = cleanPayload(payload);
    
    return fetch(url.toString(), {
      method: 'POST',
      redirect: 'follow',
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify({
        action,
        token: API_TOKEN,
        ...cleanedPayload,
      }),
    })
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(result => {
        if (!result.success) throw new Error(result.error || 'Request failed');
        if (result.data) result.data = normalizeDataKeys(result.data);
        return result;
      })
      .catch(error => {
        throw new ApiError(error.message, action);
      });
  }
}

// ===== API Methods =====
export const getProducts = (opts) => request('GET', ENDPOINTS.GET_PRODUCTS, null, opts);
export const searchProducts = (query, opts) => request('GET', ENDPOINTS.SEARCH_PRODUCTS, { query }, opts);
export const addProduct = (data) => request('POST', ENDPOINTS.ADD_PRODUCT, data);
export const updateProduct = (data) => request('POST', ENDPOINTS.UPDATE_PRODUCT, data);
export const deleteProduct = (productId) => request('POST', ENDPOINTS.DELETE_PRODUCT, { productId });
export const getLowStockProducts = (opts) => request('GET', ENDPOINTS.GET_LOW_STOCK, null, opts);
export const syncProducts = () => request('POST', ENDPOINTS.SYNC_PRODUCTS, {});

export const getBulkInit = (opts) => request('GET', ENDPOINTS.GET_BULK_INIT, null, opts);
export const recordBulkSale = (data) => request('POST', ENDPOINTS.RECORD_BULK_SALE, data);
export const recordPurchase = (data) => request('POST', ENDPOINTS.RECORD_PURCHASE, data);
export const addExpense = (data) => request('POST', ENDPOINTS.ADD_EXPENSE, data);

export const getDashboardStats = (opts) => request('GET', ENDPOINTS.GET_DASHBOARD, null, opts);
export const getDailyReport = (startDate, endDate, opts) => request('GET', ENDPOINTS.GET_DAILY_REPORT, { startDate, endDate }, opts);
export const getMonthlyReport = (month, opts) => request('GET', ENDPOINTS.GET_MONTHLY_REPORT, { month }, opts);

export const getCategories = (opts) => request('GET', ENDPOINTS.GET_CATEGORIES, null, opts);
export const addCategory = (data) => request('POST', ENDPOINTS.ADD_CATEGORY, data);
export const updateCategory = (data) => request('POST', ENDPOINTS.UPDATE_CATEGORY, data);
export const deleteCategory = (categoryId) => request('POST', ENDPOINTS.DELETE_CATEGORY, { categoryId });

export const getVendors = (opts) => request('GET', ENDPOINTS.GET_VENDORS, null, opts);
export const addVendor = (data) => request('POST', ENDPOINTS.ADD_VENDOR, data);
export const updateVendor = (data) => request('POST', ENDPOINTS.UPDATE_VENDOR, data);
export const deleteVendor = (vendorId) => request('POST', ENDPOINTS.DELETE_VENDOR, { vendorId });
