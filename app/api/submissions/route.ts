import { createSubmission, getSubmissionByFormId, updateSubmissionStatus } from '@/lib/db-functions';

export async function POST(req: Request) {
  try {
    const { taxFormId, notes } = await req.json();

    if (!taxFormId) {
      return Response.json(
        { error: 'taxFormId is required' },
        { status: 400 }
      );
    }

    // Check if submission already exists
    const existing = await getSubmissionByFormId(taxFormId);
    if (existing) {
      return Response.json(
        { error: 'Submission already exists for this form' },
        { status: 400 }
      );
    }

    const submission = await createSubmission(taxFormId, notes);

    return Response.json({ success: true, submission }, { status: 201 });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error('❌ Create submission error:', errorMessage);
    return Response.json(
      { error: `Failed to create submission: ${errorMessage}` },
      { status: 500 }
    );
  }
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const taxFormId = searchParams.get('taxFormId');

    if (!taxFormId) {
      return Response.json(
        { error: 'taxFormId is required' },
        { status: 400 }
      );
    }

    const submission = await getSubmissionByFormId(taxFormId);

    if (!submission) {
      return Response.json(
        { error: 'Submission not found' },
        { status: 404 }
      );
    }

    return Response.json({ success: true, submission }, { status: 200 });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error('❌ Get submission error:', errorMessage);
    return Response.json(
      { error: `Failed to get submission: ${errorMessage}` },
      { status: 500 }
    );
  }
}
