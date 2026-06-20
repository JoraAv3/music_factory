import { getTranslations, setRequestLocale } from "next-intl/server";
import { KnowledgeLayout } from "@/components/markdown/knowledge-layout";
import { buildFileTree, listKnowledgeEntries, type KnowledgeCategory } from "@/lib/markdown/server";

type Props = { params: Promise<{ locale: string }> };

export default async function KnowledgePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("knowledge");

  const entries = await listKnowledgeEntries();
  const tree = buildFileTree(entries);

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
      subtitle={t("subtitle")}
      entries={entries}
      tree={tree}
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
