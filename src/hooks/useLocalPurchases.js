import { useState, useEffect } from 'react';

export function useLocalPurchases() {
  const [history, setHistory] = useState(() => {
    try {
      const stored = localStorage.getItem('local_purchases_history');
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('local_purchases_history', JSON.stringify(history));
  }, [history]);

  const addLocalPurchase = (purchase) => {
    const newPurchase = {
      ...purchase,
      id: Date.now().toString(),
      date: new Date().toISOString(),
    };
    setHistory((prev) => [newPurchase, ...prev].slice(0, 50));
  };

  const clearHistory = () => setHistory([]);

  return { history, addLocalPurchase, clearHistory };
}
