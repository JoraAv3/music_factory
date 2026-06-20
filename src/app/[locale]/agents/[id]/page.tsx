import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { MarkdownViewer } from "@/components/markdown-viewer";
import { AgentRunRow } from "@/components/agent-run-row";
import { AgentRunForm } from "@/components/agents/agent-run-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "@/i18n/navigation";
import { readMarkdownFile } from "@/lib/content";
import { loadAgentConfig, resolveAgentPaths } from "@/lib/agents/registry";
import { listAgentRuns } from "@/lib/agents/run-store";
import { listProjects } from "@/lib/projects";

type Props = { params: Promise<{ locale: string; id: string }> };

export default async function AgentDetailPage({ params }: Props) {
  const { locale, id } = await params;
  setRequestLocale(locale);

  const agent = await loadAgentConfig(id);
  if (!agent) notFound();

  const t = await getTranslations("agents");
  const spec = agent.specPath ? await readMarkdownFile(agent.specPath) : null;
  const runs = await listAgentRuns({ agentId: agent.id });
  const projects = await listProjects();
  const projectSlug = projects[0]?.slug ?? "armenian-reggae";

  return (
    <AppShell title={agent.name} subtitle={t("detail")}>
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <Badge variant={agent.status === "enabled" ? "default" : "outline"}>{agent.status}</Badge>
        <span className="text-sm text-muted-foreground">Role: {agent.role}</span>
      </div>

      <p className="mb-6 text-muted-foreground">{agent.description}</p>

      <div className="mb-8 grid gap-6 lg:grid-cols-2">
        <AgentRunForm
          agent={agent}
          projects={projects}
          labels={{
            title: t("runFormTitle"),
            project: t("project"),
            noProject: t("noProject"),
            submit: t("runAgent"),
            submitting: t("submitting"),
            error: t("runError"),
          }}
        />

        <Card>
          <CardHeader>
            <CardTitle className="text-base">{t("permissions")}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <div>
              <p className="mb-2 font-medium text-muted-foreground">{t("readPaths")}</p>
              <ul className="space-y-1 font-mono text-xs">
                {resolveAgentPaths(agent.readPaths, projectSlug).map((p) => (
                  <li key={p} className="text-foreground/80">{p}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-2 font-medium text-muted-foreground">{t("writePaths")}</p>
              <ul className="space-y-1 font-mono text-xs">
                {resolveAgentPaths(agent.writePaths, projectSlug).map((p) => (
                  <li key={p} className="text-foreground/80">{p}</li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>

      {runs.length > 0 ? (
        <section className="mb-8 space-y-3">
          <h2 className="text-sm font-semibold">{t("recentRuns")}</h2>
          {runs.slice(0, 5).map((run) => (
            <AgentRunRow key={run.id} run={run} />
          ))}
        </section>
      ) : null}

      {spec ? (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">{t("spec")}</CardTitle>
          </CardHeader>
          <CardContent>
            <MarkdownViewer content={spec} className="max-w-none" />
          </CardContent>
        </Card>
      ) : null}

      <div className="mt-6">
        <Button variant="outline" asChild>
          <Link href="/agents">{t("title")}</Link>
        </Button>
      </div>
    </AppShell>
  );
}
