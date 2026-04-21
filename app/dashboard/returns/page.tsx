'use client';

import React, { useState } from 'react';
import { TopNav } from '@/components/TopNav';
import { Sidebar } from '@/components/Sidebar';

export default function ReturnsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
  const closeSidebar = () => setSidebarOpen(false);

  const mockReturns = [
    { id: 1, year: 2025, status: 'draft', type: '1040', lastModified: '2025-04-14' },
    { id: 2, year: 2024, status: 'submitted', type: '1040', lastModified: '2024-12-20' },
    { id: 3, year: 2023, status: 'accepted', type: '1040', lastModified: '2023-04-17' },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar isOpen={sidebarOpen} closeSidebar={closeSidebar} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <TopNav toggleSidebar={toggleSidebar} userName="John Doe" />

        <main className="flex-1 overflow-auto">
          <div className="p-6 lg:p-8">
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Tax Returns</h1>
              <p className="text-gray-600">Manage all your tax returns by year</p>
            </div>

            <div className="mb-6">
              <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition">
                + Create New Return
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockReturns.map((ret) => (
                <div key={ret.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-xl font-bold text-gray-900">{ret.year}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${
                      ret.status === 'draft' ? 'bg-blue-100 text-blue-800' :
                      ret.status === 'submitted' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {ret.status}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm mb-4">Form: {ret.type}</p>
                  <p className="text-gray-500 text-xs mb-4">Modified: {ret.lastModified}</p>
                  <div className="flex gap-2">
                    <button className="flex-1 bg-blue-50 text-blue-600 px-3 py-2 rounded-lg font-medium hover:bg-blue-100 transition">
                      Edit
                    </button>
                    <button className="flex-1 bg-gray-50 text-gray-600 px-3 py-2 rounded-lg font-medium hover:bg-gray-100 transition">
                      View
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
