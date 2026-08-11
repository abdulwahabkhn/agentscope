import { Search } from "lucide-react";
import type { AgentStatus } from "@/types/agent";

export type AgentStatusFilter = AgentStatus | "all";

type AgentFiltersProps = {
  searchQuery: string;
  statusFilter: AgentStatusFilter;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: AgentStatusFilter) => void;
};

const statuses: AgentStatusFilter[] = ["all", "active", "idle", "offline"];

export default function AgentFilters({ searchQuery, statusFilter, onSearchChange, onStatusChange }: AgentFiltersProps) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 md:flex-row md:items-center md:justify-between">
      <label className="relative w-full md:max-w-md">
        <span className="sr-only">Search agents</span>
        <Search aria-hidden="true" className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <input type="search" value={searchQuery} onChange={(event) => onSearchChange(event.target.value)} placeholder="Search agents by name, description, or model" className="w-full rounded-lg border border-slate-200 py-2 pl-10 pr-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
      </label>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter agents by status">
        {statuses.map((status) => (
          <button key={status} type="button" aria-pressed={statusFilter === status} onClick={() => onStatusChange(status)} className={`rounded-lg border px-3 py-2 text-sm font-medium capitalize transition ${statusFilter === status ? "border-blue-600 bg-blue-600 text-white" : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"}`}>
            {status}
          </button>
        ))}
      </div>
    </div>
  );
}
