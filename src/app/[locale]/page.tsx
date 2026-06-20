import { getTranslations, setRequestLocale } from "next-intl/server";
import { AppShell } from "@/components/app-shell";
import { ProjectCard } from "@/components/project-card";
import { AgentCard } from "@/components/agent-card";
import { AgentRunRow } from "@/components/agent-run-row";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "@/i18n/navigation";
import { listAgentConfigs } from "@/lib/agents/registry";
import { listAgentRuns } from "@/lib/agents/run-store";
import { mockProjects } from "@/lib/mock-data";

type Props = { params: Promise<{ locale: string }> };

export default async function DashboardPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("dashboard");
  const tCommon = await getTranslations("common");

  const recentRuns = (await listAgentRuns()).slice(0, 4);
  const agents = (await listAgentConfigs()).slice(0, 3);

  return (
    <AppShell title={t("title")} subtitle={t("subtitle")}>
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              {t("activeProjects")}
            </h2>
            <Link href="/projects" className="text-sm text-primary hover:underline">
              {tCommon("viewAll")}
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {mockProjects.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              {t("recentRuns")}
            </h2>
            <Link href="/agent-runs" className="text-sm text-primary hover:underline">
              {tCommon("viewAll")}
            </Link>
          </div>
          <div className="space-y-2">
            {recentRuns.map((run) => (
              <AgentRunRow key={run.id} run={run} />
            ))}
          </div>
        </section>
      </div>

      <section className="mt-8">
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          {t("quickActions")}
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {agents.map((agent) => (
            <AgentCard key={agent.id} agent={agent} />
          ))}
        </div>
      </section>

      <Card className="mt-8 border-dashed">
        <CardHeader>
          <CardTitle className="text-base">Phase 2</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          Agent registry + Cursor SDK runs + approve/reject (DB only, no file writes).
        </CardContent>
      </Card>
    </AppShell>
  );
}
