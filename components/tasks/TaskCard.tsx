"use client";

import { Task } from "@/types/task";
import { AGENTS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const priorityConfig: Record<string, { color: string; label: string }> = {
  low: { color: "text-muted bg-zinc-500/10", label: "Low" },
  medium: { color: "text-accent-blue bg-accent-blue/10", label: "Med" },
  high: { color: "text-accent-orange bg-accent-orange/10", label: "High" },
  critical: { color: "text-accent-red bg-accent-red/10", label: "Crit" },
};

interface TaskCardProps {
  task: Task;
}

export default function TaskCard({ task }: TaskCardProps) {
  const agent = AGENTS.find((a) => a.id === task.assignedAgentId);
  const priority = priorityConfig[task.priority];

  return (
    <div className="bg-surface border border-border rounded-lg p-3 hover:border-border/80 transition-colors cursor-pointer group">
      <div className="flex items-start justify-between gap-2 mb-2">
        <h4 className="text-xs font-medium leading-snug group-hover:text-foreground transition-colors">
          {task.title}
        </h4>
        <span className={cn("text-[10px] px-1.5 py-0.5 rounded shrink-0 font-medium", priority.color)}>
          {priority.label}
        </span>
      </div>

      <p className="text-[11px] text-muted leading-relaxed mb-2 line-clamp-2">
        {task.description}
      </p>

      <div className="flex items-center justify-between">
        {agent && (
          <div className="flex items-center gap-1.5">
            <div
              className={cn(
                "w-5 h-5 rounded flex items-center justify-center text-[9px] font-bold",
                `bg-accent-${agent.color}/15 text-accent-${agent.color}`
              )}
            >
              {agent.avatar}
            </div>
            <span className="text-[10px] text-muted">{agent.name}</span>
          </div>
        )}
        <span className="text-[10px] text-muted/50">
          {task.id}
        </span>
      </div>
    </div>
  );
}
