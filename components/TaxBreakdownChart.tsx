'use client';

import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  Legend,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

interface TaxBreakdownChartProps {
  data?: Array<{ name: string; value: number }>;
  totalDeductions?: number;
  childTaxCredit?: number;
  otherCredits?: number;
}

const DEFAULT_DATA = [
  { name: 'Federal Tax', value: 4200 },
  { name: 'State Tax', value: 800 },
  { name: 'Credits', value: 1200 },
  { name: 'Deductions', value: 2100 },
];

const COLORS = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b'];

export const TaxBreakdownChart: React.FC<TaxBreakdownChartProps> = ({
  data,
  totalDeductions = 0,
  childTaxCredit = 0,
  otherCredits = 0,
}) => {
  const chartData = data || [
    { name: 'Deductions', value: totalDeductions },
    { name: 'Child Tax Credit', value: childTaxCredit },
    { name: 'Other Credits', value: otherCredits },
  ];

  const total = chartData.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Tax Breakdown</h3>
      <div className="flex flex-col lg:flex-row items-center justify-between">
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={2}
              dataKey="value"
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value: any) => `$${(value || 0).toLocaleString()}`} />
          </PieChart>
        </ResponsiveContainer>

        <div className="mt-6 lg:mt-0 lg:ml-6 space-y-3">
          {chartData.map((item, index) => (
            <div key={item.name} className="flex items-center gap-3">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: COLORS[index] }}
              />
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">{item.name}</p>
                <p className="text-xs text-gray-500">
                  ${item.value.toLocaleString()} ({total > 0 ? ((item.value / total) * 100).toFixed(1) : '0'}%)
                </p>
              </div>
            </div>
          ))}
          <div className="pt-3 border-t border-gray-200 mt-4">
            <p className="text-sm font-semibold text-gray-900">
              Total: ${total.toLocaleString()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
