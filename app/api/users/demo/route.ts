export async function GET() {
  try {
    // Dynamically import to avoid build-time instantiation
    const { default: prisma } = await import('@/lib/prisma-client');

    // Get or create demo user
    let user = await prisma.user.findUnique({
      where: { email: 'demo@example.com' },
      select: {
        id: true,
        email: true,
        name: true,
      },
    });

    // If no demo user exists, create one
    if (!user) {
      console.log('Creating demo user...');
      user = await prisma.user.create({
        data: {
          email: 'demo@example.com',
          password: 'demo123', // Not hashed for demo purposes
          name: 'Demo User',
        },
        select: {
          id: true,
          email: true,
          name: true,
        },
      });
      console.log('Demo user created:', user.id);
    } else {
      console.log('Demo user found:', user.id);
    }

    return Response.json({ success: true, user }, { status: 200 });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error('❌ Demo user error:', errorMessage);
    return Response.json(
      { error: `Failed to get demo user: ${errorMessage}` },
      { status: 500 }
    );
  }
}
