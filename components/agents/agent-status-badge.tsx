import type { AgentStatus } from "@/types/agent";

const styles: Record<AgentStatus, string> = {
  active: "bg-emerald-50 text-emerald-700",
  idle: "bg-amber-50 text-amber-700",
  offline: "bg-slate-100 text-slate-600",
};

export default function AgentStatusBadge({ status }: { status: AgentStatus }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${styles[status]}`}>
      <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
      <span className="capitalize">{status}</span>
    </span>
  );
}
