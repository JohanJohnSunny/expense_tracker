import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useTransactions } from '../hooks/useTransactions';
import TransactionList from '../components/Transactions/TransactionList';
import TransactionForm from '../components/Transactions/TransactionForm';
import { Plus, Loader2 } from 'lucide-react';

export default function TransactionsPage() {
  const { user } = useAuth();
  const {
    transactions,
    loading,
    addTransaction,
    updateTransaction,
    deleteTransaction,
  } = useTransactions(user?.uid);

  const [showForm, setShowForm] = useState(false);
  const [editTransaction, setEditTransaction] = useState(null);

  const handleAdd = () => {
    setEditTransaction(null);
    setShowForm(true);
  };

  const handleEdit = (txn) => {
    setEditTransaction(txn);
    setShowForm(true);
  };

  const handleSubmit = async (formData) => {
    if (editTransaction) {
      await updateTransaction(editTransaction.id, formData);
    } else {
      await addTransaction(formData);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      try {
        await deleteTransaction(id);
      } catch (error) {
        console.error('Error deleting transaction:', error);
        alert('Failed to delete transaction. ' + error.message);
      }
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 text-violet-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-zinc-100">Transactions</h1>
          <p className="text-zinc-500 mt-1">{transactions.length} total transactions</p>
        </div>
        <button
          id="add-transaction-button"
          onClick={handleAdd}
          className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40"
        >
          <Plus className="w-5 h-5" />
          <span className="hidden sm:inline">Add Transaction</span>
        </button>
      </div>

      <TransactionList
        transactions={transactions}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* Floating Add Button (mobile) */}
      <button
        id="fab-add-transaction"
        onClick={handleAdd}
        className="sm:hidden fixed bottom-6 right-6 z-40 w-14 h-14 bg-gradient-to-r from-violet-600 to-indigo-600 rounded-full flex items-center justify-center shadow-xl shadow-violet-500/30 hover:scale-110 transition-transform"
      >
        <Plus className="w-6 h-6 text-white" />
      </button>

      {/* Form Modal */}
      {showForm && (
        <TransactionForm
          onSubmit={handleSubmit}
          onClose={() => {
            setShowForm(false);
            setEditTransaction(null);
          }}
          editTransaction={editTransaction}
        />
      )}
    </div>
  );
}
