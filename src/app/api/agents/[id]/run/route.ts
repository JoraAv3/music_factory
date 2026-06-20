import { NextResponse } from "next/server";
import { after } from "next/server";
import { executeAgentRun, prepareAgentRun } from "@/lib/agents/orchestrator";
import { getAgentRun } from "@/lib/agents/run-store";
import type { StartRunInput } from "@/lib/agents/types";

export const maxDuration = 300;

type Params = { params: Promise<{ id: string }> };

export async function POST(request: Request, { params }: Params) {
  try {
    const { id } = await params;
    const body = (await request.json()) as StartRunInput;

    if (!body.input || typeof body.input !== "object") {
      return NextResponse.json({ error: "input is required" }, { status: 400 });
    }

    const run = await prepareAgentRun(id, body);

    after(async () => {
      try {
        await executeAgentRun(run.id, id, body);
      } catch (err) {
        console.error("[agent-run] background execution failed:", err);
      }
    });

    const latest = (await getAgentRun(run.id)) ?? run;
    return NextResponse.json({ run: latest }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to start run";
    const status = message.includes("not found") ? 404 : 400;
    return NextResponse.json({ error: message }, { status });
  }
}
