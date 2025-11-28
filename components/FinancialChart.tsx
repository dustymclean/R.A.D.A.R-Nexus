import React from 'react';
import {
  ComposedChart,
  Line,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Area
} from 'recharts';
import { FinancialDataPoint } from '../types';

const data: FinancialDataPoint[] = [
  { month: 'M1', revenue: 17000, expenses: 23000, profit: -6000 },
  { month: 'M2', revenue: 23000, expenses: 21000, profit: 2000 },
  { month: 'M3', revenue: 31000, expenses: 20000, profit: 11000 },
  { month: 'M4', revenue: 38000, expenses: 20000, profit: 18000 },
  { month: 'M5', revenue: 46000, expenses: 21000, profit: 25000 },
  { month: 'M6', revenue: 54000, expenses: 22000, profit: 32000 },
  { month: 'M7', revenue: 63000, expenses: 23000, profit: 40000 },
  { month: 'M8', revenue: 72000, expenses: 25000, profit: 47000 },
  { month: 'M9', revenue: 80000, expenses: 26000, profit: 54000 },
  { month: 'M10', revenue: 89000, expenses: 28000, profit: 61000 },
  { month: 'M11', revenue: 99000, expenses: 29000, profit: 70000 },
  { month: 'M12', revenue: 115000, expenses: 32000, profit: 83000 },
];

const FinancialChart: React.FC = () => {
  return (
    <div className="w-full h-[400px] bg-slate-800/50 p-4 rounded-xl border border-slate-700 shadow-lg">
      <h3 className="text-xl font-bold text-slate-100 mb-4">Projected Year 1 Performance</h3>
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart
          data={data}
          margin={{
            top: 20,
            right: 20,
            bottom: 20,
            left: 20,
          }}
        >
          <CartesianGrid stroke="#334155" strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="month" stroke="#94a3b8" />
          <YAxis stroke="#94a3b8" tickFormatter={(value) => `$${value / 1000}k`} />
          <Tooltip 
            contentStyle={{ backgroundColor: '#1e293b', borderColor: '#475569', color: '#f8fafc' }}
            itemStyle={{ color: '#f8fafc' }}
            formatter={(value: number) => `$${value.toLocaleString()}`}
          />
          <Legend />
          <Bar dataKey="revenue" name="Total Revenue" barSize={20} fill="#3b82f6" radius={[4, 4, 0, 0]} />
          <Area type="monotone" dataKey="profit" name="Net Profit" fill="#10b981" stroke="#10b981" fillOpacity={0.2} />
          <Line type="monotone" dataKey="expenses" name="Expenses" stroke="#ef4444" strokeWidth={2} dot={{ r: 4 }} />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
};

export default FinancialChart;
