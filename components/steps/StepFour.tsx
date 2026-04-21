import React from 'react';
import { UseFormRegister, FieldErrors } from 'react-hook-form';
import { TaxFormData } from '@/lib/taxFormSchema';

interface StepFourProps {
  register: UseFormRegister<TaxFormData>;
  errors: FieldErrors<TaxFormData>;
  formData: TaxFormData;
}

export const StepFour: React.FC<StepFourProps> = ({ register, errors, formData }) => {

  // Calculate total income
  const totalIncome = (formData.incomeSources?.w2Income || 0) +
    (formData.incomeSources?.businessIncome || 0) +
    (formData.incomeSources?.capitalGains || 0) +
    (formData.incomeSources?.interestIncome || 0) +
    (formData.incomeSources?.dividendIncome || 0) +
    (formData.incomeSources?.otherIncome || 0);

  // Calculate total deductions
  const totalDeductions = (formData.deductions?.itemizedDeduction || 0) +
    (formData.deductions?.studentLoanInterest || 0) +
    (formData.deductions?.childTaxCredit || 0) +
    (formData.deductions?.earnedIncomeCredit || 0) +
    (formData.deductions?.medicalExpenses || 0) +
    (formData.deductions?.charitableDonations || 0);

  return (
    <div className="space-y-6">
      <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
        <h3 className="text-sm font-semibold text-blue-900 mb-2">Review Your Information</h3>
        <p className="text-sm text-blue-800">
          Please verify all information below is correct before submitting.
        </p>
      </div>

      {/* Personal Information Summary */}
      <div className="border rounded-lg p-4">
        <h4 className="text-sm font-semibold text-gray-900 mb-3">Personal Information</h4>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <p className="text-gray-600">Name</p>
            <p className="font-medium text-gray-900">{formData.personalInfo?.firstName} {formData.personalInfo?.lastName}</p>
          </div>
          <div>
            <p className="text-gray-600">Email</p>
            <p className="font-medium text-gray-900">{formData.personalInfo?.email}</p>
          </div>
          <div>
            <p className="text-gray-600">Phone</p>
            <p className="font-medium text-gray-900">{formData.personalInfo?.phone}</p>
          </div>
          <div>
            <p className="text-gray-600">SSN (Last 4)</p>
            <p className="font-medium text-gray-900">***-**-{formData.personalInfo?.ssn?.slice(-4)}</p>
          </div>
          <div className="col-span-2">
            <p className="text-gray-600">Address</p>
            <p className="font-medium text-gray-900">
              {formData.personalInfo?.address}, {formData.personalInfo?.city}, {formData.personalInfo?.state} {formData.personalInfo?.zipCode}
            </p>
          </div>
          <div>
            <p className="text-gray-600">Filing Status</p>
            <p className="font-medium text-gray-900 capitalize">{formData.personalInfo?.filingStatus}</p>
          </div>
        </div>
      </div>

      {/* Income Summary */}
      <div className="border rounded-lg p-4">
        <h4 className="text-sm font-semibold text-gray-900 mb-3">Income Summary</h4>
        <div className="space-y-2 text-sm mb-3">
          {formData.incomeSources?.w2Income > 0 && (
            <div className="flex justify-between">
              <span className="text-gray-600">W-2 Wages</span>
              <span className="font-medium">${formData.incomeSources.w2Income.toFixed(2)}</span>
            </div>
          )}
          {formData.incomeSources?.businessIncome > 0 && (
            <div className="flex justify-between">
              <span className="text-gray-600">Business Income</span>
              <span className="font-medium">${formData.incomeSources.businessIncome.toFixed(2)}</span>
            </div>
          )}
          {formData.incomeSources?.capitalGains > 0 && (
            <div className="flex justify-between">
              <span className="text-gray-600">Capital Gains</span>
              <span className="font-medium">${formData.incomeSources.capitalGains.toFixed(2)}</span>
            </div>
          )}
          {formData.incomeSources?.interestIncome > 0 && (
            <div className="flex justify-between">
              <span className="text-gray-600">Interest Income</span>
              <span className="font-medium">${formData.incomeSources.interestIncome.toFixed(2)}</span>
            </div>
          )}
          {formData.incomeSources?.dividendIncome > 0 && (
            <div className="flex justify-between">
              <span className="text-gray-600">Dividend Income</span>
              <span className="font-medium">${formData.incomeSources.dividendIncome.toFixed(2)}</span>
            </div>
          )}
          {formData.incomeSources?.otherIncome > 0 && (
            <div className="flex justify-between">
              <span className="text-gray-600">Other Income</span>
              <span className="font-medium">${formData.incomeSources.otherIncome.toFixed(2)}</span>
            </div>
          )}
        </div>
        <div className="border-t pt-2 flex justify-between font-semibold text-gray-900">
          <span>Total Income</span>
          <span>${totalIncome.toFixed(2)}</span>
        </div>
      </div>

      {/* Deductions Summary */}
      <div className="border rounded-lg p-4">
        <h4 className="text-sm font-semibold text-gray-900 mb-3">Deductions & Credits</h4>
        <div className="space-y-2 text-sm mb-3">
          {formData.deductions?.standardDeduction && (
            <div className="flex justify-between">
              <span className="text-gray-600">Standard Deduction</span>
              <span className="font-medium">Selected</span>
            </div>
          )}
          {formData.deductions?.itemizedDeduction > 0 && (
            <div className="flex justify-between">
              <span className="text-gray-600">Itemized Deductions</span>
              <span className="font-medium">${formData.deductions.itemizedDeduction.toFixed(2)}</span>
            </div>
          )}
          {formData.deductions?.studentLoanInterest > 0 && (
            <div className="flex justify-between">
              <span className="text-gray-600">Student Loan Interest</span>
              <span className="font-medium">${formData.deductions.studentLoanInterest.toFixed(2)}</span>
            </div>
          )}
          {formData.deductions?.childTaxCredit > 0 && (
            <div className="flex justify-between">
              <span className="text-gray-600">Child Tax Credit</span>
              <span className="font-medium">${formData.deductions.childTaxCredit.toFixed(2)}</span>
            </div>
          )}
          {formData.deductions?.earnedIncomeCredit > 0 && (
            <div className="flex justify-between">
              <span className="text-gray-600">Earned Income Credit</span>
              <span className="font-medium">${formData.deductions.earnedIncomeCredit.toFixed(2)}</span>
            </div>
          )}
          {formData.deductions?.medicalExpenses > 0 && (
            <div className="flex justify-between">
              <span className="text-gray-600">Medical Expenses</span>
              <span className="font-medium">${formData.deductions.medicalExpenses.toFixed(2)}</span>
            </div>
          )}
          {formData.deductions?.charitableDonations > 0 && (
            <div className="flex justify-between">
              <span className="text-gray-600">Charitable Donations</span>
              <span className="font-medium">${formData.deductions.charitableDonations.toFixed(2)}</span>
            </div>
          )}
        </div>
        {totalDeductions > 0 && (
          <div className="border-t pt-2 flex justify-between font-semibold text-gray-900">
            <span>Total Deductions & Credits</span>
            <span>${totalDeductions.toFixed(2)}</span>
          </div>
        )}
      </div>

      {/* Confirmation Checkboxes */}
      <div className="space-y-4 border-t pt-6">
        <h4 className="text-sm font-semibold text-gray-900">Confirmations</h4>

        <label className="flex items-start gap-3">
          <input
            {...register('review.agreeTerms')}
            type="checkbox"
            className="w-4 h-4 mt-1 text-blue-600 rounded"
          />
          <span className="text-sm text-gray-900">
            I agree to the terms and conditions and understand the penalties for filing false information
          </span>
        </label>
        {errors.review?.agreeTerms && (
          <p className="text-red-600 text-sm ml-7">{errors.review.agreeTerms.message}</p>
        )}

        <label className="flex items-start gap-3">
          <input
            {...register('review.confirmAccuracy')}
            type="checkbox"
            className="w-4 h-4 mt-1 text-blue-600 rounded"
          />
          <span className="text-sm text-gray-900">
            I confirm that all information provided is accurate and complete to the best of my knowledge
          </span>
        </label>
        {errors.review?.confirmAccuracy && (
          <p className="text-red-600 text-sm ml-7">{errors.review.confirmAccuracy.message}</p>
        )}
      </div>

      <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded">
        <p className="text-xs text-yellow-800">
          <strong>Important:</strong> By submitting this form, you are authorizing the filing of your tax return with the IRS. Keep a copy of this submission for your records.
        </p>
      </div>
    </div>
  );
};
