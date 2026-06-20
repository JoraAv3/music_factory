import { NextResponse } from "next/server";
import { listAgentRuns } from "@/lib/agents/run-store";
import type { AgentRunStatus } from "@/lib/agents/types";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const agentId = searchParams.get("agentId") ?? undefined;
  const projectSlug = searchParams.get("projectSlug") ?? undefined;
  const status = searchParams.get("status") as AgentRunStatus | null;

  const runs = await listAgentRuns({
    agentId,
    projectSlug,
    status: status ?? undefined,
  });

  return NextResponse.json({ runs });
}
