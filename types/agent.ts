export type AgentStatus = "active" | "idle" | "offline";

export type Agent = {
  id: string;
  name: string;
  description: string;
  model: string;
  status: AgentStatus;
  totalRuns: number;
  successRate: number;
  averageLatencyMs: number;
  lastActiveAt: string;
};
