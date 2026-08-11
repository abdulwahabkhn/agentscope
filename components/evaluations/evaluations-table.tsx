import type { Evaluation } from "@/types/evaluation";
import EvaluationStatusBadge from "./evaluation-status-badge";

export default function EvaluationsTable({ evaluations }: { evaluations: Evaluation[] }) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">Evaluations and scores</caption>
          <thead className="border-b border-slate-200 bg-slate-50"><tr>{["Evaluation", "Target agent", "Dataset", "Type", "Score", "Status", "Created"].map((label) => <th key={label} scope="col" className="whitespace-nowrap px-4 py-3 font-medium text-slate-600">{label}</th>)}</tr></thead>
          <tbody className="divide-y divide-slate-100">
            {evaluations.map((evaluation) => (
              <tr key={evaluation.id} className="hover:bg-slate-50">
                <td className="min-w-56 px-4 py-4"><p className="font-medium text-slate-900">{evaluation.name}</p><p className="mt-1 font-mono text-xs text-blue-600">{evaluation.id}</p></td>
                <td className="whitespace-nowrap px-4 py-4 text-slate-700">{evaluation.targetAgent}</td>
                <td className="whitespace-nowrap px-4 py-4 text-slate-600">{evaluation.dataset}</td>
                <td className="whitespace-nowrap px-4 py-4 capitalize text-slate-600">{evaluation.type}</td>
                <td className="whitespace-nowrap px-4 py-4 font-semibold text-slate-900">{evaluation.score === null ? "Not scored" : `${evaluation.score}%`}</td>
                <td className="whitespace-nowrap px-4 py-4"><EvaluationStatusBadge status={evaluation.status} /></td>
                <td className="whitespace-nowrap px-4 py-4 text-slate-500">{formatDate(evaluation.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {evaluations.length === 0 && <div className="px-6 py-12 text-center"><p className="font-medium text-slate-900">No evaluations found</p><p className="mt-1 text-sm text-slate-500">Try changing your search or status filter.</p></div>}
    </div>
  );
}

function formatDate(value: string) { return new Date(value).toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }); }
