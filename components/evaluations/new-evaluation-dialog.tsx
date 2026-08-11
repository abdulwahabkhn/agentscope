"use client";

import { X } from "lucide-react";
import { useEffect } from "react";
import type { FormEvent } from "react";

type NewEvaluationDialogProps = { open: boolean; onClose: () => void };

export default function NewEvaluationDialog({ open, onClose }: NewEvaluationDialogProps) {
  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose, open]);

  if (!open) return null;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4" role="presentation" onMouseDown={(event) => { if (event.currentTarget === event.target) onClose(); }}>
      <section role="dialog" aria-modal="true" aria-labelledby="new-evaluation-title" aria-describedby="new-evaluation-description" className="max-h-[calc(100dvh-2rem)] w-full max-w-lg overflow-y-auto rounded-xl bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4"><div><h2 id="new-evaluation-title" className="text-lg font-semibold text-slate-950">New Evaluation</h2><p id="new-evaluation-description" className="mt-1 text-sm text-slate-600">Configure a local evaluation draft.</p></div><button type="button" onClick={onClose} aria-label="Close new evaluation dialog" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"><X aria-hidden="true" size={18} /></button></div>
        <form className="mt-5 space-y-4" onSubmit={handleSubmit}>
          <Field autoFocus label="Evaluation name" name="evaluation-name" placeholder="e.g. Support routing accuracy" />
          <Field label="Target agent" name="target-agent" placeholder="Select an agent" />
          <Field label="Dataset" name="dataset" placeholder="Select a dataset" />
          <label className="block text-sm font-medium text-slate-700">Evaluation type<select name="evaluation-type" className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"><option>Quality</option><option>Safety</option><option>Performance</option></select></label>
          <div className="flex justify-end gap-3 pt-2"><button type="button" onClick={onClose} className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">Cancel</button><button type="submit" className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">Create draft</button></div>
        </form>
      </section>
    </div>
  );
}

function Field({ autoFocus = false, label, name, placeholder }: { autoFocus?: boolean; label: string; name: string; placeholder: string }) {
  return <label className="block text-sm font-medium text-slate-700">{label}<input autoFocus={autoFocus} required name={name} placeholder={placeholder} className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" /></label>;
}
