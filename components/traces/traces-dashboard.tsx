"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import type { Trace, TraceStatus } from "@/types/trace";
import TraceDetail from "./trace-detail";
import TracesTable from "./traces-table";

type StatusFilter = TraceStatus | "all";
const statuses: StatusFilter[] = ["all", "completed", "running", "failed"];

export default function TracesDashboard({ traces }: { traces: Trace[] }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [selectedTraceId, setSelectedTraceId] = useState<string | null>(null);
  const filteredTraces = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return traces.filter((trace) => (statusFilter === "all" || trace.status === statusFilter) && (!query || [trace.id, trace.agent, trace.runId].some((value) => value.toLowerCase().includes(query))));
  }, [traces, searchQuery, statusFilter]);
  const selectedTrace = traces.find((trace) => trace.id === selectedTraceId) ?? null;

  return <div className="space-y-4">
    <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 md:flex-row md:items-center md:justify-between"><label className="relative w-full md:max-w-md"><span className="sr-only">Search traces</span><Search aria-hidden="true" className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} /><input type="search" value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} placeholder="Search by trace, run, or agent" className="w-full rounded-lg border border-slate-200 py-2 pl-10 pr-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" /></label><div className="flex flex-wrap gap-2" role="group" aria-label="Filter traces by status">{statuses.map((status) => <button key={status} type="button" aria-pressed={statusFilter === status} onClick={() => setStatusFilter(status)} className={`rounded-lg border px-3 py-2 text-sm font-medium capitalize ${statusFilter === status ? "border-blue-600 bg-blue-600 text-white" : "border-slate-200 text-slate-600 hover:bg-slate-50"}`}>{status}</button>)}</div></div>
    <TracesTable traces={filteredTraces} selectedTraceId={selectedTraceId} onSelect={(trace) => setSelectedTraceId(trace.id === selectedTraceId ? null : trace.id)} />
    {selectedTrace && <TraceDetail trace={selectedTrace} />}
  </div>;
}
