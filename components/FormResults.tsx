'use client';

import React, { useEffect } from 'react';
import { TaxFormData } from '@/lib/taxFormSchema';
import { IncomeVsDeductionsChart } from '@/components/IncomeVsDeductionsChart';
import { TaxBreakdownChart } from '@/components/TaxBreakdownChart';

interface FormResultsProps {
  formData: TaxFormData;
  userId?: string;
  userName?: string;
}

export const FormResults: React.FC<FormResultsProps> = ({ formData, userId, userName }) => {
  const { personalInfo, incomeSources, deductions } = formData;

  // Calculate totals first (before useEffect)
  const totalIncome = (incomeSources?.w2Income || 0) +
    (incomeSources?.businessIncome || 0) +
    (incomeSources?.capitalGains || 0) +
    (incomeSources?.interestIncome || 0) +
    (incomeSources?.dividendIncome || 0) +
    (incomeSources?.otherIncome || 0);

  const totalDeductions = (deductions?.itemizedDeduction || 0) +
    (deductions?.studentLoanInterest || 0) +
    (deductions?.medicalExpenses || 0) +
    (deductions?.charitableDonations || 0);

  const totalCredits = (deductions?.childTaxCredit || 0) +
    (deductions?.earnedIncomeCredit || 0);

  // Save user info AND form data to localStorage for dashboard to access
  useEffect(() => {
    if (userId && userName) {
      localStorage.setItem('currentUserId', userId);
      localStorage.setItem('currentUserName', userName);
      localStorage.setItem('currentUserEmail', personalInfo?.email || '');
      
      // Calculate and store chart data in localStorage for immediate access
      const chartData = {
        income: totalIncome,
        deductions: totalDeductions,
        credits: totalCredits,
      };
      localStorage.setItem('currentUserChartData', JSON.stringify(chartData));
      
      // Store the full form data as well
      localStorage.setItem('currentUserFormData', JSON.stringify(formData));
    }
  }, [userId, userName, personalInfo?.email, totalIncome, totalDeductions, totalCredits, formData]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Success Message */}
        <div className="bg-green-50 border-l-4 border-green-500 p-6 mb-8 rounded-lg shadow-md">
          <div className="flex items-center gap-3 mb-2">
            <div className="text-3xl">✅</div>
            <h1 className="text-2xl font-bold text-green-900">Form Submitted Successfully!</h1>
          </div>
          <p className="text-green-800">
            Your tax form has been submitted and saved to our database with your real data.
          </p>
        </div>

        {/* Personal Information Summary */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Personal Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <p className="text-gray-600 text-sm">Name</p>
              <p className="font-medium text-gray-900">
                {personalInfo?.firstName} {personalInfo?.lastName}
              </p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Email</p>
              <p className="font-medium text-gray-900">{personalInfo?.email}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Filing Status</p>
              <p className="font-medium text-gray-900 capitalize">{personalInfo?.filingStatus}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">State</p>
              <p className="font-medium text-gray-900">{personalInfo?.state}</p>
            </div>
          </div>
        </div>

        {/* Financial Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <p className="text-gray-600 text-sm mb-1">Total Income</p>
            <p className="text-3xl font-bold text-blue-600">
              ${totalIncome.toLocaleString('en-US', { maximumFractionDigits: 0 })}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <p className="text-gray-600 text-sm mb-1">Total Deductions</p>
            <p className="text-3xl font-bold text-red-600">
              ${totalDeductions.toLocaleString('en-US', { maximumFractionDigits: 0 })}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <p className="text-gray-600 text-sm mb-1">Total Credits</p>
            <p className="text-3xl font-bold text-green-600">
              ${totalCredits.toLocaleString('en-US', { maximumFractionDigits: 0 })}
            </p>
          </div>
        </div>

        {/* Charts based on real data */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <IncomeVsDeductionsChart
            income={totalIncome}
            deductions={totalDeductions}
          />
          <TaxBreakdownChart
            totalDeductions={totalDeductions}
            childTaxCredit={deductions?.childTaxCredit || 0}
            otherCredits={deductions?.earnedIncomeCredit || 0}
          />
        </div>

        {/* Detailed Income Sources */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Income Sources</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {incomeSources?.w2Income > 0 && (
              <div className="border border-gray-200 rounded p-4">
                <p className="text-gray-600 text-sm">W2 Income</p>
                <p className="text-xl font-bold text-gray-900">
                  ${incomeSources.w2Income.toLocaleString('en-US', { maximumFractionDigits: 2 })}
                </p>
              </div>
            )}
            {incomeSources?.businessIncome > 0 && (
              <div className="border border-gray-200 rounded p-4">
                <p className="text-gray-600 text-sm">Business Income</p>
                <p className="text-xl font-bold text-gray-900">
                  ${incomeSources.businessIncome.toLocaleString('en-US', { maximumFractionDigits: 2 })}
                </p>
              </div>
            )}
            {incomeSources?.capitalGains > 0 && (
              <div className="border border-gray-200 rounded p-4">
                <p className="text-gray-600 text-sm">Capital Gains</p>
                <p className="text-xl font-bold text-gray-900">
                  ${incomeSources.capitalGains.toLocaleString('en-US', { maximumFractionDigits: 2 })}
                </p>
              </div>
            )}
            {incomeSources?.interestIncome > 0 && (
              <div className="border border-gray-200 rounded p-4">
                <p className="text-gray-600 text-sm">Interest Income</p>
                <p className="text-xl font-bold text-gray-900">
                  ${incomeSources.interestIncome.toLocaleString('en-US', { maximumFractionDigits: 2 })}
                </p>
              </div>
            )}
            {incomeSources?.dividendIncome > 0 && (
              <div className="border border-gray-200 rounded p-4">
                <p className="text-gray-600 text-sm">Dividend Income</p>
                <p className="text-xl font-bold text-gray-900">
                  ${incomeSources.dividendIncome.toLocaleString('en-US', { maximumFractionDigits: 2 })}
                </p>
              </div>
            )}
            {incomeSources?.otherIncome > 0 && (
              <div className="border border-gray-200 rounded p-4">
                <p className="text-gray-600 text-sm">Other Income</p>
                <p className="text-xl font-bold text-gray-900">
                  ${incomeSources.otherIncome.toLocaleString('en-US', { maximumFractionDigits: 2 })}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <p className="text-gray-600 mb-4">
            Your tax information has been securely saved to the database.
          </p>
          <button
            onClick={() => {
              // Ensure localStorage is synced before navigation
              if (userId && userName) {
                localStorage.setItem('currentUserId', userId);
                localStorage.setItem('currentUserName', userName);
                localStorage.setItem('currentUserEmail', personalInfo?.email || '');
                const chartData = {
                  income: totalIncome,
                  deductions: totalDeductions,
                  credits: totalCredits,
                };
                localStorage.setItem('currentUserChartData', JSON.stringify(chartData));
                localStorage.setItem('currentUserFormData', JSON.stringify(formData));
              }
              // Use window.location for guaranteed navigation
              window.location.href = '/dashboard';
            }}
            className="inline-block bg-blue-600 text-white font-semibold py-3 px-8 rounded-lg hover:bg-blue-700 transition-colors cursor-pointer"
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};
