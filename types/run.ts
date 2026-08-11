export type RunStatus = "success" | "running" | "failed";

export type AgentRun = {
  id: string;
  agent: string;
  task: string;
  model: string;
  status: RunStatus;
  latencyMs: number | null;
  tokens: number;
  costUsd: number;
  startedAt: string;
};
