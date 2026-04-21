'use client';

import React from 'react';

interface StatusCardProps {
  title: string;
  count: number;
  icon: string;
  color: 'blue' | 'green' | 'red' | 'yellow';
  details?: string;
}

export const StatusCard: React.FC<StatusCardProps> = ({
  title,
  count,
  icon,
  color,
  details,
}) => {
  const colorClasses = {
    blue: 'bg-blue-50 border-blue-200 text-blue-600',
    green: 'bg-green-50 border-green-200 text-green-600',
    red: 'bg-red-50 border-red-200 text-red-600',
    yellow: 'bg-yellow-50 border-yellow-200 text-yellow-600',
  };

  return (
    <div className={`${colorClasses[color]} p-6 rounded-lg border-2 shadow-md hover:shadow-lg transition-shadow cursor-pointer`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600 mb-2">{title}</p>
          <p className={`text-4xl font-bold ${color === 'blue' ? 'text-blue-600' : color === 'green' ? 'text-green-600' : color === 'red' ? 'text-red-600' : 'text-yellow-600'}`}>
            {count}
          </p>
          {details && <p className="text-xs text-gray-500 mt-2">{details}</p>}
        </div>
        <div className="text-5xl opacity-20">{icon}</div>
      </div>
    </div>
  );
};
