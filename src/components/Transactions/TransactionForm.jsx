import { useState, useEffect } from 'react';
import { X, Save, Loader2 } from 'lucide-react';

const EXPENSE_CATEGORIES = [
  'Food',
  'Rent',
  'Entertainment',
  'Transport',
  'Healthcare',
  'Shopping',
  'Utilities',
  'Other',
];

const INCOME_CATEGORIES = [
  'Salary',
  'Freelance',
  'Investment',
  'Initial Balance',
  'Gift',
  'Other',
];

export default function TransactionForm({ onSubmit, onClose, editTransaction }) {
  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    date: new Date().toISOString().split('T')[0],
    category: 'Food',
    type: 'expense',
    accountType: 'Cash',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (editTransaction) {
      setFormData({
        title: editTransaction.title || '',
        amount: String(editTransaction.amount || ''),
        date: editTransaction.date || new Date().toISOString().split('T')[0],
        category: editTransaction.category || 'Food',
        type: editTransaction.type || 'expense',
        accountType: editTransaction.accountType || 'Cash',
      });
    }
  }, [editTransaction]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.title.trim()) {
      setError('Title is required.');
      return;
    }
    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      setError('Please enter a valid amount.');
      return;
    }

    setLoading(true);
    try {
      await onSubmit(formData);
      onClose();
    } catch (err) {
      console.error("Transaction save error:", err);
      setError(err.message || 'Failed to save transaction. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-lg bg-zinc-900/95 backdrop-blur-xl border border-zinc-800/50 rounded-2xl shadow-2xl shadow-black/50 animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-zinc-800/50">
          <h2 className="text-xl font-semibold text-zinc-100">
            {editTransaction ? 'Edit Transaction' : 'Add Transaction'}
          </h2>
          <button
            id="close-form"
            onClick={onClose}
            className="p-2 hover:bg-zinc-800 rounded-xl transition-colors"
          >
            <X className="w-5 h-5 text-zinc-400" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {error && (
            <div className="bg-rose-500/10 border border-rose-500/20 rounded-xl px-4 py-3 text-rose-400 text-sm">
              {error}
            </div>
          )}

          {/* Type Toggle */}
          <div className="flex bg-zinc-800/50 rounded-xl p-1 border border-zinc-700/30">
            <button
              type="button"
              id="type-expense"
              onClick={() => setFormData((prev) => ({ ...prev, type: 'expense', category: 'Food' }))}
              className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                formData.type === 'expense'
                  ? 'bg-rose-500/20 text-rose-400 shadow-sm'
                  : 'text-zinc-400 hover:text-zinc-300'
              }`}
            >
              Expense
            </button>
            <button
              type="button"
              id="type-income"
              onClick={() => setFormData((prev) => ({ ...prev, type: 'income', category: 'Salary' }))}
              className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                formData.type === 'income'
                  ? 'bg-emerald-500/20 text-emerald-400 shadow-sm'
                  : 'text-zinc-400 hover:text-zinc-300'
              }`}
            >
              Income
            </button>
          </div>

          {/* Title */}
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-zinc-400 mb-1.5">
              Title
            </label>
            <input
              id="title"
              name="title"
              type="text"
              placeholder="e.g., Grocery shopping"
              value={formData.title}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-700/50 rounded-xl text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500/50 transition-all"
            />
          </div>

          {/* Amount */}
          <div>
            <label htmlFor="amount" className="block text-sm font-medium text-zinc-400 mb-1.5">
              Amount (₹)
            </label>
            <input
              id="amount"
              name="amount"
              type="number"
              step="0.01"
              min="0.01"
              placeholder="0.00"
              value={formData.amount}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-700/50 rounded-xl text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500/50 transition-all"
            />
          </div>

          {/* Date, Category, & Account */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="date" className="block text-sm font-medium text-zinc-400 mb-1.5">
                Date
              </label>
              <input
                id="date"
                name="date"
                type="date"
                value={formData.date}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-700/50 rounded-xl text-zinc-100 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500/50 transition-all"
              />
            </div>
            <div>
              <label htmlFor="category" className="block text-sm font-medium text-zinc-400 mb-1.5">
                Category
              </label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-700/50 rounded-xl text-zinc-100 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500/50 transition-all"
              >
                {(formData.type === 'expense' ? EXPENSE_CATEGORIES : INCOME_CATEGORIES).map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="accountType" className="block text-sm font-medium text-zinc-400 mb-1.5">
                Account
              </label>
              <select
                id="accountType"
                name="accountType"
                value={formData.accountType}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-700/50 rounded-xl text-zinc-100 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500/50 transition-all"
              >
                <option value="Cash">Cash</option>
                <option value="Bank">Bank</option>
                <option value="Credit Card">Credit Card</option>
              </select>
            </div>
          </div>

          {/* Submit */}
          <button
            id="save-transaction"
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                <Save className="w-5 h-5" />
                {editTransaction ? 'Update Transaction' : 'Add Transaction'}
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
