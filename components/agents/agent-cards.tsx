import { Activity, Clock3, Gauge } from "lucide-react";
import type { Agent } from "@/types/agent";

import AgentStatusBadge from "./agent-status-badge";

export default function AgentCards({ agents }: { agents: Agent[] }) {
  if (agents.length === 0) {
    return <div className="rounded-xl border border-slate-200 bg-white px-6 py-12 text-center"><p className="font-medium text-slate-900">No agents found</p><p className="mt-1 text-sm text-slate-500">Try changing your search or status filter.</p></div>;
  }

  return (
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3" aria-label="Agents">
      {agents.map((agent) => (
        <article key={agent.id} className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-start justify-between gap-3">
            <div><h2 className="font-semibold text-slate-950">{agent.name}</h2><p className="mt-1 text-sm leading-5 text-slate-600">{agent.description}</p></div>
            <AgentStatusBadge status={agent.status} />
          </div>
          <p className="mt-4 inline-flex rounded-md bg-blue-50 px-2 py-1 font-mono text-xs text-blue-700">{agent.model}</p>
          <dl className="mt-5 grid grid-cols-1 gap-3 border-t border-slate-100 pt-4 sm:grid-cols-3">
            <Metric icon={Activity} label="Total runs" value={agent.totalRuns.toLocaleString()} />
            <Metric icon={Gauge} label="Success" value={`${agent.successRate}%`} />
            <Metric icon={Clock3} label="Avg latency" value={formatLatency(agent.averageLatencyMs)} />
          </dl>
          <p className="mt-4 text-xs text-slate-500">Last active {formatDate(agent.lastActiveAt)}</p>
        </article>
      ))}
    </section>
  );
}

type MetricProps = { icon: typeof Activity; label: string; value: string };

function Metric({ icon: Icon, label, value }: MetricProps) {
  return <div><dt className="flex items-center gap-1 text-xs text-slate-500"><Icon aria-hidden="true" size={13} />{label}</dt><dd className="mt-1 text-sm font-semibold text-slate-900">{value}</dd></div>;
}

function formatLatency(value: number) { return value < 1000 ? `${value}ms` : `${(value / 1000).toFixed(2)}s`; }
function formatDate(value: string) { return new Date(value).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit", timeZone: "UTC" }); }
