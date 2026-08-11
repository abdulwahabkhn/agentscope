import DatasetsDashboard from "@/components/datasets/datasets-dashboard";
import { datasets } from "@/data/datasets";

export default function DatasetsPage() {
  return <div className="min-h-full bg-slate-50 p-4 sm:p-6"><header className="mb-6"><h1 className="text-2xl font-semibold tracking-tight text-slate-950">Datasets</h1><p className="mt-1 text-sm text-slate-600">Manage the examples used to test and evaluate your agents.</p></header><DatasetsDashboard datasets={datasets} /></div>;
}
