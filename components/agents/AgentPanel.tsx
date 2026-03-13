"use client";

import { Agent } from "@/types/agent";
import AgentCard from "./AgentCard";
import AgentStatusBadge from "./AgentStatusBadge";
import { Users } from "lucide-react";

interface AgentPanelProps {
  agents: Agent[];
  selectedAgent: Agent | null;
  onSelectAgent: (agent: Agent) => void;
}

export default function AgentPanel({ agents, selectedAgent, onSelectAgent }: AgentPanelProps) {
  const activeCount = agents.filter((a) => a.status === "active" || a.status === "thinking").length;

  return (
    <aside className="w-[260px] border-r border-border bg-surface/30 flex flex-col shrink-0 h-full">
      {/* Panel header */}
      <div className="px-4 py-3 border-b border-border">
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-muted" />
            <span className="text-sm font-semibold">Agents</span>
          </div>
          <span className="text-xs text-muted">
            <span className="text-accent-green font-medium">{activeCount}</span>/{agents.length}
          </span>
        </div>
      </div>

      {/* Agent list */}
      <div className="flex-1 overflow-y-auto p-2 space-y-0.5">
        {agents.map((agent) => (
          <AgentCard
            key={agent.id}
            agent={agent}
            selected={selectedAgent?.id === agent.id}
            onSelect={onSelectAgent}
          />
        ))}
      </div>

      {/* Selected agent detail */}
      {selectedAgent && (
        <div className="border-t border-border p-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold">{selectedAgent.name}</span>
            <AgentStatusBadge status={selectedAgent.status} />
          </div>
          <p className="text-xs text-muted leading-relaxed">
            {selectedAgent.description}
          </p>
        </div>
      )}
    </aside>
  );
}
