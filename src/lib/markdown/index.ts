/** Client-safe exports (no fs). Server code: use `@/lib/markdown/server`. */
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

export {
  buildFileTree,
  filterEntries,
  type MarkdownEntry,
  type FileTreeNode,
} from "./file-tree-utils";

export {
  PROJECT_TAB_FILES,
  PROJECT_TABS,
  projectTabToFile,
  isValidProjectTab,
  type ProjectTabId,
} from "./project-tabs";
