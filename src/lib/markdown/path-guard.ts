import path from "path";
import { REPO_ROOT } from "@/lib/paths-constants";

/** Root-level guide files (exact match, no subpaths). */
export const ROOT_GUIDE_FILES = [
  "RULES.md",
  "MUSIC_GUIDE.md",
  "VIDEO_GUIDE.md",
  "MARKET_RESEARCH.md",
  "CONTENT_STRATEGY.md",
] as const;

/** Directory prefixes allowed for reading (must end with /). */
export const ALLOWED_DIR_PREFIXES = [
  "knowledge/",
  "projects/",
  "agents/",
  "docs/",
  "PROMPTS/",
] as const;

const ROOT_GUIDE_SET = new Set<string>(ROOT_GUIDE_FILES);

const ALLOWED_EXTENSIONS = new Set([".md", ".txt"]);

export class PathGuardError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "PathGuardError";
  }
}

/**
 * Normalize a repo-relative path: strip leading slashes, collapse segments, block `..`.
 */
export function normalizeRelativePath(relativePath: string): string {
  const cleaned = relativePath.replace(/\\/g, "/").replace(/^\/+/, "");
  const segments = cleaned.split("/").filter((s) => s.length > 0 && s !== ".");

  const result: string[] = [];
  for (const segment of segments) {
    if (segment === "..") {
      if (result.length === 0) {
        throw new PathGuardError("Path traversal blocked");
      }
      result.pop();
    } else {
      result.push(segment);
    }
  }

  return result.join("/");
}

/**
 * Resolve to absolute path under REPO_ROOT. Throws on traversal or escape.
 */
export function resolveGuardedPath(relativePath: string): string {
  const normalized = normalizeRelativePath(relativePath);
  const full = path.resolve(REPO_ROOT, normalized);

  if (full !== REPO_ROOT && !full.startsWith(REPO_ROOT + path.sep)) {
    throw new PathGuardError("Path traversal blocked");
  }

  return full;
}

export function isAllowedExtension(filePath: string): boolean {
  return ALLOWED_EXTENSIONS.has(path.extname(filePath).toLowerCase());
}

/**
 * Check if a normalized relative path is on the read allowlist.
 */
export function isReadablePath(relativePath: string): boolean {
  try {
    const normalized = normalizeRelativePath(relativePath);
    if (!normalized) return false;

    if (!isAllowedExtension(normalized)) return false;

    if (ROOT_GUIDE_SET.has(normalized)) return true;

    for (const prefix of ALLOWED_DIR_PREFIXES) {
      if (normalized.startsWith(prefix)) {
        return true;
      }
    }

    return false;
  } catch {
    return false;
  }
}

/**
 * Assert path is readable; returns normalized relative path or throws.
 */
export function assertReadablePath(relativePath: string): string {
  const normalized = normalizeRelativePath(relativePath);

  if (!isAllowedExtension(normalized)) {
    throw new PathGuardError(`Extension not allowed: ${normalized}`);
  }

  if (!isReadablePath(normalized)) {
    throw new PathGuardError(`Path not on allowlist: ${normalized}`);
  }

  resolveGuardedPath(normalized);
  return normalized;
}

export function getPathCategory(
  relativePath: string
): "root" | "knowledge" | "agents" | "docs" | "prompts" | "projects" | null {
  const normalized = normalizeRelativePath(relativePath);

  if (ROOT_GUIDE_SET.has(normalized)) return "root";
  if (normalized.startsWith("knowledge/")) return "knowledge";
  if (normalized.startsWith("agents/")) return "agents";
  if (normalized.startsWith("docs/")) return "docs";
  if (normalized.startsWith("PROMPTS/")) return "prompts";
  if (normalized.startsWith("projects/")) return "projects";

  return null;
}

/** Knowledge Base categories (excludes projects — separate section). */
export type KnowledgeCategory = "root" | "knowledge" | "agents" | "docs" | "prompts";

export const KNOWLEDGE_CATEGORIES: KnowledgeCategory[] = [
  "root",
  "knowledge",
  "agents",
  "docs",
  "prompts",
];

export function isKnowledgeCategory(cat: string): cat is KnowledgeCategory {
  return KNOWLEDGE_CATEGORIES.includes(cat as KnowledgeCategory);
}

export function categoryFromPath(relativePath: string): KnowledgeCategory | null {
  const cat = getPathCategory(relativePath);
  if (cat === "projects" || cat === null) return null;
  return cat;
}

/** Paths that must never be written by agents. */
export const DENIED_WRITE_BASENAMES = new Set([
  ".env",
  ".env.local",
  ".env.production",
  "package.json",
  "package-lock.json",
  "pnpm-lock.yaml",
  "yarn.lock",
]);

export const DENIED_WRITE_PATHS = new Set([
  "prisma/schema.prisma",
  "prisma/schema.postgresql.prisma",
]);

const DENIED_ACTIONS = new Set(["delete", "remove", "shell", "exec"]);

/**
 * Normalize write path and verify it matches one of the agent's allowed write paths.
 */
export function assertWritablePath(
  relativePath: string,
  allowedWritePaths: string[]
): string {
  const normalized = normalizeRelativePath(relativePath);
  const basename = normalized.split("/").pop() ?? normalized;

  if (DENIED_WRITE_BASENAMES.has(basename) || DENIED_WRITE_PATHS.has(normalized)) {
    throw new PathGuardError(`Write denied for protected path: ${normalized}`);
  }

  if (!isAllowedExtension(normalized)) {
    throw new PathGuardError(`Extension not allowed for write: ${normalized}`);
  }

  const allowed = allowedWritePaths.some((pattern) => {
    const resolved = normalizeRelativePath(pattern);
    return normalized === resolved;
  });

  if (!allowed) {
    throw new PathGuardError(`Path not in agent writePaths: ${normalized}`);
  }

  resolveGuardedPath(normalized);
  return normalized;
}

export function assertAllowedChangeAction(action: string): "create" | "update" {
  const lower = action.toLowerCase();
  if (DENIED_ACTIONS.has(lower)) {
    throw new PathGuardError(`Action denied: ${action}`);
  }
  if (lower !== "create" && lower !== "update") {
    throw new PathGuardError(`Invalid action: ${action}`);
  }
  return lower;
}

const ALWAYS_DENIED_BASENAMES = new Set([
  ".env",
  ".env.local",
  ".env.production",
  ".env.development",
]);

/**
 * Validate path before GitHub commit (approved drafts only).
 * package.json requires GITHUB_ADMIN_COMMITS=true.
 */
export function assertCommitPath(
  relativePath: string,
  allowedWritePaths: string[],
  options?: { allowAdminPaths?: boolean }
): string {
  const normalized = normalizeRelativePath(relativePath);
  const basename = normalized.split("/").pop() ?? normalized;

  if (ALWAYS_DENIED_BASENAMES.has(basename) || basename.startsWith(".env")) {
    throw new PathGuardError(`Commit denied for protected path: ${normalized}`);
  }

  if (DENIED_WRITE_PATHS.has(normalized)) {
    throw new PathGuardError(`Commit denied for protected path: ${normalized}`);
  }

  if (basename === "package.json" || DENIED_WRITE_BASENAMES.has(basename)) {
    if (!options?.allowAdminPaths) {
      throw new PathGuardError(
        `Commit denied for ${normalized} — set GITHUB_ADMIN_COMMITS=true to allow admin paths`
      );
    }
  }

  if (!isAllowedExtension(normalized)) {
    throw new PathGuardError(`Extension not allowed for commit: ${normalized}`);
  }

  const allowed = allowedWritePaths.some((pattern) => {
    const resolved = normalizeRelativePath(pattern);
    return normalized === resolved;
  });

  if (!allowed) {
    throw new PathGuardError(`Path not in agent writePaths: ${normalized}`);
  }

  resolveGuardedPath(normalized);
  return normalized;
}
