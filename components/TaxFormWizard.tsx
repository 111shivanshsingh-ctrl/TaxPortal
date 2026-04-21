'use client';

import React, { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  TaxFormSchema,
  PersonalInfoSchema,
  IncomeSourcesSchema,
  DeductionsSchema,
  ReviewSchema,
  TaxFormData,
} from '@/lib/taxFormSchema';
import { StepOne } from './steps/StepOne';
import { StepTwo } from './steps/StepTwo';
import { StepThree } from './steps/StepThree';
import { StepFour } from './steps/StepFour';
import { FormResults } from './FormResults';

const STEPS = [
  { number: 1, title: 'Personal Info', description: 'Your basic information' },
  { number: 2, title: 'Income Sources', description: 'Your income details' },
  { number: 3, title: 'Deductions', description: 'Your deductions and credits' },
  { number: 4, title: 'Review & Submit', description: 'Confirm and submit' },
];

export const TaxFormWizard: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [submittedData, setSubmittedData] = useState<TaxFormData | null>(null);
  const [validationError, setValidationError] = useState<string>('');
  const [submittedUserId, setSubmittedUserId] = useState<string | null>(null);
  const [submittedUserName, setSubmittedUserName] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    trigger,
    watch,
    reset,
  } = useForm<TaxFormData>({
    resolver: zodResolver(TaxFormSchema),
    mode: 'onChange',
    defaultValues: {
      personalInfo: {
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        ssn: '',
        address: '',
        city: '',
        state: '',
        zipCode: '',
        filingStatus: 'single',
      },
      incomeSources: {
        w2Income: 0,
        businessIncome: 0,
        capitalGains: 0,
        interestIncome: 0,
        dividendIncome: 0,
        otherIncome: 0,
      },
      deductions: {
        standardDeduction: true,
        itemizedDeduction: 0,
        studentLoanInterest: 0,
        childTaxCredit: 0,
        earnedIncomeCredit: 0,
        medicalExpenses: 0,
        charitableDonations: 0,
      },
      review: {
        agreeTerms: false,
        confirmAccuracy: false,
      },
    },
  });

  const formData = watch();

  const handleNext = async () => {
    const stepKeys = ['personalInfo', 'incomeSources', 'deductions', 'review'] as const;
    const isStepValid = await trigger(stepKeys[currentStep - 1]);

    if (isStepValid) {
      setValidationError('');
      if (currentStep < STEPS.length) {
        setCurrentStep(currentStep + 1);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else {
      setValidationError('❌ Please fill in all required fields correctly before proceeding.');
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      setValidationError('');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const onSubmit: SubmitHandler<TaxFormData> = async (data) => {
    try {
      // Use current user's email for creation (you can modify this based on your auth)
      const email = data.personalInfo.email;
      const userName = `${data.personalInfo.firstName} ${data.personalInfo.lastName}`;
      const currentYear = new Date().getFullYear();

      // Create or get user
      const userResponse = await fetch('/api/users/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          name: userName,
          password: 'user_' + Date.now(), // Generate a simple password for new users
        }),
      });

      if (!userResponse.ok) {
        const errorData = await userResponse.json();
        throw new Error(errorData.error || 'Failed to create/get user');
      }

      const { user } = await userResponse.json();
      const userId = user.id;

      // Create form with the actual form data
      const formResponse = await fetch('/api/forms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          taxYear: currentYear,
          formData: JSON.stringify(data), // Save the actual form data
        }),
      });

      if (!formResponse.ok) {
        const errorData = await formResponse.json();
        throw new Error(errorData.error || 'Failed to create form');
      }

      const { form } = await formResponse.json();

      // Create submission
      const submissionResponse = await fetch('/api/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          taxFormId: form.id,
          notes: `Form submitted for ${userName}`,
        }),
      });

      if (!submissionResponse.ok) {
        const errorData = await submissionResponse.json();
        throw new Error(errorData.error || 'Failed to create submission');
      }

      setSubmittedData(data);
      setSubmittedUserId(userId);
      setSubmittedUserName(userName);
      console.log('Form submitted and saved to database:', { form, data });
      alert('✅ Tax form submitted successfully and saved to database!');
    } catch (error) {
      console.error('Error submitting form:', error);
      alert(`❌ Failed to save form: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <StepOne register={register} errors={errors} />;
      case 2:
        return <StepTwo register={register} errors={errors} />;
      case 3:
        return <StepThree register={register} errors={errors} />;
      case 4:
        return <StepFour register={register} errors={errors} formData={formData} />;
      default:
        return null;
    }
  };

  if (submittedData) {
    return (
      <>
        <FormResults 
          formData={submittedData} 
          userId={submittedUserId || undefined}
          userName={submittedUserName || undefined}
        />
        <div className="text-center mt-8 mb-8">
          <button
            onClick={() => {
              setSubmittedData(null);
              setSubmittedUserId(null);
              setSubmittedUserName(null);
              setCurrentStep(1);
              reset();
            }}
            className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Start New Return
          </button>
        </div>
      </>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        {/* Progress Indicator */}
        <div className="mb-12">
          <div className="flex items-center justify-between">
            {STEPS.map((step, index) => (
              <React.Fragment key={step.number}>
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg transition-all ${
                      step.number <= currentStep
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-300 text-gray-600'
                    }`}
                  >
                    {step.number}
                  </div>
                  <p className="mt-2 text-sm font-semibold text-gray-900 text-center">
                    {step.title}
                  </p>
                  <p className="text-xs text-gray-500 text-center mt-1">
                    {step.description}
                  </p>
                </div>
                {index < STEPS.length - 1 && (
                  <div
                    className={`h-1 flex-1 mx-2 mb-8 transition-all ${
                      step.number < currentStep ? 'bg-blue-600' : 'bg-gray-300'
                    }`}
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">{STEPS[currentStep - 1].title}</h2>
          <p className="text-gray-600 mb-8">{STEPS[currentStep - 1].description}</p>

          {/* Step Content */}
          <div className="mb-8">{renderStep()}</div>

          {/* Validation Error Message */}
          {validationError && (
            <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded">
              <p className="text-red-700 font-semibold">{validationError}</p>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-4 pt-8 border-t border-gray-200">
            <button
              type="button"
              onClick={handlePrev}
              disabled={currentStep === 1}
              className={`px-6 py-2 rounded-lg font-semibold transition ${
                currentStep === 1
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              ← Previous
            </button>

            {currentStep < STEPS.length ? (
              <button
                type="button"
                onClick={handleNext}
                className="ml-auto px-6 py-2 rounded-lg font-semibold bg-blue-600 text-white hover:bg-blue-700 transition"
              >
                Next →
              </button>
            ) : (
              <button
                type="submit"
                className="ml-auto px-6 py-2 rounded-lg font-semibold bg-green-600 text-white hover:bg-green-700 transition"
              >
                Submit Return
              </button>
            )}
          </div>

          {/* Step Counter */}
          <p className="text-sm text-gray-500 mt-4">
            Step {currentStep} of {STEPS.length}
          </p>
        </form>
      </div>
    </div>
  );
};
