import type { RunStatus } from "@/types/run";

type RunStatusBadgeProps = {
  status: RunStatus;
};

const statusStyles: Record<RunStatus, string> = {
  success: "bg-emerald-50 text-emerald-700",
  running: "bg-amber-50 text-amber-700",
  failed: "bg-red-50 text-red-700",
};

const statusLabels: Record<RunStatus, string> = {
  success: "Success",
  running: "Running",
  failed: "Failed",
};

export default function RunStatusBadge({
  status,
}: RunStatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[status]}`}
    >
      <span
        className="size-1.5 rounded-full bg-current"
        aria-hidden="true"
      />

      {statusLabels[status]}
    </span>
  );
}
