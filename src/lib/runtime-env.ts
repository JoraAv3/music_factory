/**
 * Deployment/runtime helpers for Vercel vs local dev.
 * Server-only usage recommended.
 */

export function isVercel(): boolean {
  return process.env.VERCEL === "1";
}

export function isProductionRuntime(): boolean {
  return process.env.NODE_ENV === "production" || isVercel();
}

/** Production/Vercel has no persistent local filesystem for writes. */
export function allowFilesystemWrites(): boolean {
  return !isProductionRuntime();
}

/** Cursor SDK must use cloud runtime on Vercel/production. */
export function requireCursorCloudRuntime(): boolean {
  return isProductionRuntime();
}

export function getPrismaSchemaPath(): string {
  const url = process.env.DATABASE_URL ?? "";
  if (isVercel() || url.startsWith("postgresql") || url.startsWith("postgres://")) {
    return "prisma/schema.postgresql.prisma";
  }
  return "prisma/schema.prisma";
}
