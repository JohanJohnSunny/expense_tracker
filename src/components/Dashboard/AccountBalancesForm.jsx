import { useState, useEffect } from 'react';
import { X, Save, Loader2 } from 'lucide-react';

export default function AccountBalancesForm({ initialBalances, onSubmit, onClose }) {
  const [formData, setFormData] = useState({
    Cash: '',
    Bank: '',
    'Credit Card': '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialBalances) {
      setFormData({
        Cash: initialBalances.Cash || '',
        Bank: initialBalances.Bank || '',
        'Credit Card': initialBalances['Credit Card'] || '',
      });
    }
  }, [initialBalances]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const parsedBalances = {
        Cash: parseFloat(formData.Cash) || 0,
        Bank: parseFloat(formData.Bank) || 0,
        'Credit Card': parseFloat(formData['Credit Card']) || 0,
      };
      await onSubmit(parsedBalances);
      onClose();
    } catch (err) {
      console.error("Starting balances save error:", err);
      setError(err.message || 'Failed to save balances.');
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
      <div className="relative w-full max-w-sm bg-zinc-900/95 backdrop-blur-xl border border-zinc-800/50 rounded-2xl shadow-2xl shadow-black/50 animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-zinc-800/50">
          <h2 className="text-xl font-semibold text-zinc-100">Set Starting Balances</h2>
          <button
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

          {['Cash', 'Bank', 'Credit Card'].map((account) => (
            <div key={account}>
              <label htmlFor={account} className="block text-sm font-medium text-zinc-400 mb-1.5">
                {account} (₹)
              </label>
              <input
                id={account}
                name={account}
                type="number"
                step="0.01"
                placeholder="0.00"
                value={formData[account]}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-700/50 rounded-xl text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500/50 transition-all"
              />
            </div>
          ))}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                <Save className="w-5 h-5" />
                Save Balances
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
