import React from 'react';
import { UseFormRegister, FieldErrors } from 'react-hook-form';
import { TaxFormData } from '@/lib/taxFormSchema';

interface StepOneProps {
  register: UseFormRegister<TaxFormData>;
  errors: FieldErrors<TaxFormData>;
}

export const StepOne: React.FC<StepOneProps> = ({ register, errors }) => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-900 mb-2">First Name *</label>
          <input
            {...register('personalInfo.firstName')}
            type="text"
            placeholder="John"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          {errors.personalInfo?.firstName && (
            <p className="text-red-600 text-sm mt-1">{errors.personalInfo.firstName.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-900 mb-2">Last Name *</label>
          <input
            {...register('personalInfo.lastName')}
            type="text"
            placeholder="Doe"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          {errors.personalInfo?.lastName && (
            <p className="text-red-600 text-sm mt-1">{errors.personalInfo.lastName.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-900 mb-2">Email *</label>
          <input
            {...register('personalInfo.email')}
            type="email"
            placeholder="john@example.com"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          {errors.personalInfo?.email && (
            <p className="text-red-600 text-sm mt-1">{errors.personalInfo.email.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-900 mb-2">Phone *</label>
          <input
            {...register('personalInfo.phone')}
            type="tel"
            placeholder="(555) 123-4567"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          {errors.personalInfo?.phone && (
            <p className="text-red-600 text-sm mt-1">{errors.personalInfo.phone.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-900 mb-2">SSN *</label>
          <input
            {...register('personalInfo.ssn')}
            type="text"
            placeholder="123-45-6789"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          {errors.personalInfo?.ssn && (
            <p className="text-red-600 text-sm mt-1">{errors.personalInfo.ssn.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-900 mb-2">Filing Status *</label>
          <select
            {...register('personalInfo.filingStatus')}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="single">Single</option>
            <option value="married">Married Filing Jointly</option>
            <option value="head_of_household">Head of Household</option>
          </select>
          {errors.personalInfo?.filingStatus && (
            <p className="text-red-600 text-sm mt-1">{errors.personalInfo.filingStatus.message}</p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-900 mb-2">Address *</label>
        <input
          {...register('personalInfo.address')}
          type="text"
          placeholder="123 Main Street"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        {errors.personalInfo?.address && (
          <p className="text-red-600 text-sm mt-1">{errors.personalInfo.address.message}</p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-900 mb-2">City *</label>
          <input
            {...register('personalInfo.city')}
            type="text"
            placeholder="Springfield"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          {errors.personalInfo?.city && (
            <p className="text-red-600 text-sm mt-1">{errors.personalInfo.city.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-900 mb-2">State *</label>
          <input
            {...register('personalInfo.state')}
            type="text"
            placeholder="IL"
            maxLength={2}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          {errors.personalInfo?.state && (
            <p className="text-red-600 text-sm mt-1">{errors.personalInfo.state.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-900 mb-2">Zip Code *</label>
          <input
            {...register('personalInfo.zipCode')}
            type="text"
            placeholder="62701"
            maxLength={5}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          {errors.personalInfo?.zipCode && (
            <p className="text-red-600 text-sm mt-1">{errors.personalInfo.zipCode.message}</p>
          )}
        </div>
      </div>
    </div>
  );
};
