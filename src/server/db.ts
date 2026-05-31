import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

// Prevents new instances to open with each reload
export const db = globalForPrisma.prisma ?? new PrismaClient()

globalForPrisma.prisma = db