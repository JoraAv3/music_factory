import { getTranslations, setRequestLocale } from "next-intl/server";
import { AppShell } from "@/components/app-shell";
import { AgentCard } from "@/components/agent-card";
import { listAgentConfigs } from "@/lib/agents/registry";

type Props = { params: Promise<{ locale: string }> };

export default async function AgentsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("agents");

  const agents = await listAgentConfigs();

  return (
    <AppShell title={t("title")} subtitle={t("subtitle")}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {agents.map((agent) => (
          <AgentCard key={agent.id} agent={agent} />
        ))}
      </div>
    </AppShell>
  );
}
