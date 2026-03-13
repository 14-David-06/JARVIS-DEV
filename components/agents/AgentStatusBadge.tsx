"use client";

import { cn } from "@/lib/utils";
import { AgentStatus } from "@/types/agent";

const statusConfig: Record<AgentStatus, { color: string; label: string; pulse: boolean }> = {
  idle: { color: "bg-zinc-500", label: "Idle", pulse: false },
  active: { color: "bg-accent-green", label: "Active", pulse: true },
  thinking: { color: "bg-accent-yellow", label: "Thinking", pulse: true },
  error: { color: "bg-accent-red", label: "Error", pulse: false },
};

interface AgentStatusBadgeProps {
  status: AgentStatus;
  showLabel?: boolean;
}

export default function AgentStatusBadge({ status, showLabel = true }: AgentStatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <div className="flex items-center gap-1.5">
      <span className="relative flex h-2 w-2">
        {config.pulse && (
          <span
            className={cn(
              "animate-ping absolute inline-flex h-full w-full rounded-full opacity-75",
              config.color
            )}
          />
        )}
        <span className={cn("relative inline-flex h-2 w-2 rounded-full", config.color)} />
      </span>
      {showLabel && (
        <span className="text-[11px] text-muted capitalize">{config.label}</span>
      )}
    </div>
  );
}
