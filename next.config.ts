import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  /** Prisma + Cursor SDK must stay on the Node.js server bundle. */
  serverExternalPackages: ["@prisma/client", "@cursor/sdk"],
  poweredByHeader: false,
};

export default withNextIntl(nextConfig);
