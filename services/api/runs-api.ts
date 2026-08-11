import type { AgentRun } from "@/types/run";

import { apiClient } from "./api-client";

export function getRuns(signal?: AbortSignal): Promise<AgentRun[]> {
  return apiClient<AgentRun[]>("/api/runs", { signal });
}
