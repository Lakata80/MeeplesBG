import { PrismaClient, Prisma } from '@prisma/client'

function makePrisma() {
  return new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
  }).$extends({
    query: {
      async $allOperations({ args, query }) {
        for (let attempt = 1; attempt <= 3; attempt++) {
          try {
            return await query(args)
          } catch (e) {
            if (
              e instanceof Prisma.PrismaClientKnownRequestError &&
              (e.code === 'P1001' || e.code === 'P2024') &&
              attempt < 3
            ) {
              await new Promise(r => setTimeout(r, attempt * 500))
              continue
            }
            throw e
          }
        }
        throw new Error('unreachable')
      },
    },
  })
}

const globalForPrisma = globalThis as unknown as {
  prisma: ReturnType<typeof makePrisma> | undefined
}

export const prisma = globalForPrisma.prisma ?? makePrisma()

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma
