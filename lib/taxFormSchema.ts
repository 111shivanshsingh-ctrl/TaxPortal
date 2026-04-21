import { z } from 'zod';

// Define schemas for each step
export const PersonalInfoSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Valid email is required'),
  phone: z.string().regex(/^\d{10}$|^\(\d{3}\) \d{3}-\d{4}$|^\d{3}-\d{3}-\d{4}$/, 'Phone must be 10 digits or (XXX) XXX-XXXX or XXX-XXX-XXXX'),
  ssn: z.string().regex(/^\d{9}$|^\d{3}-\d{2}-\d{4}$/, 'SSN must be 9 digits or XXX-XX-XXXX'),
  address: z.string().min(5, 'Address is required'),
  city: z.string().min(1, 'City is required'),
  state: z.string().min(2, 'State is required'),
  zipCode: z.string().regex(/^\d{5}$/, 'Zip code must be 5 digits'),
  filingStatus: z.enum(['single', 'married', 'head_of_household']),
});

export const IncomeSourcesSchema = z.object({
  w2Income: z.number().min(0, 'W2 income must be non-negative'),
  businessIncome: z.number().min(0, 'Business income must be non-negative'),
  capitalGains: z.number().min(0, 'Capital gains must be non-negative'),
  interestIncome: z.number().min(0, 'Interest income must be non-negative'),
  dividendIncome: z.number().min(0, 'Dividend income must be non-negative'),
  otherIncome: z.number().min(0, 'Other income must be non-negative'),
});

export const DeductionsSchema = z.object({
  standardDeduction: z.boolean(),
  itemizedDeduction: z.number().min(0, 'Itemized deduction must be non-negative'),
  studentLoanInterest: z.number().min(0, 'Student loan interest must be non-negative'),
  childTaxCredit: z.number().min(0, 'Child tax credit must be non-negative'),
  earnedIncomeCredit: z.number().min(0, 'Earned income credit must be non-negative'),
  medicalExpenses: z.number().min(0, 'Medical expenses must be non-negative'),
  charitableDonations: z.number().min(0, 'Charitable donations must be non-negative'),
});

export const ReviewSchema = z.object({
  agreeTerms: z.boolean().refine(val => val === true, {
    message: 'You must agree to the terms and conditions',
  }),
  confirmAccuracy: z.boolean().refine(val => val === true, {
    message: 'You must confirm the accuracy of information',
  }),
});

// Combined schema for the entire form
export const TaxFormSchema = z.object({
  personalInfo: PersonalInfoSchema,
  incomeSources: IncomeSourcesSchema,
  deductions: DeductionsSchema,
  review: ReviewSchema,
});

export type TaxFormData = z.infer<typeof TaxFormSchema>;
export type PersonalInfo = z.infer<typeof PersonalInfoSchema>;
export type IncomeSources = z.infer<typeof IncomeSourcesSchema>;
export type Deductions = z.infer<typeof DeductionsSchema>;
export type Review = z.infer<typeof ReviewSchema>;
