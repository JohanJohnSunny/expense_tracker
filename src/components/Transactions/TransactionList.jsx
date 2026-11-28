import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import TransactionItem from './TransactionItem';

const FILTER_OPTIONS = ['All', 'Income', 'Expense'];

export default function TransactionList({ transactions, onEdit, onDelete }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredTransactions = useMemo(() => {
    return transactions.filter((t) => {
      const matchesSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter =
        activeFilter === 'All' ||
        (activeFilter === 'Income' && t.type === 'income') ||
        (activeFilter === 'Expense' && t.type === 'expense');
      return matchesSearch && matchesFilter;
    });
  }, [transactions, searchQuery, activeFilter]);

  // Group by date
  const groupedTransactions = useMemo(() => {
    const groups = {};
    filteredTransactions.forEach((t) => {
      const dateKey = t.date || 'Unknown';
      if (!groups[dateKey]) groups[dateKey] = [];
      groups[dateKey].push(t);
    });
    return Object.entries(groups).sort(([a], [b]) => new Date(b) - new Date(a));
  }, [filteredTransactions]);

  return (
    <div id="transaction-list" className="space-y-4">
      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input
            id="search-transactions"
            type="text"
            placeholder="Search transactions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-zinc-900/60 border border-zinc-800/50 rounded-xl text-zinc-100 placeholder-zinc-500 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/50 transition-all"
          />
        </div>

        <div className="flex bg-zinc-900/60 border border-zinc-800/50 rounded-xl p-1">
          {FILTER_OPTIONS.map((filter) => (
            <button
              key={filter}
              id={`filter-${filter.toLowerCase()}`}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-lg text-xs font-medium transition-all duration-200 ${
                activeFilter === filter
                  ? 'bg-violet-500/20 text-violet-400'
                  : 'text-zinc-400 hover:text-zinc-300'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Transaction List */}
      {groupedTransactions.length === 0 ? (
        <div className="text-center py-16">
          <SlidersHorizontal className="w-12 h-12 text-zinc-700 mx-auto mb-4" />
          <p className="text-zinc-500 text-lg">No transactions found</p>
          <p className="text-zinc-600 text-sm mt-1">
            {searchQuery || activeFilter !== 'All'
              ? 'Try adjusting your search or filters'
              : 'Add your first transaction to get started'}
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {groupedTransactions.map(([date, txns]) => (
            <div key={date}>
              <h3 className="text-xs font-medium text-zinc-500 uppercase tracking-wider mb-2 px-1">
                {new Date(date).toLocaleDateString('en-US', {
                  weekday: 'long',
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </h3>
              <div className="space-y-2">
                {txns.map((txn) => (
                  <TransactionItem
                    key={txn.id}
                    transaction={txn}
                    onEdit={onEdit}
                    onDelete={onDelete}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
