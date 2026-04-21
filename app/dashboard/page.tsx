'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { TopNav } from '@/components/TopNav';
import { Sidebar } from '@/components/Sidebar';
import { StatusCard } from '@/components/StatusCard';
import { FilingHistoryTable } from '@/components/FilingHistoryTable';
import { IncomeVsDeductionsChart } from '@/components/IncomeVsDeductionsChart';
import { FilingProgressChart } from '@/components/FilingProgressChart';
import { TaxBreakdownChart } from '@/components/TaxBreakdownChart';
import { FilingStatusTrendChart } from '@/components/FilingStatusTrendChart';

interface UserStats {
  totalForms: number;
  draftForms: number;
  submittedForms: number;
  documents: number;
}

interface FormData {
  personalInfo?: {
    firstName: string;
    lastName: string;
  };
  incomeSources?: {
    w2Income: number;
    businessIncome: number;
    capitalGains: number;
    interestIncome: number;
    dividendIncome: number;
    otherIncome: number;
  };
  deductions?: {
    itemizedDeduction: number;
    studentLoanInterest: number;
    childTaxCredit: number;
    earnedIncomeCredit: number;
    medicalExpenses: number;
    charitableDonations: number;
  };
}

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [stats, setStats] = useState<UserStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [userName, setUserName] = useState('User');
  const [userId, setUserId] = useState<string | null>(null);
  const [userForms, setUserForms] = useState<any[]>([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [shouldRedirect, setShouldRedirect] = useState(false);
  const [chartData, setChartData] = useState<{
    income: number;
    deductions: number;
    credits: number;
  }>({ income: 0, deductions: 0, credits: 0 });

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
  const closeSidebar = () => setSidebarOpen(false);

  // Effect 1: Check authentication on client mount
  useEffect(() => {
    const checkAuth = () => {
      const currentUserId = localStorage.getItem('currentUserId');
      if (currentUserId) {
        setIsAuthenticated(true);
      } else {
        // Redirect to form if not authenticated
        setShouldRedirect(true);
      }
    };

    // Only run on client
    if (typeof window !== 'undefined') {
      checkAuth();
    }
  }, []);

  // Effect 2: Fetch data if authenticated
  useEffect(() => {
    if (!isAuthenticated) return;

    async function fetchUserAndStats() {
      try {
        // Check if user was stored in localStorage from form submission
        let currentUserId = localStorage.getItem('currentUserId');
        let currentUserName = localStorage.getItem('currentUserName');
        let cachedChartData = localStorage.getItem('currentUserChartData');

        if (!currentUserId) {
          // No user data found - shouldn't happen if isAuthenticated is true
          setLoading(false);
          return;
        }

        setUserId(currentUserId);
        setUserName(currentUserName || 'User');

        // PRIORITY 1: If we have cached chart data from localStorage, use that ALWAYS
        // (localStorage data is the source of truth from form submission)
        if (cachedChartData) {
          try {
            const cached = JSON.parse(cachedChartData);
            setChartData(cached);
            console.log('Using cached chart data from localStorage:', cached);
          } catch (e) {
            console.error('Failed to parse cached chart data:', e);
          }
        }

        // Get stats for this user
        const statsResponse = await fetch(`/api/users/stats?userId=${currentUserId}`);
        const statsData = await statsResponse.json();
        if (statsData.success) {
          setStats(statsData.stats);
        }

        // Fetch user forms with data from database as backup
        // Only use database data if NO cached data is available
        const formsResponse = await fetch(`/api/forms?userId=${currentUserId}`);
        const formsData = await formsResponse.json();
        if (formsData.success && formsData.forms.length > 0) {
          setUserForms(formsData.forms);

          // PRIORITY 2: Only use database data if we don't have cached data from localStorage
          if (!cachedChartData && formsData.forms[0].formData) {
            const latestForm = formsData.forms[0];
            let parsedData: FormData;
            try {
              parsedData =
                typeof latestForm.formData === 'string'
                  ? JSON.parse(latestForm.formData)
                  : latestForm.formData;
              
              console.log('Parsed form data from database:', parsedData);
            } catch (e) {
              console.error('Failed to parse form data:', e);
              parsedData = {};
            }

            const income = (parsedData.incomeSources?.w2Income || 0) +
              (parsedData.incomeSources?.businessIncome || 0) +
              (parsedData.incomeSources?.capitalGains || 0) +
              (parsedData.incomeSources?.interestIncome || 0) +
              (parsedData.incomeSources?.dividendIncome || 0) +
              (parsedData.incomeSources?.otherIncome || 0);

            const deductions = (parsedData.deductions?.itemizedDeduction || 0) +
              (parsedData.deductions?.studentLoanInterest || 0) +
              (parsedData.deductions?.medicalExpenses || 0) +
              (parsedData.deductions?.charitableDonations || 0);

            const credits = (parsedData.deductions?.childTaxCredit || 0) +
              (parsedData.deductions?.earnedIncomeCredit || 0);

            const calculatedChartData = { income, deductions, credits };
            setChartData(calculatedChartData);
            console.log('Using chart data from database:', calculatedChartData);
          }
        }

      } catch (error) {
        console.error('Failed to fetch user and stats:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchUserAndStats();
  }, [isAuthenticated]);

  // Fallback data if database is empty
  const displayStats = stats || {
    draftForms: 0,
    submittedForms: 0,
    documents: 0,
  };

  // Redirect to form if not authenticated
  if (shouldRedirect) {
    if (typeof window !== 'undefined') {
      window.location.href = '/dashboard/wizard';
    }
    return null;
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar - Only show if user is authenticated */}
      {isAuthenticated && <Sidebar isOpen={sidebarOpen} closeSidebar={closeSidebar} />}

      {/* Main Content */}
      <div className={`${isAuthenticated ? 'flex-1' : 'w-full'} flex flex-col overflow-hidden`}>
        {/* Top Navigation - Only show if user is authenticated */}
        {isAuthenticated && <TopNav toggleSidebar={toggleSidebar} userName={userName} />}

        {/* Main Area */}
        <main className="flex-1 overflow-auto">
          <div className="p-6 lg:p-8">
              {/* Page Header with Action Button */}
              <div className="mb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                <div>
                  <h1 className="text-4xl font-bold text-gray-900 mb-2">Dashboard</h1>
                  <p className="text-gray-600">Welcome back, {userName}! Here's your tax filing overview.</p>
                </div>
                <Link 
                  href="/dashboard/wizard"
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition inline-block"
                >
                  + File Tax Return
                </Link>
              </div>

            {/* Status Cards Section */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Tax Return Status</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Link href="/dashboard/returns" className="cursor-pointer hover:opacity-80 transition">
                  <StatusCard
                    title="Draft Returns"
                    count={displayStats.draftForms}
                    icon="📝"
                    color="blue"
                    details="Forms in progress"
                  />
                </Link>
                <Link href="/dashboard/returns" className="cursor-pointer hover:opacity-80 transition">
                  <StatusCard
                    title="Submitted Returns"
                    count={displayStats.submittedForms}
                    icon="✅"
                    color="green"
                    details="Successfully filed"
                  />
                </Link>
                <Link href="/dashboard/documents" className="cursor-pointer hover:opacity-80 transition">
                  <StatusCard
                    title="Documents"
                    count={displayStats.documents}
                    icon="📁"
                    color="blue"
                    details="Files uploaded"
                  />
                </Link>
              </div>
            </section>

            {/* Analytics Charts Section */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Analytics</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <IncomeVsDeductionsChart
                  income={chartData.income}
                  deductions={chartData.deductions}
                />
                <FilingProgressChart />
                <TaxBreakdownChart
                  totalDeductions={chartData.deductions}
                  childTaxCredit={0}
                  otherCredits={chartData.credits}
                />
                <FilingStatusTrendChart />
              </div>
            </section>

            {/* Recent Activity Section */}
            <section className="bg-white rounded-lg shadow-md p-6 mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Activity</h2>
              <div className="space-y-4">
                <div className="flex items-center gap-4 pb-4 border-b border-gray-200">
                  <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-xl">📄</div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">2025 Tax Return - Draft Created</p>
                    <p className="text-sm text-gray-500">2 hours ago</p>
                  </div>
                  <span className="text-xs bg-blue-100 text-blue-800 px-3 py-1 rounded-full">Draft</span>
                </div>
                <div className="flex items-center gap-4 pb-4 border-b border-gray-200">
                  <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-xl">✅</div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">2024 Tax Return - Submitted</p>
                    <p className="text-sm text-gray-500">5 days ago</p>
                  </div>
                  <span className="text-xs bg-green-100 text-green-800 px-3 py-1 rounded-full">Submitted</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center text-xl">📁</div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">W2 Document - Uploaded</p>
                    <p className="text-sm text-gray-500">1 week ago</p>
                  </div>
                  <span className="text-xs bg-purple-100 text-purple-800 px-3 py-1 rounded-full">Uploaded</span>
                </div>
              </div>
            </section>

            {/* Filing History Table Section */}
            <section>
              <FilingHistoryTable />
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
