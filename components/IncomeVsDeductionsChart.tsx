'use client';

import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

interface IncomeVsDeductionsChartProps {
  data?: Array<{ month: string; income: number; deductions: number }>;
  income?: number;
  deductions?: number;
}

export const IncomeVsDeductionsChart: React.FC<IncomeVsDeductionsChartProps> = ({
  data,
  income = 0,
  deductions = 0,
}) => {
  // Use provided data or create data from income/deductions
  const chartData = data || [
    { month: 'Total', income, deductions },
  ];

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Income vs Deductions</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart
          data={chartData}
          margin={{ top: 20, right: 30, left: 0, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="month" stroke="#6b7280" />
          <YAxis stroke="#6b7280" />
          <Tooltip
            contentStyle={{
              backgroundColor: '#fff',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
            }}
            formatter={(value: any) => `$${(value || 0).toLocaleString()}`}
          />
          <Legend />
          <Bar dataKey="income" fill="#3b82f6" name="Income" radius={[8, 8, 0, 0]} />
          <Bar dataKey="deductions" fill="#ef4444" name="Deductions" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
