import React from 'react';
import { UseFormRegister, FieldErrors } from 'react-hook-form';
import { TaxFormData } from '@/lib/taxFormSchema';

interface StepTwoProps {
  register: UseFormRegister<TaxFormData>;
  errors: FieldErrors<TaxFormData>;
}

export const StepTwo: React.FC<StepTwoProps> = ({ register, errors }) => {
  return (
    <div className="space-y-6">
      <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
        <p className="text-sm text-blue-900">
          Enter all sources of income for the tax year. Leave blank or enter 0 for income sources you don't have.
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-900 mb-2">W2 Wages (from employer)</label>
        <div className="flex items-center gap-2">
          <span className="text-lg">$</span>
          <input
            {...register('incomeSources.w2Income', { valueAsNumber: true })}
            type="number"
            placeholder="0.00"
            step="0.01"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        {errors.incomeSources?.w2Income && (
          <p className="text-red-600 text-sm mt-1">{errors.incomeSources.w2Income.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-900 mb-2">Self-Employment/Business Income</label>
        <div className="flex items-center gap-2">
          <span className="text-lg">$</span>
          <input
            {...register('incomeSources.businessIncome', { valueAsNumber: true })}
            type="number"
            placeholder="0.00"
            step="0.01"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        {errors.incomeSources?.businessIncome && (
          <p className="text-red-600 text-sm mt-1">{errors.incomeSources.businessIncome.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-900 mb-2">Long-term Capital Gains</label>
        <div className="flex items-center gap-2">
          <span className="text-lg">$</span>
          <input
            {...register('incomeSources.capitalGains', { valueAsNumber: true })}
            type="number"
            placeholder="0.00"
            step="0.01"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        {errors.incomeSources?.capitalGains && (
          <p className="text-red-600 text-sm mt-1">{errors.incomeSources.capitalGains.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-900 mb-2">Interest Income</label>
        <div className="flex items-center gap-2">
          <span className="text-lg">$</span>
          <input
            {...register('incomeSources.interestIncome', { valueAsNumber: true })}
            type="number"
            placeholder="0.00"
            step="0.01"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        {errors.incomeSources?.interestIncome && (
          <p className="text-red-600 text-sm mt-1">{errors.incomeSources.interestIncome.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-900 mb-2">Dividend Income</label>
        <div className="flex items-center gap-2">
          <span className="text-lg">$</span>
          <input
            {...register('incomeSources.dividendIncome', { valueAsNumber: true })}
            type="number"
            placeholder="0.00"
            step="0.01"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        {errors.incomeSources?.dividendIncome && (
          <p className="text-red-600 text-sm mt-1">{errors.incomeSources.dividendIncome.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-900 mb-2">Other Income</label>
        <div className="flex items-center gap-2">
          <span className="text-lg">$</span>
          <input
            {...register('incomeSources.otherIncome', { valueAsNumber: true })}
            type="number"
            placeholder="0.00"
            step="0.01"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        {errors.incomeSources?.otherIncome && (
          <p className="text-red-600 text-sm mt-1">{errors.incomeSources.otherIncome.message}</p>
        )}
      </div>
    </div>
  );
};
