import { createUser, getUserByEmail } from '@/lib/db-functions';

export async function POST(req: Request) {
  try {
    const { email, password, name } = await req.json();

    if (!email || !password) {
      return Response.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }

    // Check if user already exists
    let user = await getUserByEmail(email);
    if (!user) {
      user = await createUser(email, password, name);
    }

    return Response.json({ success: true, user }, { status: 201 });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error('Create user error:', errorMessage);
    return Response.json(
      { error: `Failed to create user: ${errorMessage}` },
      { status: 500 }
    );
  }
}
