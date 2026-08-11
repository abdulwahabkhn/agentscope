import EvaluationsDashboard from "@/components/evaluations/evaluations-dashboard";
import { evaluations } from "@/data/evaluations";

export default function EvaluationsPage() {
  return <div className="min-h-full bg-slate-50 p-4 sm:p-6"><header className="mb-6"><h1 className="text-2xl font-semibold tracking-tight text-slate-950">Evaluations</h1><p className="mt-1 text-sm text-slate-600">Measure agent quality, safety, and performance against curated datasets.</p></header><EvaluationsDashboard evaluations={evaluations} /></div>;
}
