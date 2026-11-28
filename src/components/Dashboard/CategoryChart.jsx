import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const CATEGORY_COLORS = {
  Food: '#f97316',
  Rent: '#8b5cf6',
  Entertainment: '#ec4899',
  Transport: '#06b6d4',
  Healthcare: '#10b981',
  Shopping: '#f59e0b',
  Utilities: '#6366f1',
  Other: '#94a3b8',
};

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const data = payload[0];
    return (
      <div className="bg-zinc-800/95 backdrop-blur-xl border border-zinc-700/50 rounded-xl px-4 py-3 shadow-xl">
        <p className="text-zinc-100 font-medium text-sm">{data.name}</p>
        <p className="text-zinc-400 text-sm">
          ₹{data.value.toFixed(2)} ({((data.value / data.payload.total) * 100).toFixed(1)}%)
        </p>
      </div>
    );
  }
  return null;
};

const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
  if (percent < 0.05) return null;
  const RADIAN = Math.PI / 180;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={12} fontWeight={600}>
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

export default function CategoryChart({ expensesByCategory }) {
  const total = Object.values(expensesByCategory).reduce((sum, val) => sum + val, 0);
  const data = Object.entries(expensesByCategory).map(([name, value]) => ({
    name,
    value,
    total,
  }));

  if (data.length === 0) {
    return (
      <div id="category-chart" className="bg-zinc-900/80 backdrop-blur-xl border border-zinc-800/50 rounded-2xl p-6 shadow-xl">
        <h2 className="text-lg font-semibold text-zinc-100 mb-4">Expenses by Category</h2>
        <div className="flex items-center justify-center h-64 text-zinc-500">
          <p>No expense data yet. Add some transactions to see the breakdown.</p>
        </div>
      </div>
    );
  }

  return (
    <div id="category-chart" className="bg-zinc-900/80 backdrop-blur-xl border border-zinc-800/50 rounded-2xl p-6 shadow-xl">
      <h2 className="text-lg font-semibold text-zinc-100 mb-4">Expenses by Category</h2>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={3}
              dataKey="value"
              labelLine={false}
              label={renderCustomLabel}
              animationBegin={0}
              animationDuration={800}
            >
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={CATEGORY_COLORS[entry.name] || CATEGORY_COLORS.Other}
                  stroke="transparent"
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend
              verticalAlign="bottom"
              iconType="circle"
              iconSize={10}
              formatter={(value) => <span className="text-zinc-300 text-sm ml-1">{value}</span>}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
