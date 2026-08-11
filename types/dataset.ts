export type DatasetFormat = "JSONL" | "CSV" | "JSON";

export type Dataset = {
  id: string;
  name: string;
  description: string;
  exampleCount: number;
  format: DatasetFormat;
  updatedAt: string;
  evaluationCount: number;
};
