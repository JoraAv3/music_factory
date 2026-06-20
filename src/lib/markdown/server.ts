import "server-only";

export {
  listKnowledgeEntries,
  listAllReadablePaths,
  listProjectMarkdownPaths,
  readMarkdownFile,
  fileExists,
  discoverProjectSlugs,
  getProjectMarkdownPath,
} from "./reader";

export {
  buildFileTree,
  filterEntries,
  type MarkdownEntry,
  type FileTreeNode,
} from "./file-tree-utils";

export {
  PROJECT_TAB_FILES,
  projectTabToFile,
  isValidProjectTab,
  type ProjectTabId,
} from "./project-tabs";

export {
  ROOT_GUIDE_FILES,
  ALLOWED_DIR_PREFIXES,
  KNOWLEDGE_CATEGORIES,
  PathGuardError,
  normalizeRelativePath,
  resolveGuardedPath,
  isReadablePath,
  assertReadablePath,
  getPathCategory,
  categoryFromPath,
  isKnowledgeCategory,
  type KnowledgeCategory,
} from "./path-guard";
