"use client";

import { useMemo, useState } from "react";
import type { Agent } from "@/types/agent";
import type { AgentStatusFilter } from "./agent-filters";

import AgentCards from "./agent-cards";
import AgentFilters from "./agent-filters";

export default function AgentsDashboard({ agents }: { agents: Agent[] }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<AgentStatusFilter>("all");
  const filteredAgents = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return agents.filter((agent) => (statusFilter === "all" || agent.status === statusFilter) && (!query || [agent.name, agent.description, agent.model].some((value) => value.toLowerCase().includes(query))));
  }, [agents, searchQuery, statusFilter]);

  return <div className="space-y-4"><AgentFilters searchQuery={searchQuery} statusFilter={statusFilter} onSearchChange={setSearchQuery} onStatusChange={setStatusFilter} /><AgentCards agents={filteredAgents} /></div>;
}
