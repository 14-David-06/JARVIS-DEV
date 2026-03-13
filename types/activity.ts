export type ActivityType = "info" | "success" | "warning" | "error" | "agent";

export interface ActivityEvent {
  id: string;
  type: ActivityType;
  agentId?: string;
  message: string;
  timestamp: Date;
}
