"use client";

import { useState } from "react";
import { Agent } from "@/types/agent";
import AgentPanel from "@/components/agents/AgentPanel";
import ChatWindow from "@/components/chat/ChatWindow";
import RightPanel from "@/components/layout/RightPanel";
import ActivityLog from "@/components/activity/ActivityLog";
import {
  AGENTS,
  MOCK_MESSAGES,
  MOCK_TASKS,
  MOCK_ACTIVITY,
  MOCK_CODE,
} from "@/lib/mock-data";

export default function WorkspacePage() {
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(AGENTS[0]);

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Main 3-panel area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left: Agents Panel */}
        <AgentPanel
          agents={AGENTS}
          selectedAgent={selectedAgent}
          onSelectAgent={setSelectedAgent}
        />

        {/* Center: Chat */}
        <div className="flex-1 min-w-0">
          <ChatWindow initialMessages={MOCK_MESSAGES} />
        </div>

        {/* Right: Tasks + Code */}
        <div className="w-[340px] shrink-0">
          <RightPanel tasks={MOCK_TASKS} code={MOCK_CODE} />
        </div>
      </div>

      {/* Bottom: Activity Log */}
      <ActivityLog events={MOCK_ACTIVITY} />
    </div>
  );
}
