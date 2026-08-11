import type { TraceStatus } from "@/types/trace";

const styles: Record<TraceStatus, string> = {
  completed: "bg-emerald-50 text-emerald-700",
  running: "bg-amber-50 text-amber-700",
  failed: "bg-red-50 text-red-700",
};

export default function TraceStatusBadge({ status }: { status: TraceStatus }) {
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium capitalize ${styles[status]}`}>{status}</span>;
}
