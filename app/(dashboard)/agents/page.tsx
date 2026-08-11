import AgentsDashboard from "@/components/agents/agents-dashboard";
import { agents } from "@/data/agents";

export default function AgentsPage() {
  return <div className="min-h-full bg-slate-50 p-4 sm:p-6"><header className="mb-6"><h1 className="text-2xl font-semibold tracking-tight text-slate-950">Agents</h1><p className="mt-1 text-sm text-slate-600">Monitor deployed agents and their operational performance.</p></header><AgentsDashboard agents={agents} /></div>;
}
