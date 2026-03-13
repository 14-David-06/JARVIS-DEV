"use client";

import { useState } from "react";
import { Task } from "@/types/task";
import TaskBoard from "@/components/tasks/TaskBoard";
import CodeEditor from "@/components/editor/CodeEditor";
import { cn } from "@/lib/utils";
import { ListTodo, Code2 } from "lucide-react";

type TabId = "tasks" | "code";

const tabs: { id: TabId; label: string; icon: typeof ListTodo }[] = [
  { id: "tasks", label: "Tasks", icon: ListTodo },
  { id: "code", label: "Code", icon: Code2 },
];

interface RightPanelProps {
  tasks: Task[];
  code: string;
}

export default function RightPanel({ tasks, code }: RightPanelProps) {
  const [activeTab, setActiveTab] = useState<TabId>("tasks");

  return (
    <div className="flex flex-col h-full border-l border-border">
      {/* Tab bar */}
      <div className="flex items-center border-b border-border shrink-0">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium transition-colors relative",
              activeTab === tab.id
                ? "text-foreground"
                : "text-muted hover:text-foreground"
            )}
          >
            <tab.icon className="w-3.5 h-3.5" />
            {tab.label}
            {tab.id === "tasks" && (
              <span className="text-[10px] bg-surface px-1 py-0.5 rounded text-muted ml-0.5">
                {tasks.length}
              </span>
            )}
            {activeTab === tab.id && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent-cyan" />
            )}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="flex-1 overflow-hidden">
        {activeTab === "tasks" ? (
          <TaskBoard tasks={tasks} />
        ) : (
          <CodeEditor code={code} />
        )}
      </div>
    </div>
  );
}
