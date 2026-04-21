import { createDocument, getUserDocuments, getFormDocuments } from '@/lib/db-functions';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get('userId');
    const taxFormId = searchParams.get('taxFormId');

    if (taxFormId) {
      const documents = await getFormDocuments(taxFormId);
      return Response.json({ success: true, documents }, { status: 200 });
    }

    if (userId) {
      const documents = await getUserDocuments(userId);
      return Response.json({ success: true, documents }, { status: 200 });
    }

    return Response.json(
      { error: 'userId or taxFormId is required' },
      { status: 400 }
    );
  } catch (error) {
    console.error('Get documents error:', error);
    return Response.json(
      { error: 'Failed to get documents' },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const { userId, fileName, fileUrl, docType, taxFormId } = await req.json();

    if (!userId || !fileName || !fileUrl) {
      return Response.json(
        { error: 'userId, fileName, and fileUrl are required' },
        { status: 400 }
      );
    }

    const document = await createDocument(
      userId,
      fileName,
      fileUrl,
      docType || 'OTHER',
      taxFormId
    );

    return Response.json({ success: true, document }, { status: 201 });
  } catch (error) {
    console.error('Create document error:', error);
    return Response.json(
      { error: 'Failed to create document' },
      { status: 500 }
    );
  }
}
