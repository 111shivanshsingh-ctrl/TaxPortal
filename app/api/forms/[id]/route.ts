import { updateFormStatus, getTaxFormById } from '@/lib/db-functions';

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    if (!id) {
      return Response.json(
        { error: 'Form ID is required' },
        { status: 400 }
      );
    }

    const form = await getTaxFormById(id);

    if (!form) {
      return Response.json(
        { error: 'Form not found' },
        { status: 404 }
      );
    }

    // Parse formData if it exists
    let parsedFormData = null;
    if (form.formData) {
      try {
        parsedFormData = JSON.parse(form.formData);
      } catch (e) {
        console.error('Failed to parse form data:', e);
      }
    }

    return Response.json(
      {
        success: true,
        form: {
          ...form,
          formData: parsedFormData,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error('Get form error:', errorMessage);
    return Response.json(
      { error: `Failed to get form: ${errorMessage}` },
      { status: 500 }
    );
  }
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { status } = await req.json();

    if (!id || !status) {
      return Response.json(
        { error: 'Form ID and status are required' },
        { status: 400 }
      );
    }

    const form = await updateFormStatus(id, status);

    return Response.json({ success: true, form }, { status: 200 });
  } catch (error) {
    console.error('Update form error:', error);
    return Response.json(
      { error: 'Failed to update form' },
      { status: 500 }
    );
  }
}
