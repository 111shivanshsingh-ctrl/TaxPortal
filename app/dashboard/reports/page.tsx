'use client';

import React, { useState } from 'react';
import { TopNav } from '@/components/TopNav';
import { Sidebar } from '@/components/Sidebar';

export default function ReportsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
  const closeSidebar = () => setSidebarOpen(false);

  const reportStats = [
    { label: 'Total Returns', value: '7', icon: '📄', color: 'blue' },
    { label: 'Accepted Returns', value: '5', icon: '✅', color: 'green' },
    { label: 'Pending Returns', value: '1', icon: '⏳', color: 'yellow' },
    { label: 'Total Documents', value: '23', icon: '📁', color: 'purple' },
  ];

  const yearlyStats = [
    { year: 2025, filed: 1, income: '$85,000', tax: '$18,700' },
    { year: 2024, filed: 1, income: '$92,500', tax: '$21,300' },
    { year: 2023, filed: 1, income: '$78,000', tax: '$17,500' },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar isOpen={sidebarOpen} closeSidebar={closeSidebar} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <TopNav toggleSidebar={toggleSidebar} userName="John Doe" />

        <main className="flex-1 overflow-auto">
          <div className="p-6 lg:p-8">
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Reports</h1>
              <p className="text-gray-600">View your tax filing statistics and reports</p>
            </div>

            {/* Stats Cards */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Overview</h2>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {reportStats.map((stat, idx) => (
                  <div key={idx} className={`${
                    stat.color === 'blue' ? 'bg-blue-50 border-blue-200' :
                    stat.color === 'green' ? 'bg-green-50 border-green-200' :
                    stat.color === 'yellow' ? 'bg-yellow-50 border-yellow-200' :
                    'bg-purple-50 border-purple-200'
                  } p-6 rounded-lg border-2 shadow-md`}>
                    <p className="text-sm font-medium text-gray-600 mb-2">{stat.label}</p>
                    <p className={`text-3xl font-bold ${
                      stat.color === 'blue' ? 'text-blue-600' :
                      stat.color === 'green' ? 'text-green-600' :
                      stat.color === 'yellow' ? 'text-yellow-600' :
                      'text-purple-600'
                    }`}>
                      {stat.value}
                    </p>
                    <span className="text-2xl mt-2">{stat.icon}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Yearly Report */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Yearly Summary</h2>
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Tax Year</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Status</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Income</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Tax Liability</th>
                    </tr>
                  </thead>
                  <tbody>
                    {yearlyStats.map((stat, idx) => (
                      <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                        <td className="px-6 py-4 text-sm font-medium text-gray-900">{stat.year}</td>
                        <td className="px-6 py-4 text-sm">
                          <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold">
                            Filed
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm font-semibold text-gray-900">{stat.income}</td>
                        <td className="px-6 py-4 text-sm text-red-600 font-semibold">{stat.tax}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
