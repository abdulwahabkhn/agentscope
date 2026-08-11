import { ArrowDown, Braces, Cpu, Wrench } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Trace, TraceStep } from "@/types/trace";

const stepIcons: Record<TraceStep["type"], LucideIcon> = { input: ArrowDown, model: Cpu, tool: Wrench, output: Braces };

export default function TraceDetail({ trace }: { trace: Trace }) {
  return (
    <section aria-labelledby="trace-detail-title" className="rounded-xl border border-blue-200 bg-white p-5">
      <div><h2 id="trace-detail-title" className="font-semibold text-slate-950">Trace steps - {trace.id}</h2><p className="mt-1 text-sm text-slate-600">Execution sequence for {trace.agent} on {trace.runId}.</p></div>
      <ol className="mt-5 space-y-3">
        {trace.steps.map((step, index) => {
          const Icon = stepIcons[step.type];
          return <li key={step.id} className="flex gap-3 rounded-lg border border-slate-100 bg-slate-50 p-4"><span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600"><Icon aria-hidden="true" size={16} /></span><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center justify-between gap-2"><h3 className="text-sm font-medium text-slate-900">{index + 1}. {step.name}</h3><span className="text-xs text-slate-500">{step.durationMs}ms</span></div><p className="mt-1 text-sm text-slate-600">{step.summary}</p><p className="mt-2 text-xs font-medium uppercase tracking-wide text-slate-400">{step.type}</p></div></li>;
        })}
      </ol>
    </section>
  );
}
