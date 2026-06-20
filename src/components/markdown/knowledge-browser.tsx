"use client";

import { useMemo, useState } from "react";
import type { KnowledgeCategory } from "@/lib/markdown";
import type { FileTreeNode, MarkdownEntry } from "@/lib/markdown/file-tree-utils";
import { buildFileTree } from "@/lib/markdown/file-tree-utils";
import { FileTree } from "./file-tree";
import { KnowledgeFileList, KnowledgeSearchBar } from "./knowledge-search";

type KnowledgeBrowserProps = {
  entries: MarkdownEntry[];
  tree: FileTreeNode[];
  selectedPath?: string | null;
  categoryLabels: Record<KnowledgeCategory, string>;
  labels: {
    searchPlaceholder: string;
    allCategories: string;
    results: string;
    empty: string;
    tree: string;
    list: string;
  };
};

export function KnowledgeBrowser({
  entries,
  tree,
  selectedPath,
  categoryLabels,
  labels,
}: KnowledgeBrowserProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<KnowledgeCategory | undefined>();
  const [view, setView] = useState<"tree" | "list">("tree");

  const categories = (Object.keys(categoryLabels) as KnowledgeCategory[]).map((id) => ({
    id,
    label: categoryLabels[id],
  }));

  const filtered = useMemo(() => {
    let result = entries;
    if (category) result = result.filter((e) => e.category === category);
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      result = result.filter(
        (e) => e.name.toLowerCase().includes(q) || e.path.toLowerCase().includes(q)
      );
    }
    return result;
  }, [entries, category, query]);

  const filteredTree = useMemo(() => buildFileTree(filtered), [filtered]);

  return (
    <div className="space-y-4">
      <KnowledgeSearchBar
        categories={categories}
        activeCategory={category}
        onCategoryChange={setCategory}
        query={query}
        onQueryChange={setQuery}
        resultCount={filtered.length}
        labels={{
          searchPlaceholder: labels.searchPlaceholder,
          allCategories: labels.allCategories,
          results: labels.results,
        }}
      />

      <div className="flex gap-1 rounded-md border border-border p-0.5">
        <button
          type="button"
          onClick={() => setView("tree")}
          className={`flex-1 rounded px-2 py-1 text-xs ${view === "tree" ? "bg-primary/10 text-primary" : "text-muted-foreground"}`}
        >
          {labels.tree}
        </button>
        <button
          type="button"
          onClick={() => setView("list")}
          className={`flex-1 rounded px-2 py-1 text-xs ${view === "list" ? "bg-primary/10 text-primary" : "text-muted-foreground"}`}
        >
          {labels.list}
        </button>
      </div>

      <div className="max-h-[calc(100vh-16rem)] overflow-y-auto">
        {view === "tree" ? (
          <FileTree nodes={filteredTree.length > 0 ? filteredTree : tree} selectedPath={selectedPath} />
        ) : (
          <KnowledgeFileList
            entries={filtered}
            selectedPath={selectedPath}
            emptyLabel={labels.empty}
          />
        )}
      </div>
    </div>
  );
}
