import type { AgentRun } from "@/types/run";

import RunStatusBadge from "./run-status-badge";

type RunsTableProps = {
  runs: AgentRun[];
  emptyDescription?: string;
};

export default function RunsTable({
  runs,
  emptyDescription = "Agent runs will appear here.",
}: RunsTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">
            Agent runs and performance details
          </caption>
          <thead className="border-b border-slate-200 bg-slate-50">
            <tr>
              <th scope="col" className="px-4 py-3 font-medium text-slate-600">
                Run ID
              </th>

              <th scope="col" className="px-4 py-3 font-medium text-slate-600">
                Agent
              </th>

              <th scope="col" className="px-4 py-3 font-medium text-slate-600">
                Task
              </th>

              <th scope="col" className="px-4 py-3 font-medium text-slate-600">
                Status
              </th>

              <th scope="col" className="px-4 py-3 font-medium text-slate-600">
                Model
              </th>

              <th scope="col" className="px-4 py-3 font-medium text-slate-600">
                Latency
              </th>

              <th scope="col" className="px-4 py-3 font-medium text-slate-600">
                Tokens
              </th>

              <th scope="col" className="px-4 py-3 font-medium text-slate-600">
                Cost
              </th>

              <th scope="col" className="px-4 py-3 font-medium text-slate-600">
                Started
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {runs.map((run) => (
              <tr
                key={run.id}
                className="transition-colors hover:bg-slate-50"
              >
                <td className="whitespace-nowrap px-4 py-4 font-mono text-xs text-blue-600">
                  {run.id}
                </td>

                <td className="whitespace-nowrap px-4 py-4 font-medium text-slate-900">
                  {run.agent}
                </td>

                <td className="min-w-64 px-4 py-4 text-slate-600">
                  {run.task}
                </td>

                <td className="whitespace-nowrap px-4 py-4">
                  <RunStatusBadge status={run.status} />
                </td>

                <td className="whitespace-nowrap px-4 py-4 text-slate-600">
                  {run.model}
                </td>

                <td className="whitespace-nowrap px-4 py-4 text-slate-600">
                  {formatLatency(run.latencyMs)}
                </td>

                <td className="whitespace-nowrap px-4 py-4 text-slate-600">
                  {run.tokens.toLocaleString()}
                </td>

                <td className="whitespace-nowrap px-4 py-4 text-slate-600">
                  ${run.costUsd.toFixed(4)}
                </td>

                <td className="whitespace-nowrap px-4 py-4 text-slate-500">
                  {formatStartedAt(run.startedAt)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {runs.length === 0 && (
        <div className="px-6 py-12 text-center">
          <p className="font-medium text-slate-900">
            No runs found
          </p>

          <p className="mt-1 text-sm text-slate-500">
            {emptyDescription}
          </p>
        </div>
      )}
    </div>
  );
}

function formatLatency(latencyMs: number | null) {
  if (latencyMs === null) {
    return "In progress";
  }

  if (latencyMs < 1000) {
    return `${latencyMs}ms`;
  }

  return `${(latencyMs / 1000).toFixed(2)}s`;
}

function formatStartedAt(startedAt: string) {
  return new Date(startedAt).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "UTC",
  });
}
