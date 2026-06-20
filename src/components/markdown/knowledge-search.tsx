"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { KnowledgeCategory } from "@/lib/markdown";
import type { MarkdownEntry } from "@/lib/markdown/file-tree-utils";
import { cn } from "@/lib/utils";

type KnowledgeSearchProps = {
  categories: { id: KnowledgeCategory; label: string }[];
  activeCategory?: KnowledgeCategory;
  onCategoryChange: (category: KnowledgeCategory | undefined) => void;
  query: string;
  onQueryChange: (query: string) => void;
  resultCount: number;
  labels: {
    searchPlaceholder: string;
    allCategories: string;
    results: string;
  };
  className?: string;
};

export function KnowledgeSearchBar({
  categories,
  activeCategory,
  onCategoryChange,
  query,
  onQueryChange,
  resultCount,
  labels,
  className,
}: KnowledgeSearchProps) {
  return (
    <div className={cn("space-y-3", className)}>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder={labels.searchPlaceholder}
          className="w-full rounded-md border border-border bg-background py-2 pl-9 pr-3 text-sm"
        />
      </div>

      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => onCategoryChange(undefined)}
          className={cn(
            "rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors",
            !activeCategory
              ? "bg-primary text-primary-foreground"
              : "bg-muted text-muted-foreground hover:bg-accent"
          )}
        >
          {labels.allCategories}
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => onCategoryChange(cat.id)}
            className={cn(
              "rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors",
              activeCategory === cat.id
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-accent"
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <p className="text-xs text-muted-foreground">
        {labels.results}: {resultCount}
      </p>
    </div>
  );
}

type KnowledgeFileListProps = {
  entries: MarkdownEntry[];
  selectedPath?: string | null;
  baseHref?: string;
  emptyLabel: string;
};

export function KnowledgeFileList({
  entries,
  selectedPath,
  baseHref = "/knowledge",
  emptyLabel,
}: KnowledgeFileListProps) {
  const grouped = useMemo(() => {
    return entries.reduce<Record<string, MarkdownEntry[]>>((acc, entry) => {
      acc[entry.category] = acc[entry.category] ?? [];
      acc[entry.category].push(entry);
      return acc;
    }, {});
  }, [entries]);

  if (entries.length === 0) {
    return <p className="text-sm text-muted-foreground">{emptyLabel}</p>;
  }

  return (
    <ul className="space-y-3">
      {Object.entries(grouped).map(([category, items]) => (
        <li key={category}>
          <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            {category}
          </p>
          <ul className="space-y-1">
            {items.map((item) => {
              const active = selectedPath === item.path;
              return (
                <li key={item.path}>
                  <Link
                    href={`${baseHref}/${item.path.split("/").map(encodeURIComponent).join("/")}`}
                    className={cn(
                      "block truncate rounded-md px-2 py-1.5 text-sm transition-colors",
                      active
                        ? "bg-primary/10 font-medium text-primary"
                        : "text-foreground/80 hover:bg-accent"
                    )}
                  >
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </li>
      ))}
    </ul>
  );
}

/** Client wrapper for search + filter state */
export function useKnowledgeFilter(
  allEntries: MarkdownEntry[],
  initialQuery = "",
  initialCategory?: KnowledgeCategory
) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<KnowledgeCategory | undefined>(initialCategory);

  const filtered = useMemo(() => {
    let result = allEntries;
    if (category) result = result.filter((e) => e.category === category);
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      result = result.filter(
        (e) => e.name.toLowerCase().includes(q) || e.path.toLowerCase().includes(q)
      );
    }
    return result;
  }, [allEntries, category, query]);

  return { query, setQuery, category, setCategory, filtered };
}
