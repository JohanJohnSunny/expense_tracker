import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';

function formatCurrency(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
  }).format(amount);
}

export default function SummaryCards({ balance, totalIncome, totalExpenses, balancesByAccount }) {
  const cards = [
    {
      id: 'balance-card',
      title: 'Total Balance',
      amount: balance,
      icon: Wallet,
      gradient: 'from-violet-600 to-indigo-600',
      shadowColor: 'shadow-violet-500/20',
      iconBg: 'bg-violet-500/20',
      textColor: balance >= 0 ? 'text-emerald-400' : 'text-rose-400',
    },
    {
      id: 'income-card',
      title: 'Total Income',
      amount: totalIncome,
      icon: TrendingUp,
      gradient: 'from-emerald-600 to-teal-600',
      shadowColor: 'shadow-emerald-500/20',
      iconBg: 'bg-emerald-500/20',
      textColor: 'text-emerald-400',
    },
    {
      id: 'expense-card',
      title: 'Total Expenses',
      amount: totalExpenses,
      icon: TrendingDown,
      gradient: 'from-rose-600 to-pink-600',
      shadowColor: 'shadow-rose-500/20',
      iconBg: 'bg-rose-500/20',
      textColor: 'text-rose-400',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.id}
              id={card.id}
              className={`relative overflow-hidden rounded-2xl bg-zinc-900/80 backdrop-blur-xl border border-zinc-800/50 p-6 shadow-xl ${card.shadowColor} hover:scale-[1.02] transition-all duration-300 group`}
            >
              {/* Gradient accent bar */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${card.gradient}`} />
              
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-zinc-400 text-sm font-medium mb-1">{card.title}</p>
                  <p className={`text-2xl lg:text-3xl font-bold ${card.textColor}`}>
                    {formatCurrency(card.amount)}
                  </p>
                </div>
                <div className={`${card.iconBg} p-3 rounded-xl group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className={`w-6 h-6 ${card.textColor}`} />
                </div>
              </div>

              {/* Decorative gradient blob */}
              <div className={`absolute -bottom-8 -right-8 w-32 h-32 rounded-full bg-gradient-to-br ${card.gradient} opacity-5 blur-2xl`} />
            </div>
          );
        })}
      </div>

      {/* Account Balances Breakdown */}
      {balancesByAccount && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {Object.entries(balancesByAccount).map(([account, accBalance]) => (
            <div key={account} className="bg-zinc-900/50 border border-zinc-800/50 rounded-xl p-4 flex items-center justify-between">
              <span className="text-zinc-400 text-sm">{account}</span>
              <span className={`font-semibold ${accBalance >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                {formatCurrency(accBalance)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

