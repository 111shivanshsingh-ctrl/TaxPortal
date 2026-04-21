import prisma from '../lib/prisma-client';

async function main() {
  console.log('🌱 Seeding database...');

  // Create a demo user
  const user = await prisma.user.upsert({
    where: { email: 'demo@example.com' },
    update: {},
    create: {
      email: 'demo@example.com',
      password: 'demo123', // In production, hash this!
      name: 'Demo User',
    },
  });

  console.log(`✅ User created/found: ${user.id}`);
  console.log(`💾 Store this ID for testing: ${user.id}`);

  // Save to .env.local for reference
  console.log(`\n📝 Add this to your .env.local or .env file:`);
  console.log(`NEXT_PUBLIC_DEMO_USER_ID=${user.id}`);
}

main()
  .catch((e) => {
    console.error('❌ Seeding error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
