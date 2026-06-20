import { NextResponse } from "next/server";
import { approveAgentRun } from "@/lib/agents/run-store";
import type { ApproveRunInput } from "@/lib/agents/types";

type Params = { params: Promise<{ id: string }> };

export async function POST(request: Request, { params }: Params) {
  try {
    const { id } = await params;
    const body = (await request.json().catch(() => ({}))) as ApproveRunInput;
    const run = await approveAgentRun(id, body);
    if (!run) {
      return NextResponse.json({ error: "Run not found" }, { status: 404 });
    }
    return NextResponse.json({ run });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Approve failed";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
