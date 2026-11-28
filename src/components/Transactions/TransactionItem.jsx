import { Pencil, Trash2 } from 'lucide-react';
import {
  UtensilsCrossed,
  Home,
  Clapperboard,
  Car,
  HeartPulse,
  ShoppingBag,
  Zap,
  MoreHorizontal,
  TrendingUp,
} from 'lucide-react';

const CATEGORY_CONFIG = {
  Food: { icon: UtensilsCrossed, color: 'text-orange-400', bg: 'bg-orange-500/15' },
  Rent: { icon: Home, color: 'text-violet-400', bg: 'bg-violet-500/15' },
  Entertainment: { icon: Clapperboard, color: 'text-pink-400', bg: 'bg-pink-500/15' },
  Transport: { icon: Car, color: 'text-cyan-400', bg: 'bg-cyan-500/15' },
  Healthcare: { icon: HeartPulse, color: 'text-emerald-400', bg: 'bg-emerald-500/15' },
  Shopping: { icon: ShoppingBag, color: 'text-amber-400', bg: 'bg-amber-500/15' },
  Utilities: { icon: Zap, color: 'text-indigo-400', bg: 'bg-indigo-500/15' },
  Other: { icon: MoreHorizontal, color: 'text-slate-400', bg: 'bg-slate-500/15' },
};

function formatCurrency(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
  }).format(amount);
}

function formatDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function TransactionItem({ transaction, onEdit, onDelete }) {
  const config = transaction.type === 'income'
    ? { icon: TrendingUp, color: 'text-emerald-400', bg: 'bg-emerald-500/15' }
    : (CATEGORY_CONFIG[transaction.category] || CATEGORY_CONFIG.Other);

  const Icon = config.icon;

  return (
    <div
      id={`transaction-${transaction.id}`}
      className="group flex items-center gap-4 p-4 bg-zinc-900/60 hover:bg-zinc-800/60 border border-zinc-800/30 hover:border-zinc-700/50 rounded-xl transition-all duration-200"
    >
      {/* Category Icon */}
      <div className={`${config.bg} p-2.5 rounded-xl shrink-0`}>
        <Icon className={`w-5 h-5 ${config.color}`} />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="text-zinc-100 font-medium truncate">{transaction.title}</p>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-zinc-500 text-xs">{formatDate(transaction.date)}</span>
          <span className="text-zinc-700">·</span>
          <span className={`text-xs ${config.color}`}>{transaction.type === 'income' ? 'Income' : transaction.category}</span>
          <span className="text-zinc-700">·</span>
          <span className="text-xs text-zinc-400 bg-zinc-800 px-1.5 py-0.5 rounded-md">
            {transaction.accountType || 'Cash'}
          </span>
        </div>
      </div>

      {/* Amount */}
      <p className={`text-lg font-semibold tabular-nums shrink-0 ${
        transaction.type === 'income' ? 'text-emerald-400' : 'text-rose-400'
      }`}>
        {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
      </p>

      {/* Actions */}
      <div className="flex items-center gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200 shrink-0">
        <button
          id={`edit-${transaction.id}`}
          onClick={() => onEdit(transaction)}
          className="p-2 hover:bg-zinc-700/50 rounded-lg transition-colors"
          title="Edit"
        >
          <Pencil className="w-4 h-4 text-zinc-400 hover:text-violet-400" />
        </button>
        <button
          id={`delete-${transaction.id}`}
          onClick={() => onDelete(transaction.id)}
          className="p-2 hover:bg-rose-500/10 rounded-lg transition-colors"
          title="Delete"
        >
          <Trash2 className="w-4 h-4 text-zinc-400 hover:text-rose-400" />
        </button>
      </div>
    </div>
  );
}
