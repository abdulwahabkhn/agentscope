"use client";

import { Plus, Search } from "lucide-react";
import { useMemo, useState } from "react";
import type { Evaluation, EvaluationStatus } from "@/types/evaluation";

import EvaluationsTable from "./evaluations-table";
import NewEvaluationDialog from "./new-evaluation-dialog";

type StatusFilter = EvaluationStatus | "all";
const statuses: StatusFilter[] = ["all", "completed", "running", "draft", "failed"];

export default function EvaluationsDashboard({ evaluations }: { evaluations: Evaluation[] }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [dialogOpen, setDialogOpen] = useState(false);
  const filteredEvaluations = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return evaluations.filter((evaluation) => (statusFilter === "all" || evaluation.status === statusFilter) && (!query || [evaluation.id, evaluation.name, evaluation.targetAgent, evaluation.dataset, evaluation.type].some((value) => value.toLowerCase().includes(query))));
  }, [evaluations, searchQuery, statusFilter]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 lg:flex-row lg:items-center lg:justify-between">
        <label className="relative w-full lg:max-w-sm"><span className="sr-only">Search evaluations</span><Search aria-hidden="true" className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} /><input type="search" value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} placeholder="Search evaluations" className="w-full rounded-lg border border-slate-200 py-2 pl-10 pr-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" /></label>
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter evaluations by status">{statuses.map((status) => <button key={status} type="button" aria-pressed={statusFilter === status} onClick={() => setStatusFilter(status)} className={`rounded-lg border px-3 py-2 text-sm font-medium capitalize ${statusFilter === status ? "border-blue-600 bg-blue-600 text-white" : "border-slate-200 text-slate-600 hover:bg-slate-50"}`}>{status}</button>)}</div>
        <button type="button" onClick={() => setDialogOpen(true)} className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"><Plus aria-hidden="true" size={17} />New Evaluation</button>
      </div>
      <EvaluationsTable evaluations={filteredEvaluations} />
      <NewEvaluationDialog open={dialogOpen} onClose={() => setDialogOpen(false)} />
    </div>
  );
}
