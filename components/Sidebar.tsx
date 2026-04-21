'use client';

import React from 'react';
import Link from 'next/link';

interface SidebarProps {
  isOpen: boolean;
  closeSidebar: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, closeSidebar }) => {
  const menuItems = [
    {
      name: 'Dashboard',
      href: '/dashboard',
      icon: '📊',
    },
    {
      name: 'File Tax Return',
      href: '/dashboard/wizard',
      icon: '📝',
    },
    {
      name: 'Tax Returns',
      href: '/dashboard/returns',
      icon: '📄',
    },
    {
      name: 'Documents',
      href: '/dashboard/documents',
      icon: '📁',
    },
    {
      name: 'Reports',
      href: '/dashboard/reports',
      icon: '📈',
    },
    {
      name: 'Settings',
      href: '/dashboard/settings',
      icon: '⚙️',
    },
  ];

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen w-64 bg-gray-900 text-white transform transition-transform duration-300 ease-in-out z-40 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:relative lg:translate-x-0 pt-20 lg:pt-0`}
      >
        <div className="p-6">
          <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
            💼
            <span className="hidden lg:inline">TaxFlow</span>
          </h2>

          <nav className="space-y-2">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeSidebar}
                className="flex items-center gap-3 px-4 py-3 rounded-lg text-white hover:bg-gray-800 transition-colors"
              >
                <span className="text-xl">{item.icon}</span>
                <span className="font-medium">{item.name}</span>
              </Link>
            ))}
          </nav>
        </div>

        {/* Logout button at bottom */}
        <div className="absolute bottom-6 left-6 right-6">
          <button className="w-full flex items-center gap-2 px-4 py-3 rounded-lg text-white hover:bg-gray-800 transition-colors border border-gray-700">
            <span>🚪</span>
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};
