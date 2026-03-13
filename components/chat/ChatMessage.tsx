"use client";

import { ChatMessage as ChatMessageType } from "@/types/chat";
import { cn } from "@/lib/utils";
import ReactMarkdown from "react-markdown";

interface ChatMessageProps {
  message: ChatMessageType;
}

export default function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === "user";

  return (
    <div className={cn("flex gap-3 px-4 py-3", isUser && "flex-row-reverse")}>
      {/* Avatar */}
      <div
        className={cn(
          "w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-xs font-bold",
          isUser
            ? "bg-accent-blue/20 text-accent-blue"
            : `bg-accent-${message.agentColor}/20 text-accent-${message.agentColor}`
        )}
      >
        {isUser ? "U" : message.agentName?.[0] || "A"}
      </div>

      {/* Message content */}
      <div className={cn("flex-1 max-w-[80%]", isUser && "flex flex-col items-end")}>
        {/* Header */}
        <div className={cn("flex items-center gap-2 mb-1", isUser && "flex-row-reverse")}>
          <span className="text-sm font-medium">
            {isUser ? "You" : message.agentName}
          </span>
          {!isUser && (
            <span className={cn("text-[10px] px-1.5 py-0.5 rounded-full bg-accent-${message.agentColor}/10 text-accent-${message.agentColor}")}>
              Agent
            </span>
          )}
          <span className="text-[10px] text-muted">
            {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
          </span>
        </div>

        {/* Bubble */}
        <div
          className={cn(
            "rounded-xl px-4 py-3 text-sm leading-relaxed",
            isUser
              ? "bg-accent-cyan/10 border border-accent-cyan/20 text-foreground"
              : "bg-surface border border-border text-foreground"
          )}
        >
          <div className="prose prose-invert prose-sm max-w-none [&>p]:mb-2 [&>p:last-child]:mb-0 [&>ul]:my-2 [&>ul]:pl-4 [&>ol]:my-2 [&>ol]:pl-4 [&>pre]:my-2 [&>pre]:bg-background [&>pre]:p-3 [&>pre]:rounded-lg [&>h1]:text-base [&>h2]:text-sm [&>h3]:text-sm [&>code]:text-accent-cyan [&>code]:bg-background [&>code]:px-1 [&>code]:rounded [&>pre>code]:bg-transparent [&>pre>code]:p-0 [&>strong]:text-foreground">
            <ReactMarkdown>{message.content}</ReactMarkdown>
          </div>
        </div>
      </div>
    </div>
  );
}
