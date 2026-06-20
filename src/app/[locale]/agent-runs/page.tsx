import { getTranslations, setRequestLocale } from "next-intl/server";
import { AppShell } from "@/components/app-shell";
import { AgentRunRow } from "@/components/agent-run-row";
import { listAgentRuns } from "@/lib/agents/run-store";

type Props = { params: Promise<{ locale: string }> };

export default async function AgentRunsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("agentRuns");

  const runs = await listAgentRuns();

  return (
    <AppShell title={t("title")} subtitle={t("subtitle")}>
      {runs.length === 0 ? (
        <p className="text-sm text-muted-foreground">{t("empty")}</p>
      ) : (
        <div className="space-y-2">
          {runs.map((run) => (
            <AgentRunRow key={run.id} run={run} />
          ))}
        </div>
      )}
    </AppShell>
  );
}
