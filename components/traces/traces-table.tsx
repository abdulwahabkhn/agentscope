import { ChevronDown, ChevronRight } from "lucide-react";
import type { Trace } from "@/types/trace";
import TraceStatusBadge from "./trace-status-badge";

type TracesTableProps = { traces: Trace[]; selectedTraceId: string | null; onSelect: (trace: Trace) => void };

export default function TracesTable({ traces, selectedTraceId, onSelect }: TracesTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">Agent execution traces</caption>
          <thead className="border-b border-slate-200 bg-slate-50"><tr><th scope="col" className="w-12 px-4 py-3"><span className="sr-only">Open details</span></th>{["Trace ID", "Agent", "Run ID", "Steps", "Duration", "Tokens", "Status", "Started"].map((label) => <th key={label} scope="col" className="whitespace-nowrap px-4 py-3 font-medium text-slate-600">{label}</th>)}</tr></thead>
          <tbody className="divide-y divide-slate-100">
            {traces.map((trace) => {
              const selected = trace.id === selectedTraceId;
              return <tr key={trace.id} className={selected ? "bg-blue-50/60" : "hover:bg-slate-50"}>
                <td className="px-4 py-4"><button type="button" onClick={() => onSelect(trace)} aria-expanded={selected} aria-label={`${selected ? "Close" : "Open"} details for ${trace.id}`} className="rounded p-1 text-slate-500 hover:bg-slate-100">{selected ? <ChevronDown aria-hidden="true" size={16} /> : <ChevronRight aria-hidden="true" size={16} />}</button></td>
                <td className="whitespace-nowrap px-4 py-4 font-mono text-xs text-blue-600">{trace.id}</td><td className="whitespace-nowrap px-4 py-4 font-medium text-slate-900">{trace.agent}</td><td className="whitespace-nowrap px-4 py-4 font-mono text-xs text-slate-600">{trace.runId}</td><td className="whitespace-nowrap px-4 py-4 text-slate-600">{trace.steps.length}</td><td className="whitespace-nowrap px-4 py-4 text-slate-600">{formatDuration(trace.durationMs)}</td><td className="whitespace-nowrap px-4 py-4 text-slate-600">{trace.tokenUsage.toLocaleString()}</td><td className="whitespace-nowrap px-4 py-4"><TraceStatusBadge status={trace.status} /></td><td className="whitespace-nowrap px-4 py-4 text-slate-500">{formatDate(trace.startedAt)}</td>
              </tr>;
            })}
          </tbody>
        </table>
      </div>
      {traces.length === 0 && <div className="px-6 py-12 text-center"><p className="font-medium text-slate-900">No traces found</p><p className="mt-1 text-sm text-slate-500">Try changing your search or status filter.</p></div>}
    </div>
  );
}

function formatDuration(value: number) { return value < 1000 ? `${value}ms` : `${(value / 1000).toFixed(2)}s`; }
function formatDate(value: string) { return new Date(value).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit", timeZone: "UTC" }); }
