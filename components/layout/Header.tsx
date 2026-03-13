"use client";

import { Zap, ChevronDown } from "lucide-react";
import { AGENTS } from "@/lib/mock-data";

export default function Header() {
  const activeCount = AGENTS.filter((a) => a.status === "active" || a.status === "thinking").length;

  return (
    <header className="flex items-center justify-between px-4 h-14 border-b border-border bg-surface/50 backdrop-blur-sm shrink-0">
      {/* Left: Logo */}
      <div className="flex items-center gap-3">
        <div className="w-7 h-7 rounded-lg bg-accent-cyan/20 flex items-center justify-center">
          <Zap className="w-4 h-4 text-accent-cyan" />
        </div>
        <span className="text-lg font-bold tracking-tight">JARVIS</span>
      </div>

      {/* Center: Project */}
      <div className="flex items-center gap-2">
        <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-surface-hover transition-colors text-sm">
          <span className="text-muted">Project:</span>
          <span className="font-medium">E-Commerce Platform</span>
          <ChevronDown className="w-3.5 h-3.5 text-muted" />
        </button>
      </div>

      {/* Right: Agents status + User */}
      <div className="flex items-center gap-4">
        {/* Active agents indicator */}
        <div className="flex items-center gap-2 text-sm">
          <div className="flex -space-x-1">
            {AGENTS.filter((a) => a.status === "active" || a.status === "thinking")
              .slice(0, 4)
              .map((agent) => (
                <div
                  key={agent.id}
                  className={`w-6 h-6 rounded-full border-2 border-surface bg-accent-${agent.color}/20 flex items-center justify-center text-[10px] font-bold text-accent-${agent.color}`}
                >
                  {agent.avatar[0]}
                </div>
              ))}
          </div>
          <span className="text-muted">
            <span className="text-accent-green font-medium">{activeCount}</span> active
          </span>
        </div>

        {/* User avatar */}
        <div className="w-8 h-8 rounded-full bg-accent-purple/20 border border-border flex items-center justify-center text-xs font-bold text-accent-purple">
          U
        </div>
      </div>
    </header>
  );
}
