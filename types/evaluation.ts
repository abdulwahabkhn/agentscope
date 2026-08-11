export type EvaluationStatus = "completed" | "running" | "draft" | "failed";

export type Evaluation = {
  id: string;
  name: string;
  targetAgent: string;
  dataset: string;
  type: "quality" | "safety" | "performance";
  score: number | null;
  status: EvaluationStatus;
  createdAt: string;
};
