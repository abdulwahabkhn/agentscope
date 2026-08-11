"use client";

import { X } from "lucide-react";
import { useEffect } from "react";
import type { FormEvent } from "react";

export default function CreateDatasetDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose, open]);

  if (!open) return null;
  function handleSubmit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); onClose(); }
  return <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4" role="presentation" onMouseDown={(event) => { if (event.currentTarget === event.target) onClose(); }}><section role="dialog" aria-modal="true" aria-labelledby="create-dataset-title" aria-describedby="create-dataset-description" className="max-h-[calc(100dvh-2rem)] w-full max-w-lg overflow-y-auto rounded-xl bg-white p-6 shadow-xl"><div className="flex items-start justify-between gap-4"><div><h2 id="create-dataset-title" className="text-lg font-semibold text-slate-950">Create Dataset</h2><p id="create-dataset-description" className="mt-1 text-sm text-slate-600">Set up a local dataset draft.</p></div><button type="button" onClick={onClose} aria-label="Close create dataset dialog" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"><X aria-hidden="true" size={18} /></button></div><form className="mt-5 space-y-4" onSubmit={handleSubmit}><label className="block text-sm font-medium text-slate-700">Dataset name<input autoFocus required name="dataset-name" placeholder="e.g. Customer intent samples" className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" /></label><label className="block text-sm font-medium text-slate-700">Description<textarea required name="description" rows={3} placeholder="Describe the examples in this dataset" className="mt-1.5 w-full resize-none rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" /></label><label className="block text-sm font-medium text-slate-700">Format<select name="format" className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"><option>JSONL</option><option>CSV</option><option>JSON</option></select></label><div className="flex justify-end gap-3 pt-2"><button type="button" onClick={onClose} className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">Cancel</button><button type="submit" className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">Create draft</button></div></form></section></div>;
}
