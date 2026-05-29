export function getMockData(action, params) {
  const today = new Date().toISOString().split('T')[0];

  const mockProducts = [
    { productId: 'PRD-001', productName: 'Lakme Foundation', category: 'Face', purchasePrice: 280, sellingPrice: 450, stockQty: 25, minStockAlert: 5, barcode: '8901030123456', createdAt: today },
    { productId: 'PRD-002', productName: 'Maybelline Mascara', category: 'Eyes', purchasePrice: 180, sellingPrice: 350, stockQty: 3, minStockAlert: 5, barcode: '8901030123457', createdAt: today },
    { productId: 'PRD-003', productName: 'Nykaa Lipstick Matte', category: 'Lips', purchasePrice: 150, sellingPrice: 299, stockQty: 40, minStockAlert: 10, barcode: '8901030123458', createdAt: today },
    { productId: 'PRD-004', productName: 'Himalaya Face Wash', category: 'Skin Care', purchasePrice: 85, sellingPrice: 150, stockQty: 60, minStockAlert: 15, barcode: '8901030123459', createdAt: today },
    { productId: 'PRD-005', productName: 'Biotique Shampoo', category: 'Hair', purchasePrice: 120, sellingPrice: 210, stockQty: 2, minStockAlert: 5, barcode: '8901030123460', createdAt: today },
    { productId: 'PRD-006', productName: 'Dove Body Lotion', category: 'Skin Care', purchasePrice: 160, sellingPrice: 280, stockQty: 30, minStockAlert: 8, barcode: '8901030123461', createdAt: today },
    { productId: 'PRD-007', productName: 'Colorbar Nail Polish', category: 'Nails', purchasePrice: 90, sellingPrice: 175, stockQty: 45, minStockAlert: 10, barcode: '8901030123462', createdAt: today },
    { productId: 'PRD-008', productName: 'Mamaearth Sunscreen', category: 'Skin Care', purchasePrice: 200, sellingPrice: 349, stockQty: 18, minStockAlert: 5, barcode: '8901030123463', createdAt: today },
  ];

  const mockCategories = [
    { categoryId: 'CAT-001', categoryName: 'Face' },
    { categoryId: 'CAT-002', categoryName: 'Eyes' },
    { categoryId: 'CAT-003', categoryName: 'Lips' },
    { categoryId: 'CAT-004', categoryName: 'Skin Care' },
    { categoryId: 'CAT-005', categoryName: 'Hair' },
    { categoryId: 'CAT-006', categoryName: 'Nails' },
  ];

  switch (action) {
    case 'getProducts':
      return Promise.resolve({ success: true, data: mockProducts });

    case 'searchProducts': {
      const query = (params?.query || '').toLowerCase();
      const filtered = mockProducts.filter(p =>
        p.productName.toLowerCase().includes(query) ||
        p.barcode?.includes(query)
      );
      return Promise.resolve({ success: true, data: filtered });
    }

    case 'getLowStockProducts':
      return Promise.resolve({ success: true, data: mockProducts.filter(p => p.stockQty <= p.minStockAlert) });

    case 'getCategories':
      return Promise.resolve({ success: true, data: mockCategories });

    case 'getDashboardStats':
      return Promise.resolve({
        success: true,
        data: {
          todaySales: 4250,
          todayProfit: 1380,
          monthlySales: 87500,
          monthlyProfit: 28400,
          lowStockCount: 2,
          totalInventoryValue: 42650,
          recentSales: [
            { date: getDateOffset(-6), total: 3200 },
            { date: getDateOffset(-5), total: 5100 },
            { date: getDateOffset(-4), total: 2800 },
            { date: getDateOffset(-3), total: 6400 },
            { date: getDateOffset(-2), total: 4100 },
            { date: getDateOffset(-1), total: 5800 },
            { date: getDateOffset(0), total: 4250 },
          ],
        },
      });

    case 'getDailyReport':
      return Promise.resolve({
        success: true,
        data: Array.from({ length: 7 }, (_, i) => ({
          date: getDateOffset(-6 + i),
          totalSales: 2000 + Math.floor(Math.random() * 5000),
          totalProfit: 800 + Math.floor(Math.random() * 2000),
          totalExpenses: 200 + Math.floor(Math.random() * 500),
          netProfit: 600 + Math.floor(Math.random() * 1500),
        })),
      });

    case 'getMonthlyReport':
      return Promise.resolve({
        success: true,
        data: {
          totalSales: 87500,
          totalProfit: 28400,
          totalExpenses: 12000,
          netProfit: 16400,
          salesByDay: Array.from({ length: 30 }, (_, i) => ({
            date: getDateOffset(-29 + i),
            sales: 1500 + Math.floor(Math.random() * 5000),
          })),
        },
      });

    case 'addProduct':
    case 'updateProduct':
    case 'deleteProduct':
    case 'recordSale':
    case 'recordPurchase':
    case 'addExpense':
    case 'addCategory':
    case 'addVendor':
      return Promise.resolve({ success: true, message: 'Operation successful' });

    default:
      return Promise.resolve({ success: true, data: [] });
  }
}

function getDateOffset(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
}
