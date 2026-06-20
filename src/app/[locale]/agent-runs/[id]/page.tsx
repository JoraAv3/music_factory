import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { StatusBadge } from "@/components/status-badge";
import { LogsViewer } from "@/components/agents/logs-viewer";
import { ProposedChangesViewer } from "@/components/agents/proposed-changes-viewer";
import { RunApprovalPanel } from "@/components/agents/run-approval-panel";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { RunStatusPoller } from "@/components/agents/run-status-poller";
import { ApprovedCommitsPanel } from "@/components/agents/approved-commits-panel";
import { getAgentRun } from "@/lib/agents/run-store";

type Props = { params: Promise<{ locale: string; id: string }> };

export default async function AgentRunDetailPage({ params }: Props) {
  const { locale, id } = await params;
  setRequestLocale(locale);

  const run = await getAgentRun(id);
  if (!run) notFound();

  const t = await getTranslations("agentRuns");
  const canApprove = run.status === "AWAITING_APPROVAL";
  const isActive = run.status === "PENDING" || run.status === "RUNNING";

  return (
    <AppShell title={`Run ${run.id.slice(0, 8)}…`} subtitle={run.agentName}>
      {isActive ? <RunStatusPoller runId={run.id} initialStatus={run.status} /> : null}
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <StatusBadge status={run.status} />
        {run.projectName ? (
          <span className="text-sm text-muted-foreground">
            {t("project")}: {run.projectName}
          </span>
        ) : null}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">{t("summary")}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p>{run.output?.summary ?? run.errorMessage ?? "—"}</p>
            {run.startedAt ? (
              <p className="text-muted-foreground">
                {t("started")}: {new Date(run.startedAt).toLocaleString()}
              </p>
            ) : null}
            {run.completedAt ? (
              <p className="text-muted-foreground">
                {t("completed")}: {new Date(run.completedAt).toLocaleString()}
              </p>
            ) : null}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">{t("input")}</CardTitle>
          </CardHeader>
          <CardContent>
            <pre className="overflow-auto rounded-md bg-muted/40 p-3 text-xs">
              {JSON.stringify(run.input, null, 2)}
            </pre>
          </CardContent>
        </Card>
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="text-base">{t("logs")}</CardTitle>
        </CardHeader>
        <CardContent>
          <LogsViewer logs={run.logs} />
        </CardContent>
      </Card>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="text-base">{t("proposedChanges")}</CardTitle>
        </CardHeader>
        <CardContent>
          {canApprove ? (
            <RunApprovalPanel runId={run.id} proposedChanges={run.proposedChanges} />
          ) : (
            <ProposedChangesViewer changes={run.proposedChanges} />
          )}
        </CardContent>
      </Card>

      {run.status === "APPROVED" && run.approvedChanges ? (
        <Card className="mt-6 border-emerald-500/30">
          <CardHeader>
            <CardTitle className="text-base">{t("approvedChanges")}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <ProposedChangesViewer changes={run.approvedChanges} />
            <ApprovedCommitsPanel
              drafts={run.contentDrafts.filter((d) => d.status === "APPROVED")}
              labels={{
                title: t("githubCommits"),
                committed: t("committed"),
                notCommitted: t("notCommitted"),
                commitFailed: t("commitFailed"),
                viewCommit: t("viewCommit"),
              }}
            />
          </CardContent>
        </Card>
      ) : null}

      {run.output && Object.keys(run.output).length > 1 ? (
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="text-base">{t("output")}</CardTitle>
          </CardHeader>
          <CardContent>
            <pre className="max-h-96 overflow-auto rounded-md bg-muted/40 p-3 text-xs">
              {JSON.stringify(run.output, null, 2)}
            </pre>
          </CardContent>
        </Card>
      ) : null}

      {run.status === "NEEDS_REVIEW" && run.output?.rawResponse ? (
        <Card className="mt-6 border-amber-500/30">
          <CardHeader>
            <CardTitle className="text-base">{t("rawOutput")}</CardTitle>
          </CardHeader>
          <CardContent>
            <pre className="max-h-96 overflow-auto rounded-md bg-muted/40 p-3 text-xs whitespace-pre-wrap">
              {String(run.output.rawResponse)}
            </pre>
            {run.output.parseErrors ? (
              <ul className="mt-3 list-disc pl-5 text-sm text-red-600 dark:text-red-400">
                {(run.output.parseErrors as string[]).map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            ) : null}
          </CardContent>
        </Card>
      ) : null}

      <div className="mt-6 flex gap-2">
        <Button variant="outline" asChild>
          <Link href="/agent-runs">{t("title")}</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href={`/agents/${run.agentId}`}>{t("agent")}</Link>
        </Button>
      </div>
    </AppShell>
  );
}
