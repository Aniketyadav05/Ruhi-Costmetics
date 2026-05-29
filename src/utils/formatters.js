import { CURRENCY, CURRENCY_LOCALE } from './constants';

/**
 * Format number as Indian currency (₹)
 */
export function formatCurrency(amount) {
  if (amount == null || isNaN(amount)) return `${CURRENCY}0`;
  return new Intl.NumberFormat(CURRENCY_LOCALE, {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Format number with commas (Indian style: 1,00,000)
 */
export function formatNumber(num) {
  if (num == null || isNaN(num)) return '0';
  return new Intl.NumberFormat(CURRENCY_LOCALE).format(num);
}

/**
 * Format date for display
 */
export function formatDate(dateStr) {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toLocaleDateString(CURRENCY_LOCALE, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

/**
 * Format date as short (DD/MM)
 */
export function formatDateShort(dateStr) {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toLocaleDateString(CURRENCY_LOCALE, {
    day: '2-digit',
    month: '2-digit',
  });
}

/**
 * Format time for display
 */
export function formatTime(dateStr) {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toLocaleTimeString(CURRENCY_LOCALE, {
    hour: '2-digit',
    minute: '2-digit',
  });
}

/**
 * Get today's date in YYYY-MM-DD format
 */
export function getTodayDate() {
  return new Date().toISOString().split('T')[0];
}

/**
 * Get current month in YYYY-MM format
 */
export function getCurrentMonth() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
}

/**
 * Truncate text with ellipsis
 */
export function truncate(str, length = 20) {
  if (!str) return '';
  return str.length > length ? str.substring(0, length) + '...' : str;
}

/**
 * Generate a simple ID with prefix
 */
export function generateId(prefix = 'ID') {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 6);
  return `${prefix}-${timestamp}${random}`.toUpperCase();
}

/**
 * Calculate profit from sale
 */
export function calculateProfit(sellingPrice, purchasePrice, qty) {
  return (sellingPrice - purchasePrice) * qty;
}

/**
 * Get greeting based on time of day
 */
export function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning ☀️';
  if (hour < 17) return 'Good Afternoon 🌤️';
  return 'Good Evening 🌙';
}
