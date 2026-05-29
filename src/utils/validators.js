/**
 * Validate product form data
 */
export function validateProduct(data) {
  const errors = {};

  if (!data.productName?.trim()) {
    errors.productName = 'Product name is required';
  }

  if (!data.category?.trim()) {
    errors.category = 'Category is required';
  }

  if (data.purchasePrice == null || data.purchasePrice < 0) {
    errors.purchasePrice = 'Valid purchase price required';
  }

  if (data.sellingPrice == null || data.sellingPrice < 0) {
    errors.sellingPrice = 'Valid selling price required';
  }

  if (data.sellingPrice < data.purchasePrice) {
    errors.sellingPrice = 'Selling price cannot be less than purchase price';
  }

  if (data.stockQty == null || data.stockQty < 0) {
    errors.stockQty = 'Valid stock quantity required (0 or more)';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Validate sale form data
 */
export function validateSale(items) {
  if (!items || items.length === 0) {
    return { isValid: false, error: 'Add at least one product' };
  }

  for (const item of items) {
    if (!item.productId) {
      return { isValid: false, error: 'Invalid product selected' };
    }
    if (!item.qty || item.qty <= 0) {
      return { isValid: false, error: `Invalid quantity for ${item.productName}` };
    }
    if (item.qty > item.stockQty) {
      return { isValid: false, error: `Not enough stock for ${item.productName} (Only ${item.stockQty} left)` };
    }
  }

  return { isValid: true, error: null };
}

/**
 * Validate purchase form data
 */
export function validatePurchase(data) {
  const errors = {};

  if (!data.productId) {
    errors.productId = 'Select a product';
  }

  if (!data.qty || data.qty <= 0) {
    errors.qty = 'Enter valid quantity';
  }

  if (data.purchasePrice == null || data.purchasePrice < 0) {
    errors.purchasePrice = 'Enter valid price';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Validate expense form data
 */
export function validateExpense(data) {
  const errors = {};

  if (!data.expenseType?.trim()) {
    errors.expenseType = 'Select expense type';
  }

  if (!data.amount || data.amount <= 0) {
    errors.amount = 'Enter valid amount';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Sanitize string input
 */
export function sanitize(str) {
  if (!str) return '';
  return str.replace(/[<>\"\']/g, '').trim();
}
