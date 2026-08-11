import { NextResponse } from "next/server";

import { agentRuns } from "@/data/runs";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(agentRuns);
}