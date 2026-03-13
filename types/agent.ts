export type AgentRole =
  | "product-owner"
  | "architect"
  | "backend"
  | "frontend"
  | "qa"
  | "devops"
  | "designer"
  | "security";

export type AgentStatus = "idle" | "active" | "thinking" | "error";

export interface Agent {
  id: string;
  name: string;
  role: AgentRole;
  description: string;
  status: AgentStatus;
  color: string;
  icon: string; // lucide icon name
  avatar: string;
}
