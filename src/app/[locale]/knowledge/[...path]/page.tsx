import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { KnowledgeLayout } from "@/components/markdown/knowledge-layout";
import {
  assertReadablePath,
  buildFileTree,
  categoryFromPath,
  listKnowledgeEntries,
  readMarkdownFile,
  type KnowledgeCategory,
} from "@/lib/markdown/server";

type Props = { params: Promise<{ locale: string; path: string[] }> };

export default async function KnowledgeDetailPage({ params }: Props) {
  const { locale, path: pathSegments } = await params;
  setRequestLocale(locale);

  const rawPath = pathSegments.map(decodeURIComponent).join("/");

  let filePath: string;
  try {
    filePath = assertReadablePath(rawPath);
  } catch {
    notFound();
  }

  const category = categoryFromPath(filePath);
  if (category === null) {
    notFound();
  }

  const t = await getTranslations("knowledge");
  const entries = await listKnowledgeEntries();
  const tree = buildFileTree(entries);
  const content = await readMarkdownFile(filePath);

  const categoryLabels: Record<KnowledgeCategory, string> = {
    root: t("categoryRoot"),
    knowledge: t("categoryKnowledge"),
    agents: t("categoryAgents"),
    docs: t("categoryDocs"),
    prompts: t("categoryPrompts"),
  };

  return (
    <KnowledgeLayout
      title={t("title")}
      subtitle={filePath.split("/").pop() ?? t("subtitle")}
      entries={entries}
      tree={tree}
      selectedPath={filePath}
      content={content}
      categoryLabels={categoryLabels}
      labels={{
        searchPlaceholder: t("searchPlaceholder"),
        allCategories: t("allCategories"),
        results: t("results"),
        empty: t("empty"),
        tree: t("treeView"),
        list: t("listView"),
        selectFile: t("selectFile"),
        readOnly: t("readOnly"),
      }}
    />
  );
}
