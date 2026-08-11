export type TraceStatus = "completed" | "running" | "failed";

export type TraceStep = {
  id: string;
  name: string;
  type: "input" | "model" | "tool" | "output";
  durationMs: number;
  summary: string;
};

export type Trace = {
  id: string;
  agent: string;
  runId: string;
  durationMs: number;
  tokenUsage: number;
  status: TraceStatus;
  startedAt: string;
  steps: TraceStep[];
};
