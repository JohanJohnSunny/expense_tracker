import { useAuth } from '../contexts/AuthContext';
import { useTransactions } from '../hooks/useTransactions';
import SummaryCards from '../components/Dashboard/SummaryCards';
import CategoryChart from '../components/Dashboard/CategoryChart';
import MonthlyExpensesChart from '../components/Dashboard/MonthlyExpensesChart';
import TransactionItem from '../components/Transactions/TransactionItem';
import TransactionForm from '../components/Transactions/TransactionForm';
import { Loader2, ArrowRight, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';
import AccountBalancesForm from '../components/Dashboard/AccountBalancesForm';
import { useState } from 'react';

export default function DashboardPage() {
  const { user } = useAuth();
  const {
    transactions,
    loading,
    balance,
    totalIncome,
    totalExpenses,
    expensesByCategory,
    expensesByMonth,
    balancesByAccount,
    deleteTransaction,
    updateTransaction,
    startingBalances,
    updateStartingBalances,
  } = useTransactions(user?.uid);

  const [showBalancesForm, setShowBalancesForm] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);
  const [editTransaction, setEditTransaction] = useState(null);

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

  const handleEdit = (txn) => {
    setEditTransaction(txn);
    setShowEditForm(true);
  };

  const handleEditSubmit = async (formData) => {
    if (editTransaction) {
      await updateTransaction(editTransaction.id, formData);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 text-violet-500 animate-spin" />
      </div>
    );
  }

  const recentTransactions = transactions.slice(0, 5);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-zinc-100">Dashboard</h1>
          <p className="text-zinc-500 mt-1">Your financial overview at a glance</p>
        </div>
        <button
          onClick={() => setShowBalancesForm(true)}
          className="flex items-center justify-center gap-2 px-4 py-2 bg-zinc-800/50 hover:bg-zinc-700/50 text-zinc-300 font-medium rounded-xl border border-zinc-700/50 transition-colors w-full sm:w-auto"
        >
          <Settings className="w-4 h-4" />
          <span>Set Balances</span>
        </button>
      </div>

      {/* Summary Cards */}
      <SummaryCards
        balance={balance}
        totalIncome={totalIncome}
        totalExpenses={totalExpenses}
        balancesByAccount={balancesByAccount}
      />

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Chart */}
        <CategoryChart expensesByCategory={expensesByCategory} />

        {/* Monthly Expenses Chart */}
        <MonthlyExpensesChart expensesByMonth={expensesByMonth} />
      </div>

      {/* Recent Transactions */}
      <div className="bg-zinc-900/80 backdrop-blur-xl border border-zinc-800/50 rounded-2xl p-6 shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-zinc-100">Recent Transactions</h2>
          {transactions.length > 5 && (
            <Link
              to="/transactions"
              className="flex items-center gap-1 text-sm text-violet-400 hover:text-violet-300 transition-colors"
            >
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>

        {recentTransactions.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-zinc-500">No transactions yet</p>
            <Link
              to="/transactions"
              className="inline-block mt-3 text-sm text-violet-400 hover:text-violet-300"
            >
              Add your first transaction
            </Link>
          </div>
        ) : (
          <div className="space-y-2">
            {recentTransactions.map((txn) => (
              <TransactionItem
                key={txn.id}
                transaction={txn}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </div>

      {showBalancesForm && (
        <AccountBalancesForm
          initialBalances={startingBalances}
          onSubmit={updateStartingBalances}
          onClose={() => setShowBalancesForm(false)}
        />
      )}

      {showEditForm && (
        <TransactionForm
          onSubmit={handleEditSubmit}
          onClose={() => {
            setShowEditForm(false);
            setEditTransaction(null);
          }}
          editTransaction={editTransaction}
        />
      )}
    </div>
  );
}
