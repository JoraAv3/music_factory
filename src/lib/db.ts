import { PrismaClient } from "@/generated/prisma";
import { getPrismaSchemaPath } from "@/lib/runtime-env";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

/** True when DATABASE_URL is set (SQLite file or PostgreSQL). */
export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL);
}

export function getDefaultDatabaseUrl(): string {
  return "file:./prisma/dev.db";
}

/** Active Prisma schema path (SQLite local vs PostgreSQL production). */
export { getPrismaSchemaPath };
