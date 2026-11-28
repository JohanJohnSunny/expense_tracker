import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-zinc-800/95 backdrop-blur-xl border border-zinc-700/50 rounded-xl px-4 py-3 shadow-xl">
        <p className="text-zinc-100 font-medium text-sm">{label}</p>
        <p className="text-zinc-400 text-sm">
          ₹{payload[0].value.toFixed(2)}
        </p>
      </div>
    );
  }
  return null;
};

export default function MonthlyExpensesChart({ expensesByMonth }) {
  // Convert { "2026-08": 500 } to [{ name: "Aug '26", value: 500, rawDate: "2026-08" }]
  const data = Object.entries(expensesByMonth || {})
    .map(([monthStr, value]) => {
      const [year, month] = monthStr.split('-');
      const date = new Date(year, month - 1);
      return {
        name: date.toLocaleDateString('en-US', { month: 'short', year: '2-digit' }),
        value,
        rawDate: monthStr,
      };
    })
    .sort((a, b) => a.rawDate.localeCompare(b.rawDate)) // Sort chronologically
    .slice(-6); // Show up to last 6 months

  if (data.length === 0) {
    return (
      <div className="bg-zinc-900/80 backdrop-blur-xl border border-zinc-800/50 rounded-2xl p-6 shadow-xl h-full">
        <h2 className="text-lg font-semibold text-zinc-100 mb-4">Monthly Expenses</h2>
        <div className="flex items-center justify-center h-64 text-zinc-500">
          <p>No expense data yet.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-zinc-900/80 backdrop-blur-xl border border-zinc-800/50 rounded-2xl p-6 shadow-xl h-full flex flex-col">
      <h2 className="text-lg font-semibold text-zinc-100 mb-4">Monthly Expenses</h2>
      <div className="flex-1 min-h-[16rem]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <XAxis 
              dataKey="name" 
              tick={{ fill: '#71717a', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              dy={10}
            />
            <YAxis 
              tick={{ fill: '#71717a', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(val) => `₹${val}`}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: '#27272a', opacity: 0.4 }} />
            <Bar dataKey="value" radius={[4, 4, 0, 0]} maxBarSize={40}>
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={index === data.length - 1 ? '#8b5cf6' : '#6366f1'} 
                  className="transition-all duration-300 hover:opacity-80"
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
