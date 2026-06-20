import { execSync } from "node:child_process";

const schema = "prisma/schema.postgresql.prisma";

execSync(`npx prisma generate --schema=${schema}`, { stdio: "inherit" });

if (process.env.DATABASE_URL) {
  execSync(`npx prisma migrate deploy --schema=${schema}`, { stdio: "inherit" });
} else {
  console.warn("[build] DATABASE_URL not set — skipping prisma migrate deploy");
}

execSync("next build", { stdio: "inherit" });
