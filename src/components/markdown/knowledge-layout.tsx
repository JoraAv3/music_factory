import { AppShell } from "@/components/app-shell";
import { MarkdownViewer } from "@/components/markdown-viewer";
import { KnowledgeBrowser } from "@/components/markdown/knowledge-browser";
import { MarkdownBreadcrumbs } from "@/components/markdown/breadcrumbs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { FileTreeNode, KnowledgeCategory, MarkdownEntry } from "@/lib/markdown";

type KnowledgeLayoutProps = {
  title: string;
  subtitle: string;
  entries: MarkdownEntry[];
  tree: FileTreeNode[];
  selectedPath?: string | null;
  content?: string | null;
  categoryLabels: Record<KnowledgeCategory, string>;
  labels: {
    searchPlaceholder: string;
    allCategories: string;
    results: string;
    empty: string;
    tree: string;
    list: string;
    selectFile: string;
    readOnly: string;
  };
};

export function KnowledgeLayout({
  title,
  subtitle,
  entries,
  tree,
  selectedPath,
  content,
  categoryLabels,
  labels,
}: KnowledgeLayoutProps) {
  return (
    <AppShell title={title} subtitle={subtitle}>
      <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
        <aside className="rounded-xl border border-border bg-card p-4">
          <KnowledgeBrowser
            entries={entries}
            tree={tree}
            selectedPath={selectedPath}
            categoryLabels={categoryLabels}
            labels={{
              searchPlaceholder: labels.searchPlaceholder,
              allCategories: labels.allCategories,
              results: labels.results,
              empty: labels.empty,
              tree: labels.tree,
              list: labels.list,
            }}
          />
        </aside>

        <div className="min-w-0">
          {selectedPath ? (
            <>
              <MarkdownBreadcrumbs filePath={selectedPath} rootLabel={title} />
              <Card>
                <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
                  <CardTitle className="font-mono text-sm">{selectedPath}</CardTitle>
                  <span className="text-xs text-muted-foreground">{labels.readOnly}</span>
                </CardHeader>
                <CardContent>
                  {content ? (
                    <MarkdownViewer content={content} className="max-w-none" />
                  ) : (
                    <p className="text-muted-foreground">{labels.empty}</p>
                  )}
                </CardContent>
              </Card>
            </>
          ) : (
            <Card className="border-dashed">
              <CardContent className="flex min-h-[320px] items-center justify-center py-12 text-center text-muted-foreground">
                {labels.selectFile}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </AppShell>
  );
}
