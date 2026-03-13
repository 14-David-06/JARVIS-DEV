"use client";

import { useState } from "react";
import { ActivityEvent } from "@/types/activity";
import { AGENTS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { Terminal, ChevronUp, ChevronDown } from "lucide-react";

const typeColors: Record<string, string> = {
  info: "text-accent-blue",
  success: "text-accent-green",
  warning: "text-accent-yellow",
  error: "text-accent-red",
  agent: "text-muted",
};

interface ActivityLogProps {
  events: ActivityEvent[];
}

export default function ActivityLog({ events }: ActivityLogProps) {
  const [collapsed, setCollapsed] = useState(false);

  const getAgentColor = (agentId?: string) => {
    if (!agentId) return "text-muted";
    const agent = AGENTS.find((a) => a.id === agentId);
    return agent ? `text-accent-${agent.color}` : "text-muted";
  };

  return (
    <div className={cn("border-t border-border bg-surface/30 transition-all", collapsed ? "h-10" : "h-44")}>
      {/* Header */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="w-full flex items-center justify-between px-4 h-10 text-sm hover:bg-surface-hover transition-colors"
      >
        <div className="flex items-center gap-2">
          <Terminal className="w-3.5 h-3.5 text-accent-cyan" />
          <span className="text-xs font-semibold text-muted uppercase tracking-wider">Activity Log</span>
          <span className="text-[10px] bg-surface px-1.5 py-0.5 rounded text-muted">{events.length}</span>
        </div>
        {collapsed ? (
          <ChevronUp className="w-3.5 h-3.5 text-muted" />
        ) : (
          <ChevronDown className="w-3.5 h-3.5 text-muted" />
        )}
      </button>

      {/* Log entries */}
      {!collapsed && (
        <div className="h-[calc(100%-40px)] overflow-y-auto px-4 py-1 font-mono text-xs space-y-0.5">
          {events.map((event) => (
            <div key={event.id} className="flex items-start gap-2 py-0.5">
              <span className="text-muted/50 shrink-0">
                {event.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
              </span>
              <span
                className={cn(
                  event.type === "agent" ? getAgentColor(event.agentId) : typeColors[event.type]
                )}
              >
                {event.message}
              </span>
            </div>
          ))}
          <div className="py-0.5">
            <span className="text-muted/50 cursor-blink"> </span>
          </div>
        </div>
      )}
    </div>
  );
}
