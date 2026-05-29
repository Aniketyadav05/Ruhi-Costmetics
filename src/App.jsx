import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import { UIProvider } from './context/UIContext';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './components/ui/ToastProvider';
import AppLayout from './components/layout/AppLayout';
import CommandPalette from './components/ui/CommandPalette';

// Features
import LoginPage from './features/dashboard/LoginPage'; // Wait, let me check where I moved LoginPage. I didn't move it!
import DashboardPage from './features/dashboard/DashboardPage';
import InventoryPage from './features/inventory/InventoryPage';
import BillingPage from './features/billing/BillingPage';
import PurchasesPage from './features/inventory/PurchasesPage';
import ExpensesPage from './features/inventory/ExpensesPage';
import VendorsPage from './features/vendors/VendorsPage';
import ReportsPage from './features/reports/ReportsPage';
import SettingsPage from './features/dashboard/SettingsPage';
import { PageLoader } from './components/ui/Loader';

function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();

  if (loading) return <PageLoader />;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return children;
}

function AppRoutes() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) return <PageLoader />;

  return (
    <Routes>
      <Route
        path="/login"
        element={isAuthenticated ? <Navigate to="/" replace /> : <LoginPage />}
      />
      <Route element={
        <ProtectedRoute>
          <DataProvider>
            <UIProvider>
              <AppLayout />
              <CommandPalette />
            </UIProvider>
          </DataProvider>
        </ProtectedRoute>
      }>
        <Route index element={<DashboardPage />} />
        <Route path="/products" element={<InventoryPage />} />
        <Route path="/sale" element={<BillingPage />} />
        <Route path="/purchases" element={<PurchasesPage />} />
        <Route path="/expenses" element={<ExpensesPage />} />
        <Route path="/vendors" element={<VendorsPage />} />
        <Route path="/reports" element={<ReportsPage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <BrowserRouter>
          <AuthProvider>
            <AppRoutes />
          </AuthProvider>
        </BrowserRouter>
      </ToastProvider>
    </ThemeProvider>
  );
}
