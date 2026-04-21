// Lazy load prisma to avoid instantiation during build time
function getPrisma() {
  // Only require/initialize at runtime, not during build
  const prismaModule = require('./prisma-client');
  return prismaModule.default || prismaModule.prisma;
}

// ============================================================================
// USER FUNCTIONS
// ============================================================================

/**
 * Create a new user
 * @param email User's email (must be unique)
 * @param password User's password (MUST be hashed in production!)
 * @param name User's display name (optional)
 * @returns User object WITHOUT password
 */
export async function createUser(email: string, password: string, name?: string) {
  const prisma = getPrisma();
  // In production, hash with bcrypt: password = await bcrypt.hash(password, 10)

  const user = await prisma.user.create({
    data: {
      email,
      password,
      name: name || undefined,
    },
    // Exclude password from returned object (for security)
    select: {
      id: true,
      email: true,
      name: true,
      createdAt: true,
    },
  });

  return user;
}

/**
 * Get user by email
 */
export async function getUserByEmail(email: string) {
  const prisma = getPrisma();
  const user = await prisma.user.findUnique({
    where: { email },
    select: {
      id: true,
      email: true,
      name: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  return user;
}

/**
 * Get user by ID
 */
export async function getUserById(userId: string) {
  const prisma = getPrisma();
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      email: true,
      name: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  return user;
}

// ============================================================================
// TAX FORM FUNCTIONS
// ============================================================================

/**
 * Create a tax form for a user (starts as DRAFT)
 * @param userId The user's ID
 * @param taxYear The tax year (e.g., 2025)
 * @param formData Optional form data as JSON string
 * @returns The created TaxForm
 */
export async function createDraftForm(userId: string, taxYear: number, formData?: string) {
  const prisma = getPrisma();
  const form = await prisma.taxForm.create({
    data: {
      userId,
      taxYear,
      status: 'DRAFT',
      formData: formData || null,
    },
  });

  return form;
}

/**
 * Update tax form with user data
 * @param formId The form's ID
 * @param formData Form data as JSON string
 * @returns The updated TaxForm
 */
export async function updateFormData(formId: string, formData: string) {
  const prisma = getPrisma();
  const form = await prisma.taxForm.update({
    where: { id: formId },
    data: { formData },
  });

  return form;
}

/**
 * Get all tax forms for a user, ordered newest first
 * @param userId The user's ID
 * @returns Array of TaxForms with related documents
 */
export async function getUserForms(userId: string) {
  const prisma = getPrisma();
  const forms = await prisma.taxForm.findMany({
    where: {
      userId,
    },
    include: {
      documents: true,
      submission: true,
    },
    orderBy: {
      createdAt: 'desc', // Newest first
    },
  });

  return forms;
}

/**
 * Get a specific tax form
 */
export async function getTaxFormById(formId: string) {
  const prisma = getPrisma();
  const form = await prisma.taxForm.findUnique({
    where: { id: formId },
    include: {
      documents: true,
      submission: true,
      user: {
        select: {
          id: true,
          email: true,
          name: true,
        },
      },
    },
  });

  return form;
}

/**
 * Update form status
 */
export async function updateFormStatus(
  formId: string,
  newStatus: 'DRAFT' | 'SUBMITTED' | 'FINALIZED' | 'REJECTED'
) {
  const prisma = getPrisma();
  const form = await prisma.taxForm.update({
    where: { id: formId },
    data: { status: newStatus },
  });

  return form;
}

// ============================================================================
// DOCUMENT FUNCTIONS
// ============================================================================

/**
 * Get all documents for a specific form
 */
export async function getFormDocuments(taxFormId: string) {
  const prisma = getPrisma();
  const documents = await prisma.document.findMany({
    where: {
      taxFormId,
    },
    orderBy: {
      createdAt: 'desc',
    },
  });

  return documents;
}

/**
 * Create a document for a user (optionally linked to a tax form)
 */
export async function createDocument(
  userId: string,
  fileName: string,
  fileUrl: string,
  docType: 'W2' | 'FORM_1099' | 'RECEIPT' | 'INVOICE' | 'OTHER' = 'OTHER',
  taxFormId?: string
) {
  const prisma = getPrisma();
  const document = await prisma.document.create({
    data: {
      userId,
      fileName,
      fileUrl,
      docType,
      taxFormId: taxFormId || null,
    },
  });

  return document;
}

/**
 * Get all documents for a user
 */
export async function getUserDocuments(userId: string) {
  const prisma = getPrisma();
  const documents = await prisma.document.findMany({
    where: {
      userId,
    },
    orderBy: {
      createdAt: 'desc',
    },
  });

  return documents;
}

// ============================================================================
// SUBMISSION FUNCTIONS
// ============================================================================

/**
 * Create a submission for a tax form
 */
export async function createSubmission(
  taxFormId: string,
  notes?: string
) {
  const prisma = getPrisma();
  const submission = await prisma.submission.create({
    data: {
      taxFormId,
      status: 'PENDING',
      notes,
    },
  });

  return submission;
}

/**
 * Update submission status
 */
export async function updateSubmissionStatus(
  submissionId: string,
  newStatus: 'PENDING' | 'ACCEPTED' | 'REJECTED'
) {
  const prisma = getPrisma();
  const submission = await prisma.submission.update({
    where: { id: submissionId },
    data: { status: newStatus },
  });

  return submission;
}

/**
 * Get submission for a tax form
 */
export async function getSubmissionByFormId(taxFormId: string) {
  const prisma = getPrisma();
  const submission = await prisma.submission.findUnique({
    where: { taxFormId },
  });

  return submission;
}

// ============================================================================
// ANALYTICS/REPORTING FUNCTIONS
// ============================================================================

/**
 * Get user statistics
 */
export async function getUserStats(userId: string) {
  const prisma = getPrisma();
  const [totalForms, draftForms, submittedForms, documents] = await Promise.all([
    prisma.taxForm.count({ where: { userId } }),
    prisma.taxForm.count({ where: { userId, status: 'DRAFT' } }),
    prisma.taxForm.count({ where: { userId, status: 'SUBMITTED' } }),
    prisma.document.count({ where: { userId } }),
  ]);

  return {
    totalForms,
    draftForms,
    submittedForms,
    documents,
  };
}

/**
 * Get forms by status
 */
export async function getFormsByStatus(
  userId: string,
  status: 'DRAFT' | 'SUBMITTED' | 'FINALIZED' | 'REJECTED'
) {
  const prisma = getPrisma();
  const forms = await prisma.taxForm.findMany({
    where: {
      userId,
      status,
    },
    orderBy: {
      createdAt: 'desc',
    },
  });

  return forms;
}
