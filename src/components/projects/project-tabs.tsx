"use client";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { PROJECT_TABS, type ProjectTabId } from "@/lib/markdown";

type ProjectTabsProps = {
  slug: string;
  activeTab: ProjectTabId;
  labels: Record<string, string>;
  fileExists?: Partial<Record<Exclude<ProjectTabId, "runs">, boolean>>;
};

export function ProjectTabs({ slug, activeTab, labels, fileExists }: ProjectTabsProps) {
  return (
    <nav className="flex flex-wrap gap-1 border-b border-border pb-px">
      {PROJECT_TABS.map((tab) => {
        const missing =
          tab.id !== "runs" && fileExists && fileExists[tab.id as Exclude<ProjectTabId, "runs">] === false;
        return (
          <Link
            key={tab.id}
            href={`/projects/${slug}?tab=${tab.id}`}
            className={cn(
              "rounded-t-md px-3 py-2 text-sm font-medium transition-colors",
              activeTab === tab.id
                ? "border border-b-0 border-border bg-background text-primary"
                : "text-muted-foreground hover:bg-accent hover:text-foreground",
              missing && "opacity-50"
            )}
          >
            {labels[tab.labelKey] ?? tab.id}
          </Link>
        );
      })}
    </nav>
  );
}
