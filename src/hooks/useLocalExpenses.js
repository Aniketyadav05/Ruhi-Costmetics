import { useState, useEffect } from 'react';

// Use a simple local storage mechanism to persist local session history for expenses
export function useLocalExpenses() {
  const [history, setHistory] = useState(() => {
    try {
      const stored = localStorage.getItem('local_expenses_history');
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('local_expenses_history', JSON.stringify(history));
  }, [history]);

  const addLocalExpense = (expense) => {
    const newExpense = {
      ...expense,
      id: Date.now().toString(),
      date: new Date().toISOString(),
    };
    setHistory((prev) => [newExpense, ...prev].slice(0, 50)); // keep last 50
  };

  const clearHistory = () => setHistory([]);

  return { history, addLocalExpense, clearHistory };
}
