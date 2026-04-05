import React, { createContext, useContext, useState, useEffect } from 'react';

// Sample mock data for initialization
const initialTransactions = [
  { id: 1, date: '2023-11-01', amount: 3500, category: 'Salary', type: 'income', title: 'Monthly Salary' },
  { id: 2, date: '2023-11-02', amount: 1500, category: 'Housing', type: 'expense', title: 'Rent Payment' },
  { id: 3, date: '2023-11-05', amount: 120, category: 'Food', type: 'expense', title: 'Groceries' },
  { id: 4, date: '2023-11-10', amount: 60, category: 'Utilities', type: 'expense', title: 'Internet Bill' },
  { id: 5, date: '2023-11-12', amount: 200, category: 'Entertainment', type: 'expense', title: 'Concert Tickets' },
  { id: 6, date: '2023-11-20', amount: 300, category: 'Freelance', type: 'income', title: 'Web Project' },
  { id: 7, date: '2023-11-22', amount: 45, category: 'Food', type: 'expense', title: 'Dinner Out' },
];

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Theme State
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });

  // Role State: 'viewer' | 'admin'
  const [role, setRole] = useState(() => {
    return localStorage.getItem('role') || 'viewer';
  });

  // Transactions State
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('transactions');
    return saved ? JSON.parse(saved) : initialTransactions;
  });

  // Theme Effect
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('role', role);
  }, [role]);

  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  const toggleTheme = () => setTheme(t => t === 'light' ? 'dark' : 'light');
  
  const addTransaction = (t) => {
    if (role !== 'admin') return;
    const newTransaction = { ...t, id: Date.now() };
    setTransactions(prev => [newTransaction, ...prev]);
  };

  const deleteTransaction = (id) => {
    if (role !== 'admin') return;
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  return (
    <AppContext.Provider 
      value={{ 
        theme, toggleTheme, 
        role, setRole, 
        transactions, addTransaction, deleteTransaction 
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
