import { Database, FileText } from "lucide-react";
import type { Dataset } from "@/types/dataset";

export default function DatasetCards({ datasets }: { datasets: Dataset[] }) {
  if (datasets.length === 0) return <div className="rounded-xl border border-slate-200 bg-white px-6 py-12 text-center"><p className="font-medium text-slate-900">No datasets found</p><p className="mt-1 text-sm text-slate-500">Try a different dataset name or description.</p></div>;

  return <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3" aria-label="Datasets">{datasets.map((dataset) => <article key={dataset.id} className="rounded-xl border border-slate-200 bg-white p-5"><div className="flex items-start justify-between gap-3"><span className="flex size-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600"><Database aria-hidden="true" size={20} /></span><span className="rounded-md bg-slate-100 px-2 py-1 font-mono text-xs text-slate-600">{dataset.format}</span></div><h2 className="mt-4 font-semibold text-slate-950">{dataset.name}</h2><p className="mt-1 min-h-10 text-sm leading-5 text-slate-600">{dataset.description}</p><dl className="mt-5 grid grid-cols-2 gap-4 border-t border-slate-100 pt-4"><div><dt className="text-xs text-slate-500">Examples</dt><dd className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-slate-900"><FileText aria-hidden="true" size={14} />{dataset.exampleCount.toLocaleString()}</dd></div><div><dt className="text-xs text-slate-500">Used by evaluations</dt><dd className="mt-1 text-sm font-semibold text-slate-900">{dataset.evaluationCount}</dd></div></dl><p className="mt-4 text-xs text-slate-500">Updated {formatDate(dataset.updatedAt)}</p></article>)}</section>;
}

function formatDate(value: string) { return new Date(value).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }); }
