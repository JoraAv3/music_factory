import { NextResponse } from "next/server";
import { listAgentConfigs } from "@/lib/agents/registry";

export async function GET() {
  const agents = await listAgentConfigs();
  return NextResponse.json({ agents });
}
