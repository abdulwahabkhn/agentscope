import type { EvaluationStatus } from "@/types/evaluation";

const styles: Record<EvaluationStatus, string> = {
  completed: "bg-emerald-50 text-emerald-700",
  running: "bg-blue-50 text-blue-700",
  draft: "bg-slate-100 text-slate-600",
  failed: "bg-red-50 text-red-700",
};

export default function EvaluationStatusBadge({ status }: { status: EvaluationStatus }) {
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium capitalize ${styles[status]}`}>{status}</span>;
}
