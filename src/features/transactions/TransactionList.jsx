import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { useAppContext } from '../../context/AppContext';
import { Search, Plus, Trash2, ArrowUpDown } from 'lucide-react';
import TransactionForm from './TransactionForm';

export default function TransactionList() {
  const { transactions, role, deleteTransaction } = useAppContext();
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [sortField, setSortField] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');

  const categories = useMemo(() => {
    const cats = new Set(transactions.map(t => t.category));
    return Array.from(cats);
  }, [transactions]);

  const filteredAndSorted = useMemo(() => {
    let result = [...transactions];

    if (search) {
      const lowerSearch = search.toLowerCase();
      result = result.filter(t => 
        t.title.toLowerCase().includes(lowerSearch) || 
        t.category.toLowerCase().includes(lowerSearch)
      );
    }

    if (typeFilter !== 'all') {
      result = result.filter(t => t.type === typeFilter);
    }

    if (categoryFilter !== 'all') {
      result = result.filter(t => t.category === categoryFilter);
    }

    result.sort((a, b) => {
      let comparison = 0;
      if (sortField === 'date') {
        comparison = new Date(a.date) - new Date(b.date);
      } else if (sortField === 'amount') {
        comparison = a.amount - b.amount;
      }
      return sortOrder === 'desc' ? -comparison : comparison;
    });

    return result;
  }, [transactions, search, typeFilter, categoryFilter, sortField, sortOrder]);

  const toggleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  };

  return (
    <Card className="mt-6">
      <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <CardTitle>Recent Transactions</CardTitle>
        {role === 'admin' && (
          <button 
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors focus:ring-2 focus:ring-offset-2 focus:ring-primary outline-none"
          >
            <Plus size={16} />
            Add Transaction
          </button>
        )}
      </CardHeader>
      
      <CardContent>
        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <input 
              type="text" 
              placeholder="Search transactions..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm"
            />
          </div>
          <div className="flex gap-2">
            <select 
              value={typeFilter} 
              onChange={(e) => setTypeFilter(e.target.value)}
              className="px-3 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm cursor-pointer"
            >
              <option value="all">All Types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
            <select 
              value={categoryFilter} 
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-3 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm cursor-pointer min-w-[140px]"
            >
              <option value="all">All Categories</option>
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-muted-foreground uppercase bg-muted/50 border-b border-border">
              <tr>
                <th className="px-4 py-3 cursor-pointer hover:text-foreground transition-colors group" onClick={() => toggleSort('date')}>
                  <div className="flex items-center gap-1">Date <ArrowUpDown size={12} className="opacity-50 group-hover:opacity-100" /></div>
                </th>
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3 text-right cursor-pointer hover:text-foreground transition-colors group" onClick={() => toggleSort('amount')}>
                  <div className="flex items-center justify-end gap-1">Amount <ArrowUpDown size={12} className="opacity-50 group-hover:opacity-100" /></div>
                </th>
                {role === 'admin' && <th className="px-4 py-3 text-right">Actions</th>}
              </tr>
            </thead>
            <tbody>
              {filteredAndSorted.length > 0 ? (
                filteredAndSorted.map(t => (
                  <tr key={t.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors last:border-0 grow transform">
                    <td className="px-4 py-4 whitespace-nowrap">{t.date}</td>
                    <td className="px-4 py-4 font-medium text-foreground">{t.title}</td>
                    <td className="px-4 py-4">
                      <span className="bg-secondary/50 px-2 py-1 rounded-full text-xs box-border border-border border">
                        {t.category}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${t.type === 'income' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'}`}>
                        {t.type}
                      </span>
                    </td>
                    <td className={`px-4 py-4 text-right font-semibold ${t.type === 'income' ? 'text-emerald-500' : ''}`}>
                      {t.type === 'income' ? '+' : '-'}${t.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </td>
                    {role === 'admin' && (
                      <td className="px-4 py-4 text-right">
                        <button 
                          onClick={() => deleteTransaction(t.id)}
                          className="text-muted-foreground hover:text-rose-500 transition-colors p-1 rounded-md hover:bg-rose-500/10"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    )}
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={role === 'admin' ? 6 : 5} className="px-4 py-12 text-center text-muted-foreground bg-card">
                    <div className="flex flex-col items-center justify-center space-y-2">
                      <Search size={24} className="opacity-50" />
                      <p>No transactions found matching your criteria.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </CardContent>

      {showForm && role === 'admin' && (
        <TransactionForm onClose={() => setShowForm(false)} />
      )}
    </Card>
  );
}
