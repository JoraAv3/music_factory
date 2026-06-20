export {
  listKnowledgeEntries,
  readMarkdownFile,
  PROJECT_TAB_FILES,
} from "@/lib/markdown/server";

export type { MarkdownEntry as KnowledgeEntry } from "@/lib/markdown/file-tree-utils";

/** @deprecated Use PROJECT_TAB_FILES from `@/lib/markdown` */
export { PROJECT_TAB_FILES as PROJECT_SCHEMA_FILES } from "@/lib/markdown/project-tabs";

export async function getKnowledgeEntries() {
  const { listKnowledgeEntries } = await import("@/lib/markdown/server");
  return listKnowledgeEntries();
}
