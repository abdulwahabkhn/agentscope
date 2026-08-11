import type { Agent } from "@/types/agent";

export const agents: Agent[] = [
  { id: "agent_001", name: "Support Triage", description: "Classifies and routes incoming support requests.", model: "gpt-4o", status: "active", totalRuns: 48219, successRate: 97.4, averageLatencyMs: 1040, lastActiveAt: "2026-08-09T08:24:31.000Z" },
  { id: "agent_002", name: "Research Agent", description: "Finds, compares, and summarizes market research.", model: "gpt-4o-mini", status: "active", totalRuns: 31604, successRate: 94.8, averageLatencyMs: 1380, lastActiveAt: "2026-08-09T08:24:28.000Z" },
  { id: "agent_003", name: "Sales Copilot", description: "Scores leads and drafts personalized outreach.", model: "claude-3-5-sonnet", status: "idle", totalRuns: 27380, successRate: 91.2, averageLatencyMs: 2210, lastActiveAt: "2026-08-09T08:12:05.000Z" },
  { id: "agent_004", name: "Document Reviewer", description: "Extracts key clauses and dates from contracts.", model: "gpt-4o", status: "active", totalRuns: 18942, successRate: 96.1, averageLatencyMs: 1640, lastActiveAt: "2026-08-09T08:23:58.000Z" },
  { id: "agent_005", name: "Invoice Processor", description: "Validates invoices and flags payment anomalies.", model: "gpt-4o-mini", status: "offline", totalRuns: 11139, successRate: 89.7, averageLatencyMs: 920, lastActiveAt: "2026-08-08T19:44:12.000Z" },
];
