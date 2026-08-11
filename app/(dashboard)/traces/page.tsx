import TracesDashboard from "@/components/traces/traces-dashboard";
import { traces } from "@/data/traces";

export default function TracesPage() {
  return <div className="min-h-full bg-slate-50 p-4 sm:p-6"><header className="mb-6"><h1 className="text-2xl font-semibold tracking-tight text-slate-950">Traces</h1><p className="mt-1 text-sm text-slate-600">Follow each agent run step by step to diagnose behavior and performance.</p></header><TracesDashboard traces={traces} /></div>;
}
