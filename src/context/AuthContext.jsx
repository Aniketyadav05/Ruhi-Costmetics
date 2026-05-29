import { createContext, useContext, useState, useEffect } from 'react';
import { CACHE_KEYS } from '../utils/constants';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [shopName, setShopName] = useState('Ruhi Cosmetics');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is already logged in
    const saved = localStorage.getItem(CACHE_KEYS.AUTH);
    if (saved) {
      try {
        const data = JSON.parse(saved);
        setIsAuthenticated(true);
        setShopName(data.shopName || 'Ruhi Cosmetics');
      } catch (e) {
        localStorage.removeItem(CACHE_KEYS.AUTH);
      }
    }
    setLoading(false);
  }, []);

  const login = (pin, name) => {
    // Simple PIN-based auth
    const authData = { shopName: name || shopName, loggedInAt: new Date().toISOString() };
    localStorage.setItem(CACHE_KEYS.AUTH, JSON.stringify(authData));
    setIsAuthenticated(true);
    setShopName(name || shopName);
  };

  const logout = () => {
    localStorage.removeItem(CACHE_KEYS.AUTH);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, shopName, loading, login, logout, setShopName }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
