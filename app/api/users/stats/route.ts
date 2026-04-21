import { getUserStats, getFormsByStatus } from '@/lib/db-functions';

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

    const stats = await getUserStats(userId);

    return Response.json({ success: true, stats }, { status: 200 });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error('❌ Get stats error:', errorMessage);
    return Response.json(
      { error: `Failed to get user stats: ${errorMessage}` },
      { status: 500 }
    );
  }
}
