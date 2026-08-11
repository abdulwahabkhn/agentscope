"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import type { Alert, AlertSeverity } from "@/types/alert";
import AlertsList from "./alerts-list";

type SeverityFilter = AlertSeverity | "all";
const severities: SeverityFilter[] = ["all", "critical", "high", "medium", "low"];

export default function AlertsDashboard({ alerts }: { alerts: Alert[] }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [severityFilter, setSeverityFilter] = useState<SeverityFilter>("all");
  const [acknowledgedIds, setAcknowledgedIds] = useState<Set<string>>(() => new Set());
  const filteredAlerts = useMemo(() => { const query = searchQuery.trim().toLowerCase(); return alerts.filter((alert) => (severityFilter === "all" || alert.severity === severityFilter) && (!query || [alert.title, alert.description, alert.sourceAgent].some((value) => value.toLowerCase().includes(query)))); }, [alerts, searchQuery, severityFilter]);
  function acknowledge(id: string) { setAcknowledgedIds((current) => new Set(current).add(id)); }

  return <div className="space-y-4"><div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 md:flex-row md:items-center md:justify-between"><label className="relative w-full md:max-w-md"><span className="sr-only">Search alerts</span><Search aria-hidden="true" className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} /><input type="search" value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} placeholder="Search alerts or source agents" className="w-full rounded-lg border border-slate-200 py-2 pl-10 pr-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" /></label><div className="flex flex-wrap gap-2" role="group" aria-label="Filter alerts by severity">{severities.map((severity) => <button key={severity} type="button" aria-pressed={severityFilter === severity} onClick={() => setSeverityFilter(severity)} className={`rounded-lg border px-3 py-2 text-sm font-medium capitalize ${severityFilter === severity ? "border-blue-600 bg-blue-600 text-white" : "border-slate-200 text-slate-600 hover:bg-slate-50"}`}>{severity}</button>)}</div></div><AlertsList alerts={filteredAlerts} acknowledgedIds={acknowledgedIds} onAcknowledge={acknowledge} /></div>;
}
