export interface ChatMessage {
  id: string;
  role: "user" | "agent";
  agentId?: string;
  agentName?: string;
  agentColor?: string;
  content: string;
  timestamp: Date;
}
