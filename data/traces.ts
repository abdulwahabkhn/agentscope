import type { Trace } from "@/types/trace";

export const traces: Trace[] = [
  { id: "trace_8f21a", agent: "Support Triage", runId: "run_001", durationMs: 1120, tokenUsage: 2134, status: "completed", startedAt: "2026-08-09T08:24:31.000Z", steps: [
    { id: "step_001_1", name: "Receive request", type: "input", durationMs: 12, summary: "Received a refund request with order context." },
    { id: "step_001_2", name: "Classify intent", type: "model", durationMs: 842, summary: "Classified the request as refund_eligibility." },
    { id: "step_001_3", name: "Route ticket", type: "output", durationMs: 266, summary: "Assigned the ticket to the billing queue." },
  ] },
  { id: "trace_2c47b", agent: "Research Agent", runId: "run_002", durationMs: 4380, tokenUsage: 1842, status: "running", startedAt: "2026-08-09T08:24:28.000Z", steps: [
    { id: "step_002_1", name: "Parse brief", type: "input", durationMs: 20, summary: "Parsed companies and requested pricing dimensions." },
    { id: "step_002_2", name: "Search sources", type: "tool", durationMs: 3180, summary: "Collected public pricing pages for comparison." },
    { id: "step_002_3", name: "Draft comparison", type: "model", durationMs: 1180, summary: "Drafting a normalized pricing comparison." },
  ] },
  { id: "trace_91de4", agent: "Sales Copilot", runId: "run_003", durationMs: 3480, tokenUsage: 3912, status: "failed", startedAt: "2026-08-09T08:24:21.000Z", steps: [
    { id: "step_003_1", name: "Load lead", type: "input", durationMs: 18, summary: "Loaded account and contact attributes." },
    { id: "step_003_2", name: "Enrich account", type: "tool", durationMs: 1270, summary: "Retrieved recent account activity." },
    { id: "step_003_3", name: "Generate email", type: "model", durationMs: 2192, summary: "Generation stopped after a model timeout." },
  ] },
  { id: "trace_4ab62", agent: "Document Reviewer", runId: "run_006", durationMs: 1640, tokenUsage: 2738, status: "completed", startedAt: "2026-08-09T08:23:58.000Z", steps: [
    { id: "step_006_1", name: "Read contract", type: "input", durationMs: 160, summary: "Loaded and segmented the contract text." },
    { id: "step_006_2", name: "Extract dates", type: "model", durationMs: 1220, summary: "Identified renewal and notice period dates." },
    { id: "step_006_3", name: "Validate result", type: "output", durationMs: 260, summary: "Returned structured dates with source clauses." },
  ] },
];
