import type { Dataset } from "@/types/dataset";

export const datasets: Dataset[] = [
  { id: "dataset_001", name: "Support intents v3", description: "Labeled customer requests spanning billing, refunds, and delivery.", exampleCount: 12400, format: "JSONL", updatedAt: "2026-08-08T14:30:00.000Z", evaluationCount: 6 },
  { id: "dataset_002", name: "Market reports", description: "Research prompts paired with cited, analyst-reviewed summaries.", exampleCount: 2840, format: "JSON", updatedAt: "2026-08-07T09:15:00.000Z", evaluationCount: 3 },
  { id: "dataset_003", name: "Redacted contracts", description: "Anonymized agreements for extraction and safety testing.", exampleCount: 1780, format: "JSONL", updatedAt: "2026-08-05T16:45:00.000Z", evaluationCount: 4 },
  { id: "dataset_004", name: "Qualified leads Q2", description: "Historical lead profiles with reviewed qualification outcomes.", exampleCount: 6230, format: "CSV", updatedAt: "2026-08-02T11:20:00.000Z", evaluationCount: 2 },
  { id: "dataset_005", name: "Invoice samples", description: "Synthetic invoices covering common vendors and field layouts.", exampleCount: 950, format: "JSON", updatedAt: "2026-07-29T08:10:00.000Z", evaluationCount: 1 },
];
