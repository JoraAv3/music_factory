import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { MarkdownViewer } from "@/components/markdown-viewer";
import { ProjectBreadcrumbs } from "@/components/projects/project-breadcrumbs";
import { ProjectTabs } from "@/components/projects/project-tabs";
import { AgentRunRow } from "@/components/agent-run-row";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "@/i18n/navigation";
import { isValidProjectTab, PROJECT_TABS, type ProjectTabId } from "@/lib/markdown";
import { listAgentRuns } from "@/lib/agents/run-store";
import {
  getProjectBySlug,
  getProjectTabAvailability,
  readProjectTab,
} from "@/lib/projects";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
  searchParams: Promise<{ tab?: string }>;
};

export default async function ProjectDetailPage({ params, searchParams }: Props) {
  const { locale, slug } = await params;
  const { tab: tabParam } = await searchParams;
  setRequestLocale(locale);

  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  const activeTab: ProjectTabId =
    tabParam && isValidProjectTab(tabParam) ? tabParam : "concept";

  const t = await getTranslations("projects");
  const tabMeta = PROJECT_TABS.find((tab) => tab.id === activeTab)!;
  const tabLabel = t(tabMeta.labelKey);

  const tabLabels = Object.fromEntries(
    PROJECT_TABS.map((tab) => [tab.labelKey, t(tab.labelKey)])
  );

  const fileExists = await getProjectTabAvailability(slug);
  const runs = await listAgentRuns({ projectSlug: slug });

  let content: string | null = null;
  if (activeTab !== "runs") {
    content = await readProjectTab(slug, activeTab);
  }

  return (
    <AppShell title={project.name} subtitle={`${project.brandName} · ${t("detail")}`}>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <StatusBadge status={project.status} />
        <span className="text-sm text-muted-foreground">{project.genre}</span>
        <span className="text-xs text-muted-foreground">{t("readOnly")}</span>
      </div>

      <ProjectTabs
        slug={slug}
        activeTab={activeTab}
        labels={tabLabels}
        fileExists={fileExists as Partial<Record<Exclude<ProjectTabId, "runs">, boolean>>}
      />

      <div className="mt-6">
        {activeTab === "runs" ? (
          <section className="space-y-3">
            <ProjectBreadcrumbs
              projectName={project.name}
              projectSlug={slug}
              tabLabel={tabLabel}
              projectsLabel={t("title")}
            />
            <h2 className="text-sm font-semibold">{tabLabel}</h2>
            {runs.length === 0 ? (
              <p className="text-sm text-muted-foreground">{t("noRuns")}</p>
            ) : (
              runs.map((run) => <AgentRunRow key={run.id} run={run} />)
            )}
          </section>
        ) : (
          <>
            <ProjectBreadcrumbs
              projectName={project.name}
              projectSlug={slug}
              tabLabel={tabLabel}
              projectsLabel={t("title")}
            />
            <Card>
              <CardHeader>
                <CardTitle className="text-base">{tabLabel}</CardTitle>
              </CardHeader>
              <CardContent>
                {content ? (
                  <MarkdownViewer content={content} className="max-w-none" />
                ) : (
                  <p className="text-muted-foreground">{t("fileMissing")}</p>
                )}
              </CardContent>
            </Card>
          </>
        )}
      </div>

      <div className="mt-6">
        <Button variant="outline" asChild>
          <Link href="/projects">{t("title")}</Link>
        </Button>
      </div>
    </AppShell>
  );
}
