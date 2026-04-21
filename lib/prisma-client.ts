import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

// Only instantiate at runtime, never during build
export const prisma =
  globalForPrisma.prisma ||
  (() => {
    try {
      const client = new PrismaClient({
        log: process.env.NODE_ENV === 'development' ? ['error'] : ['error'],
      });

      if (process.env.NODE_ENV !== 'production') {
        globalForPrisma.prisma = client;
      }

      return client;
    } catch (error) {
      console.error('Failed to create Prisma client:', error);
      throw error;
    }
  })();

export default prisma;
