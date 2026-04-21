import React from 'react';
import { UseFormRegister, FieldErrors, Controller } from 'react-hook-form';
import { TaxFormData } from '@/lib/taxFormSchema';

interface StepThreeProps {
  register: UseFormRegister<TaxFormData>;
  errors: FieldErrors<TaxFormData>;
}

export const StepThree: React.FC<StepThreeProps> = ({ register, errors }) => {
  return (
    <div className="space-y-6">
      <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-6">
        <p className="text-sm text-green-900">
          Enter all deductions and tax credits you're eligible for. This will reduce your tax liability.
        </p>
      </div>

      <div className="border-b pb-6">
        <label className="flex items-center gap-3">
          <input
            {...register('deductions.standardDeduction')}
            type="checkbox"
            className="w-4 h-4 text-blue-600 rounded"
          />
          <span className="text-sm font-medium text-gray-900">
            Take standard deduction (2025: $14,600 - $29,200)
          </span>
        </label>
        <p className="text-xs text-gray-500 mt-2 ml-7">
          Or enter itemized deductions below
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-900 mb-2">Itemized Deductions</label>
        <div className="flex items-center gap-2">
          <span className="text-lg">$</span>
          <input
            {...register('deductions.itemizedDeduction', { valueAsNumber: true })}
            type="number"
            placeholder="0.00"
            step="0.01"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        {errors.deductions?.itemizedDeduction && (
          <p className="text-red-600 text-sm mt-1">{errors.deductions.itemizedDeduction.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-900 mb-2">Student Loan Interest</label>
        <div className="flex items-center gap-2">
          <span className="text-lg">$</span>
          <input
            {...register('deductions.studentLoanInterest', { valueAsNumber: true })}
            type="number"
            placeholder="0.00"
            step="0.01"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        {errors.deductions?.studentLoanInterest && (
          <p className="text-red-600 text-sm mt-1">{errors.deductions.studentLoanInterest.message}</p>
        )}
        <p className="text-xs text-gray-500 mt-1">Maximum $2,500</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-900 mb-2">Child Tax Credit</label>
        <div className="flex items-center gap-2">
          <span className="text-lg">$</span>
          <input
            {...register('deductions.childTaxCredit', { valueAsNumber: true })}
            type="number"
            placeholder="0.00"
            step="0.01"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        {errors.deductions?.childTaxCredit && (
          <p className="text-red-600 text-sm mt-1">{errors.deductions.childTaxCredit.message}</p>
        )}
        <p className="text-xs text-gray-500 mt-1">$2,000 per qualifying child</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-900 mb-2">Earned Income Credit</label>
        <div className="flex items-center gap-2">
          <span className="text-lg">$</span>
          <input
            {...register('deductions.earnedIncomeCredit', { valueAsNumber: true })}
            type="number"
            placeholder="0.00"
            step="0.01"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        {errors.deductions?.earnedIncomeCredit && (
          <p className="text-red-600 text-sm mt-1">{errors.deductions.earnedIncomeCredit.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-900 mb-2">Medical Expenses (above 7.5% AGI)</label>
        <div className="flex items-center gap-2">
          <span className="text-lg">$</span>
          <input
            {...register('deductions.medicalExpenses', { valueAsNumber: true })}
            type="number"
            placeholder="0.00"
            step="0.01"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        {errors.deductions?.medicalExpenses && (
          <p className="text-red-600 text-sm mt-1">{errors.deductions.medicalExpenses.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-900 mb-2">Charitable Donations</label>
        <div className="flex items-center gap-2">
          <span className="text-lg">$</span>
          <input
            {...register('deductions.charitableDonations', { valueAsNumber: true })}
            type="number"
            placeholder="0.00"
            step="0.01"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        {errors.deductions?.charitableDonations && (
          <p className="text-red-600 text-sm mt-1">{errors.deductions.charitableDonations.message}</p>
        )}
      </div>
    </div>
  );
};
