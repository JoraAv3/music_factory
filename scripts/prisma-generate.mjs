import { execSync } from "node:child_process";

const usePostgres =
  process.env.VERCEL === "1" ||
  process.env.DATABASE_URL?.startsWith("postgresql") ||
  process.env.DATABASE_URL?.startsWith("postgres://");

const schema = usePostgres ? "prisma/schema.postgresql.prisma" : "prisma/schema.prisma";

execSync(`npx prisma generate --schema=${schema}`, { stdio: "inherit" });
