import fs from "fs/promises";
import path from "path";
import "server-only";
import {
  ALLOWED_DIR_PREFIXES,
  ROOT_GUIDE_FILES,
  assertReadablePath,
  categoryFromPath,
  isAllowedExtension,
  isReadablePath,
  normalizeRelativePath,
  resolveGuardedPath,
} from "./path-guard";
import type { MarkdownEntry } from "./file-tree-utils";
import {
  PROJECT_TAB_FILES,
  projectTabToFile,
  isValidProjectTab,
  type ProjectTabId,
} from "./project-tabs";

export { PROJECT_TAB_FILES, projectTabToFile, isValidProjectTab, type ProjectTabId };
export type { MarkdownEntry };

async function walkDirectory(relativeDir: string, entries: MarkdownEntry[]): Promise<void> {
  const normalizedDir = normalizeRelativePath(relativeDir);

  let fullDir: string;
  try {
    fullDir = resolveGuardedPath(normalizedDir);
  } catch {
    return;
  }

  let dirEntries;
  try {
    dirEntries = await fs.readdir(fullDir, { withFileTypes: true });
  } catch {
    return;
  }

  for (const entry of dirEntries) {
    const relPath = `${normalizedDir}/${entry.name}`;

    if (entry.isDirectory()) {
      await walkDirectory(relPath, entries);
    } else if (entry.isFile() && isAllowedExtension(entry.name)) {
      const normalized = normalizeRelativePath(relPath);
      const category = categoryFromPath(normalized);
      if (category) {
        entries.push({
          path: normalized,
          name: entry.name,
          category,
          dirname: path.dirname(normalized).replace(/\\/g, "/"),
        });
      }
    }
  }
}

export async function listKnowledgeEntries(): Promise<MarkdownEntry[]> {
  const entries: MarkdownEntry[] = [];

  for (const file of ROOT_GUIDE_FILES) {
    try {
      const full = resolveGuardedPath(file);
      await fs.access(full);
      entries.push({
        path: file,
        name: file,
        category: "root",
        dirname: ".",
      });
    } catch {
      // file may not exist
    }
  }

  for (const prefix of ALLOWED_DIR_PREFIXES) {
    const dir = prefix.slice(0, -1);
    if (dir === "projects") continue;
    await walkDirectory(dir, entries);
  }

  return entries.sort((a, b) => a.path.localeCompare(b.path));
}

export async function listAllReadablePaths(): Promise<string[]> {
  const knowledge = await listKnowledgeEntries();
  const projectPaths = await listProjectMarkdownPaths();
  return [...knowledge.map((e) => e.path), ...projectPaths].sort();
}

export async function listProjectMarkdownPaths(): Promise<string[]> {
  const paths: string[] = [];
  const projectsDir = resolveGuardedPath("projects");

  let slugs: string[];
  try {
    const entries = await fs.readdir(projectsDir, { withFileTypes: true });
    slugs = entries.filter((e) => e.isDirectory()).map((e) => e.name);
  } catch {
    return [];
  }

  for (const slug of slugs) {
    const projectDir = `projects/${slug}`;
    try {
      const full = resolveGuardedPath(projectDir);
      const files = await fs.readdir(full, { withFileTypes: true });
      for (const f of files) {
        if (f.isFile() && isAllowedExtension(f.name)) {
          const rel = `${projectDir}/${f.name}`;
          if (isReadablePath(rel)) paths.push(rel);
        }
      }
    } catch {
      // skip
    }
  }

  return paths.sort();
}

export async function readMarkdownFile(relativePath: string): Promise<string | null> {
  try {
    const normalized = assertReadablePath(relativePath);
    const full = resolveGuardedPath(normalized);
    return await fs.readFile(full, "utf-8");
  } catch {
    return null;
  }
}

export async function fileExists(relativePath: string): Promise<boolean> {
  try {
    const normalized = assertReadablePath(relativePath);
    const full = resolveGuardedPath(normalized);
    await fs.access(full);
    return true;
  } catch {
    return false;
  }
}

export async function discoverProjectSlugs(): Promise<string[]> {
  try {
    const full = resolveGuardedPath("projects");
    const entries = await fs.readdir(full, { withFileTypes: true });
    return entries
      .filter((e) => e.isDirectory())
      .map((e) => e.name)
      .sort();
  } catch {
    return [];
  }
}

export async function getProjectMarkdownPath(slug: string, tab: string): Promise<string | null> {
  const file = projectTabToFile(tab);
  if (!file) return null;
  const rel = `projects/${slug}/${file}`;
  if (!isReadablePath(rel)) return null;
  return rel;
}
