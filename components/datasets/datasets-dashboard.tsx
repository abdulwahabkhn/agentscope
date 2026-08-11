"use client";

import { Plus, Search } from "lucide-react";
import { useMemo, useState } from "react";
import type { Dataset } from "@/types/dataset";
import CreateDatasetDialog from "./create-dataset-dialog";
import DatasetCards from "./dataset-cards";

export default function DatasetsDashboard({ datasets }: { datasets: Dataset[] }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const filteredDatasets = useMemo(() => { const query = searchQuery.trim().toLowerCase(); return datasets.filter((dataset) => !query || [dataset.name, dataset.description, dataset.format].some((value) => value.toLowerCase().includes(query))); }, [datasets, searchQuery]);
  return <div className="space-y-4"><div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between"><label className="relative w-full sm:max-w-md"><span className="sr-only">Search datasets</span><Search aria-hidden="true" className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} /><input type="search" value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} placeholder="Search datasets" className="w-full rounded-lg border border-slate-200 py-2 pl-10 pr-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" /></label><button type="button" onClick={() => setDialogOpen(true)} className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"><Plus aria-hidden="true" size={17} />Create Dataset</button></div><DatasetCards datasets={filteredDatasets} /><CreateDatasetDialog open={dialogOpen} onClose={() => setDialogOpen(false)} /></div>;
}
