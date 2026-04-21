import { getUserForms, createDraftForm } from '@/lib/db-functions';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get('userId');

    if (!userId) {
      return Response.json(
        { error: 'userId is required' },
        { status: 400 }
      );
    }

    const forms = await getUserForms(userId);

    return Response.json({ success: true, forms }, { status: 200 });
  } catch (error) {
    console.error('Get forms error:', error);
    return Response.json(
      { error: 'Failed to get forms' },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const { userId, taxYear, formData } = await req.json();

    if (!userId || !taxYear) {
      return Response.json(
        { error: 'userId and taxYear are required' },
        { status: 400 }
      );
    }

    console.log('Creating form for userId:', userId, 'taxYear:', taxYear);
    const form = await createDraftForm(userId, taxYear, formData);
    console.log('Form created successfully:', form.id);

    return Response.json({ success: true, form }, { status: 201 });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error('Create form error:', errorMessage);
    return Response.json(
      { error: `Failed to create form: ${errorMessage}` },
      { status: 500 }
    );
  }
}
