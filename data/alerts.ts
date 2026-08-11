import type { Alert } from "@/types/alert";

export const alerts: Alert[] = [
  { id: "alert_001", title: "Failure rate above threshold", description: "Failure rate reached 12.4% over the last 15 minutes.", severity: "critical", sourceAgent: "Sales Copilot", status: "open", triggeredAt: "2026-08-09T08:21:00.000Z" },
  { id: "alert_002", title: "Latency degradation", description: "P95 latency is 38% higher than the configured baseline.", severity: "high", sourceAgent: "Research Agent", status: "open", triggeredAt: "2026-08-09T08:16:00.000Z" },
  { id: "alert_003", title: "Token usage spike", description: "Average token usage exceeded 3,500 tokens per run.", severity: "medium", sourceAgent: "Document Reviewer", status: "acknowledged", triggeredAt: "2026-08-09T07:52:00.000Z" },
  { id: "alert_004", title: "Agent inactive", description: "No runs have been observed during the expected schedule.", severity: "low", sourceAgent: "Invoice Processor", status: "open", triggeredAt: "2026-08-09T06:30:00.000Z" },
  { id: "alert_005", title: "Success rate recovered", description: "Success rate has returned to its configured operating range.", severity: "low", sourceAgent: "Support Triage", status: "acknowledged", triggeredAt: "2026-08-08T22:12:00.000Z" },
];
