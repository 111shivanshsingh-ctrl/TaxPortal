'use client';

import React, { useState } from 'react';
import { TopNav } from '@/components/TopNav';
import { Sidebar } from '@/components/Sidebar';
import { TaxFormWizard } from '@/components/TaxFormWizard';

export default function WizardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const closeSidebar = () => setSidebarOpen(false);
  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar isOpen={sidebarOpen} closeSidebar={closeSidebar} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopNav toggleSidebar={toggleSidebar} userName="User" />
        
        <main className="flex-1 overflow-y-auto">
          <TaxFormWizard />
        </main>
      </div>
    </div>
  );
}
