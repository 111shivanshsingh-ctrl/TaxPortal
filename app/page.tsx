'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Header } from '@/components/Header';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to dashboard if user has previously submitted a form (has chart data)
    // Otherwise stay on landing page for fresh users
    const userId = localStorage.getItem('currentUserId');
    const chartData = localStorage.getItem('chartData');
    
    // Only redirect if they have both userId AND chartData (meaning form was submitted)
    if (userId && chartData) {
      router.push('/dashboard');
    }
  }, [router]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <section className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Welcome to Tax Filing Portal</h1>
          <p className="text-xl text-gray-600 mb-8">
            Securely manage and file your tax returns online. Upload documents, track filing status, and get real-time updates.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/dashboard/wizard" className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition inline-block">
              Start Tax Filing
            </Link>
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold border-2 border-blue-600 hover:bg-gray-50 transition">
              Learn More
            </button>
          </div>
        </section>

        {/* Features Section */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition">
            <div className="text-3xl mb-4">📄</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Easy Document Upload</h3>
            <p className="text-gray-600">Upload your tax documents (W2s, 1099s, receipts) securely in one place.</p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition">
            <div className="text-3xl mb-4">📊</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Real-time Tracking</h3>
            <p className="text-gray-600">Track your filing status from draft to submission to acceptance in real-time.</p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition">
            <div className="text-3xl mb-4">🔒</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Secure & Encrypted</h3>
            <p className="text-gray-600">Your financial data is encrypted and protected with enterprise-grade security.</p>
          </div>
        </section>

        {/* Dashboard Preview */}
        <section className="bg-white p-8 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Dashboard</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 bg-blue-50 rounded-lg border-2 border-blue-200">
              <p className="text-sm text-gray-600 mb-2">Active Tax Returns</p>
              <p className="text-3xl font-bold text-blue-600">0</p>
            </div>
            <div className="p-6 bg-green-50 rounded-lg border-2 border-green-200">
              <p className="text-sm text-gray-600 mb-2">Documents Uploaded</p>
              <p className="text-3xl font-bold text-green-600">0</p>
            </div>
            <div className="p-6 bg-purple-50 rounded-lg border-2 border-purple-200">
              <p className="text-sm text-gray-600 mb-2">Filed Returns</p>
              <p className="text-3xl font-bold text-purple-600">0</p>
            </div>
            <div className="p-6 bg-orange-50 rounded-lg border-2 border-orange-200">
              <p className="text-sm text-gray-600 mb-2">Total Tax Liability</p>
              <p className="text-3xl font-bold text-orange-600">$0.00</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-gray-800 text-white mt-16 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>&copy; 2026 Tax Filing Portal. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
