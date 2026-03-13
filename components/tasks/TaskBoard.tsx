"use client";

import { Task, TaskStatus } from "@/types/task";
import TaskCard from "./TaskCard";

const columns: { status: TaskStatus; label: string; dotColor: string }[] = [
  { status: "backlog", label: "Backlog", dotColor: "bg-zinc-500" },
  { status: "in-progress", label: "In Progress", dotColor: "bg-accent-yellow" },
  { status: "done", label: "Done", dotColor: "bg-accent-green" },
];

interface TaskBoardProps {
  tasks: Task[];
}

export default function TaskBoard({ tasks }: TaskBoardProps) {
  return (
    <div className="h-full overflow-y-auto p-3 space-y-4">
      {columns.map((col) => {
        const colTasks = tasks.filter((t) => t.status === col.status);
        return (
          <div key={col.status}>
            <div className="flex items-center gap-2 mb-2">
              <span className={`w-2 h-2 rounded-full ${col.dotColor}`} />
              <span className="text-xs font-semibold text-muted uppercase tracking-wider">
                {col.label}
              </span>
              <span className="text-[10px] text-muted/50">{colTasks.length}</span>
            </div>
            <div className="space-y-2">
              {colTasks.map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
              {colTasks.length === 0 && (
                <div className="text-[11px] text-muted/40 text-center py-4 border border-dashed border-border rounded-lg">
                  No tasks
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
