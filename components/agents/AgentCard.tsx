"use client";

import { Agent } from "@/types/agent";
import AgentStatusBadge from "./AgentStatusBadge";
import { cn } from "@/lib/utils";
import {
  Crown,
  Layers,
  Server,
  Monitor,
  Bug,
  Cloud,
  Palette,
  Shield,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Crown,
  Layers,
  Server,
  Monitor,
  Bug,
  Cloud,
  Palette,
  Shield,
};

interface AgentCardProps {
  agent: Agent;
  selected: boolean;
  onSelect: (agent: Agent) => void;
}

export default function AgentCard({ agent, selected, onSelect }: AgentCardProps) {
  const Icon = iconMap[agent.icon] || Crown;
  const isWorking = agent.status === "active" || agent.status === "thinking";

  return (
    <button
      onClick={() => onSelect(agent)}
      className={cn(
        "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left",
        "hover:bg-surface-hover",
        selected && "bg-surface-hover",
        isWorking && `glow-${agent.color}`
      )}
    >
      {/* Agent icon */}
      <div
        className={cn(
          "w-9 h-9 rounded-lg flex items-center justify-center shrink-0",
          `bg-accent-${agent.color}/15`
        )}
      >
        <Icon className={cn("w-5 h-5", `text-accent-${agent.color}`)} />
      </div>

      {/* Agent info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium truncate">{agent.name}</span>
          <AgentStatusBadge status={agent.status} showLabel={false} />
        </div>
        <p className="text-xs text-muted truncate capitalize">
          {agent.role.replace("-", " ")}
        </p>
      </div>
    </button>
  );
}
