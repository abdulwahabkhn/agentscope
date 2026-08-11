"use client";

import { useMemo, useState } from "react";
import { RefreshCw } from "lucide-react";

import { useRuns } from "@/hooks/queries/use-runs";
import type { RunStatusFilter } from "./run-filters";

import RunFilters from "./run-filters";
import RunsTable from "./runs-table";

export default function RunsDashboard() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<RunStatusFilter>("all");
  const {
    data: runs = [],
    error,
    isFetching,
    isPending,
    refetch,
  } = useRuns();

  const filteredRuns = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return runs.filter((run) => {
      const matchesStatus = statusFilter === "all" || run.status === statusFilter;
      const matchesSearch =
        !normalizedQuery ||
        [run.id, run.agent, run.task, run.model].some((value) =>
          value.toLowerCase().includes(normalizedQuery),
        );

      return matchesStatus && matchesSearch;
    });
  }, [runs, searchQuery, statusFilter]);

  const filtersAreActive = searchQuery.trim() !== "" || statusFilter !== "all";

  return (
    <>
      <header className="mb-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-950">
              Runs
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Inspect agent activity, performance, usage, and cost.
            </p>
          </div>
          <div className="flex items-center gap-3">
            {isFetching && !isPending && (
              <span
                className="text-xs font-medium text-blue-600"
                role="status"
              >
                Refreshing runs
              </span>
            )}
            <p className="text-sm font-medium text-slate-600" aria-live="polite">
              <span className="text-slate-950">
                {isPending ? "--" : runs.length}
              </span>{" "}
              total runs
            </p>
            <button
              type="button"
              onClick={() => void refetch()}
              disabled={isFetching}
              aria-label="Refresh runs"
              className="inline-flex size-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 hover:text-slate-950 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <RefreshCw
                aria-hidden="true"
                className={isFetching ? "animate-spin" : undefined}
                size={16}
              />
            </button>
          </div>
        </div>
      </header>

      {isPending ? (
        <RunsLoadingState />
      ) : error ? (
        <RunsErrorState
          message={error.message}
          onRetry={() => void refetch()}
        />
      ) : (
        <div className="space-y-4">
          <RunFilters
            searchQuery={searchQuery}
            statusFilter={statusFilter}
            onSearchChange={setSearchQuery}
            onStatusChange={setStatusFilter}
          />
          <RunsTable
            runs={filteredRuns}
            emptyDescription={
              filtersAreActive
                ? "Try changing your search or status filter."
                : "Agent runs will appear here."
            }
          />
        </div>
      )}
    </>
  );
}

function RunsLoadingState() {
  return (
    <div
      className="flex min-h-72 flex-col justify-center rounded-xl border border-slate-200 bg-white px-6 py-12 text-center"
      role="status"
    >
      <span className="mx-auto block size-6 animate-spin rounded-full border-2 border-slate-200 border-t-blue-600" />
      <p className="mt-3 font-medium text-slate-900">Loading runs</p>
      <p className="mt-1 text-sm text-slate-500">
        Fetching the latest agent activity.
      </p>
    </div>
  );
}

function RunsErrorState({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) {
  return (
    <div
      className="flex min-h-72 flex-col items-center justify-center rounded-xl border border-red-200 bg-white px-6 py-12 text-center"
      role="alert"
    >
      <p className="font-medium text-slate-900">Unable to load runs</p>
      <p className="mt-1 text-sm text-slate-500">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
      >
        Try again
      </button>
    </div>
  );
}
