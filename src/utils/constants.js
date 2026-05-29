// ===== API Configuration =====
export const API_URL = import.meta.env.VITE_APPS_SCRIPT_URL || '';
export const API_TOKEN = import.meta.env.VITE_API_TOKEN || '';

// ===== App Constants =====
export const APP_NAME = 'Ruhi Cosmetics';
export const CURRENCY = '₹';
export const CURRENCY_LOCALE = 'en-IN';

// ===== Payment Modes =====
export const PAYMENT_MODES = [
  { value: 'Cash', label: 'Cash / नकद' },
  { value: 'UPI', label: 'UPI' },
  { value: 'Card', label: 'Card / कार्ड' },
  { value: 'Credit', label: 'Credit / उधार' },
];

// ===== Expense Types =====
export const EXPENSE_TYPES = [
  { value: 'Rent', label: 'Rent / किराया' },
  { value: 'Electricity', label: 'Electricity / बिजली' },
  { value: 'Salary', label: 'Salary / वेतन' },
  { value: 'Transport', label: 'Transport / यातायात' },
  { value: 'Packaging', label: 'Packaging / पैकेजिंग' },
  { value: 'Maintenance', label: 'Maintenance / रखरखाव' },
  { value: 'Other', label: 'Other / अन्य' },
];

// ===== Navigation Items =====
export const NAV_ITEMS = [
  { path: '/', label: 'Home', labelHi: 'होम', icon: 'LayoutDashboard' },
  { path: '/products', label: 'Products', labelHi: 'उत्पाद', icon: 'Package' },
  { path: '/sale', label: 'Sale', labelHi: 'बिक्री', icon: 'ShoppingCart' },
  { path: '/reports', label: 'Reports', labelHi: 'रिपोर्ट', icon: 'BarChart3' },
  { path: '/more', label: 'More', labelHi: 'और', icon: 'Menu' },
];

// ===== Cache Keys =====
export const CACHE_KEYS = {
  PRODUCTS: 'v2_cache_products',
  CATEGORIES: 'v2_cache_categories',
  DASHBOARD: 'v2_cache_dashboard',
  VENDORS: 'v2_cache_vendors',
  AUTH: 'cache_auth',
};

// ===== Cache Duration (ms) =====
export const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes
