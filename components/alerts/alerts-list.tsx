import { BellRing, Check } from "lucide-react";
import type { Alert } from "@/types/alert";
import SeverityBadge from "./severity-badge";

type AlertsListProps = { alerts: Alert[]; acknowledgedIds: Set<string>; onAcknowledge: (id: string) => void };

export default function AlertsList({ alerts, acknowledgedIds, onAcknowledge }: AlertsListProps) {
  if (alerts.length === 0) return <div className="rounded-xl border border-slate-200 bg-white px-6 py-12 text-center"><p className="font-medium text-slate-900">No alerts found</p><p className="mt-1 text-sm text-slate-500">Try changing your search or severity filter.</p></div>;

  return <section className="space-y-3" aria-label="Alerts">{alerts.map((alert) => {
    const acknowledged = alert.status === "acknowledged" || acknowledgedIds.has(alert.id);
    return <article key={alert.id} className="rounded-xl border border-slate-200 bg-white p-5"><div className="flex flex-col gap-4 sm:flex-row sm:items-start"><span className={`flex size-10 shrink-0 items-center justify-center rounded-lg ${acknowledged ? "bg-slate-100 text-slate-500" : "bg-red-50 text-red-600"}`}><BellRing aria-hidden="true" size={19} /></span><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><h2 className="font-semibold text-slate-950">{alert.title}</h2><SeverityBadge severity={alert.severity} />{acknowledged && <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700"><Check aria-hidden="true" size={12} />Acknowledged</span>}</div><p className="mt-1 text-sm text-slate-600">{alert.description}</p><div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500"><span>Source: <span className="font-medium text-slate-700">{alert.sourceAgent}</span></span><time dateTime={alert.triggeredAt}>{formatDate(alert.triggeredAt)}</time></div></div><button type="button" disabled={acknowledged} onClick={() => onAcknowledge(alert.id)} aria-label={`Acknowledge alert: ${alert.title}`} className="shrink-0 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400">{acknowledged ? "Acknowledged" : "Acknowledge"}</button></div></article>;
  })}</section>;
}

function formatDate(value: string) { return new Date(value).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit", timeZone: "UTC" }); }
