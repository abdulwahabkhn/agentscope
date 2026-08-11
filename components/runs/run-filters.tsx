import { Search } from "lucide-react";

import type { RunStatus } from "@/types/run";

export type RunStatusFilter = RunStatus | "all";

type RunFiltersProps = {
  searchQuery: string;
  statusFilter: RunStatusFilter;
  onSearchChange: (value: string) => void;
  onStatusChange: (status: RunStatusFilter) => void;
};

export default function RunFilters({
  searchQuery,
  statusFilter,
  onSearchChange,
  onStatusChange,
}: RunFiltersProps) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 md:flex-row md:items-center md:justify-between">
      <div className="relative w-full md:max-w-md">
        <Search
          aria-hidden="true"
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          size={18}
        />

        <input
          type="search"
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search by agent, task, model, or run ID"
          aria-label="Search agent runs"
          className="w-full rounded-lg border border-slate-200 py-2 pl-10 pr-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      <div
        className="flex flex-wrap items-center gap-2"
        role="group"
        aria-label="Filter runs by status"
      >
        <FilterButton
          label="All"
          active={statusFilter === "all"}
          onClick={() => onStatusChange("all")}
        />
        <FilterButton
          label="Success"
          active={statusFilter === "success"}
          onClick={() => onStatusChange("success")}
        />
        <FilterButton
          label="Running"
          active={statusFilter === "running"}
          onClick={() => onStatusChange("running")}
        />
        <FilterButton
          label="Failed"
          active={statusFilter === "failed"}
          onClick={() => onStatusChange("failed")}
        />
      </div>
    </div>
  );
}

type FilterButtonProps = {
  label: string;
  active: boolean;
  onClick: () => void;
};

function FilterButton({ label, active, onClick }: FilterButtonProps) {
  const buttonStyles = active
    ? "border-blue-600 bg-blue-600 text-white"
    : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50";

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-lg border px-3 py-2 text-sm font-medium transition ${buttonStyles}`}
    >
      {label}
    </button>
  );
}
