import AlertsDashboard from "@/components/alerts/alerts-dashboard";
import { alerts } from "@/data/alerts";

export default function AlertsPage() {
  return <div className="min-h-full bg-slate-50 p-4 sm:p-6"><header className="mb-6"><h1 className="text-2xl font-semibold tracking-tight text-slate-950">Alerts</h1><p className="mt-1 text-sm text-slate-600">Review operational issues and acknowledge alerts that are being handled.</p></header><AlertsDashboard alerts={alerts} /></div>;
}
