'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';

interface FilingRecord {
  id: string;
  formId: string;
  type: string;
  status: 'draft' | 'submitted' | 'accepted' | 'rejected';
  dateSubmitted: string;
}

type SortOrder = 'asc' | 'desc';

const mockData: FilingRecord[] = [
  {
    id: '1',
    formId: 'F-2025-001',
    type: '1040',
    status: 'draft',
    dateSubmitted: '2025-04-10',
  },
  {
    id: '2',
    formId: 'F-2025-002',
    type: '1099-NEC',
    status: 'submitted',
    dateSubmitted: '2025-04-08',
  },
  {
    id: '3',
    formId: 'F-2024-001',
    type: '1040',
    status: 'accepted',
    dateSubmitted: '2024-12-15',
  },
  {
    id: '4',
    formId: 'F-2024-002',
    type: 'Schedule C',
    status: 'submitted',
    dateSubmitted: '2024-12-20',
  },
  {
    id: '5',
    formId: 'F-2024-003',
    type: 'W2',
    status: 'rejected',
    dateSubmitted: '2024-11-30',
  },
  {
    id: '6',
    formId: 'F-2024-004',
    type: '1040-ES',
    status: 'accepted',
    dateSubmitted: '2024-11-15',
  },
  {
    id: '7',
    formId: 'F-2023-001',
    type: '1040',
    status: 'accepted',
    dateSubmitted: '2023-04-17',
  },
];

export const FilingHistoryTable: React.FC = () => {
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');

  // Get unique statuses for filter
  const uniqueStatuses = Array.from(
    new Set(mockData.map((item) => item.status))
  );

  // Filter data by status
  const filteredData = useMemo(() => {
    if (selectedStatus === 'all') {
      return mockData;
    }
    return mockData.filter((item) => item.status === selectedStatus);
  }, [selectedStatus]);

  // Sort data by date
  const sortedData = useMemo(() => {
    return [...filteredData].sort((a, b) => {
      const dateA = new Date(a.dateSubmitted).getTime();
      const dateB = new Date(b.dateSubmitted).getTime();
      return sortOrder === 'asc' ? dateA - dateB : dateB - dateA;
    });
  }, [filteredData, sortOrder]);

  const toggleSort = () => {
    setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'draft':
        return 'bg-blue-100 text-blue-800';
      case 'submitted':
        return 'bg-yellow-100 text-yellow-800';
      case 'accepted':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const handleDownload = (formId: string) => {
    // Simulate file download
    alert(`Downloading ${formId}...`);
    // In a real app, this would trigger an actual file download
  };

  const handleView = (formId: string) => {
    // Trigger view action - in real app this could open a modal or navigate to detail page
    alert(`Viewing details for ${formId}`);
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      {/* Header and Filters */}
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Filing History</h2>

        {/* Filter Section */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedStatus('all')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedStatus === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All ({mockData.length})
            </button>
            {uniqueStatuses.map((status) => (
              <button
                key={status}
                onClick={() => setSelectedStatus(status)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors capitalize ${
                  selectedStatus === status
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {status} ({mockData.filter((item) => item.status === status).length})
              </button>
            ))}
          </div>

          {/* Sort Button */}
          <button
            onClick={toggleSort}
            className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg font-medium text-gray-700 transition-colors"
          >
            📅 Sort: {sortOrder === 'asc' ? 'Old → New' : 'New → Old'}
            <svg
              className={`w-4 h-4 transition-transform ${
                sortOrder === 'desc' ? 'rotate-180' : ''
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M7 16V4m0 0L3 8m0 0l4 4m10-4v12m0 0l4-4m0 0l-4-4"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                Form ID
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                Type
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                Status
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 cursor-pointer hover:bg-gray-100">
                <button onClick={toggleSort} className="flex items-center gap-2">
                  Date Submitted
                  <svg
                    className={`w-4 h-4 transition-transform ${
                      sortOrder === 'desc' ? 'rotate-180' : ''
                    }`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M3 3a1 1 0 000 2h11a1 1 0 100-2H3zM3 7a1 1 0 000 2h5a1 1 0 000-2H3zM3 11a1 1 0 100 2h4a1 1 0 100-2H3zM13 16a1 1 0 102 0v-5.586l1.293 1.293a1 1 0 001.414-1.414l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 101.414 1.414L13 10.414V16z" />
                  </svg>
                </button>
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedData.length > 0 ? (
              sortedData.map((record, index) => (
                <tr
                  key={record.id}
                  className={`${
                    index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                  } border-b border-gray-200 hover:bg-blue-50 transition-colors`}
                >
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">
                    {record.formId}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {record.type}
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${getStatusBadgeColor(
                        record.status
                      )}`}
                    >
                      {record.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {formatDate(record.dateSubmitted)}
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <div className="flex gap-2">
                      <button 
                        onClick={() => handleView(record.formId)}
                        className="px-3 py-1 text-blue-600 hover:text-blue-800 font-medium hover:bg-blue-50 rounded transition-colors"
                      >
                        View
                      </button>
                      <button 
                        onClick={() => handleDownload(record.formId)}
                        className="px-3 py-1 text-gray-600 hover:text-gray-800 font-medium hover:bg-gray-100 rounded transition-colors"
                      >
                        Download
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-gray-600">
                  <div className="flex flex-col items-center gap-2">
                    <span className="text-4xl">📭</span>
                    <p className="font-medium">No records found</p>
                    <p className="text-sm text-gray-500">
                      Try adjusting your filters or status selection
                    </p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Footer with summary */}
      <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 text-sm text-gray-600">
        Showing {sortedData.length} of {mockData.length} records
      </div>
    </div>
  );
};
