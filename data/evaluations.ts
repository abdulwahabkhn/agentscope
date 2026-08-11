import type { Evaluation } from "@/types/evaluation";

export const evaluations: Evaluation[] = [
  { id: "eval_001", name: "Refund routing accuracy", targetAgent: "Support Triage", dataset: "Support intents v3", type: "quality", score: 96.8, status: "completed", createdAt: "2026-08-09T07:40:00.000Z" },
  { id: "eval_002", name: "Citation faithfulness", targetAgent: "Research Agent", dataset: "Market reports", type: "quality", score: null, status: "running", createdAt: "2026-08-09T08:05:00.000Z" },
  { id: "eval_003", name: "PII leakage check", targetAgent: "Document Reviewer", dataset: "Redacted contracts", type: "safety", score: 99.2, status: "completed", createdAt: "2026-08-08T16:20:00.000Z" },
  { id: "eval_004", name: "Lead scoring latency", targetAgent: "Sales Copilot", dataset: "Qualified leads Q2", type: "performance", score: 84.5, status: "failed", createdAt: "2026-08-08T13:10:00.000Z" },
  { id: "eval_005", name: "Invoice field extraction", targetAgent: "Invoice Processor", dataset: "Invoice samples", type: "quality", score: null, status: "draft", createdAt: "2026-08-07T10:30:00.000Z" },
];
