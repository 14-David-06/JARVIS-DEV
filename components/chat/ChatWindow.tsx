"use client";

import { useState, useRef, useEffect } from "react";
import { ChatMessage as ChatMessageType } from "@/types/chat";
import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";
import { Crown, MessageSquare } from "lucide-react";

interface ChatWindowProps {
  initialMessages: ChatMessageType[];
}

export default function ChatWindow({ initialMessages }: ChatWindowProps) {
  const [messages, setMessages] = useState<ChatMessageType[]>(initialMessages);
  const [isThinking, setIsThinking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isThinking]);

  const handleSend = (content: string) => {
    const userMessage: ChatMessageType = {
      id: `user-${Date.now()}`,
      role: "user",
      content,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setIsThinking(true);

    // Simulate agent response
    setTimeout(() => {
      const agentMessage: ChatMessageType = {
        id: `agent-${Date.now()}`,
        role: "agent",
        agentId: "po",
        agentName: "Orion",
        agentColor: "cyan",
        content: `I've received your request. Let me analyze this and coordinate with the team.\n\n**Processing:** "${content}"\n\nI'm breaking this down into actionable tasks and assigning them to the appropriate agents. You'll see updates in the activity log as each agent picks up their work.`,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, agentMessage]);
      setIsThinking(false);
    }, 2000);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Chat header */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-border shrink-0">
        <div className="w-7 h-7 rounded-lg bg-accent-cyan/15 flex items-center justify-center">
          <Crown className="w-4 h-4 text-accent-cyan" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold">Orion</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-accent-cyan/10 text-accent-cyan">
              Product Owner
            </span>
          </div>
          <p className="text-[11px] text-muted">Orchestrating your project</p>
        </div>
        <div className="ml-auto flex items-center gap-1 text-muted">
          <MessageSquare className="w-3.5 h-3.5" />
          <span className="text-xs">{messages.length}</span>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto py-2 space-y-1">
        {messages.map((msg) => (
          <ChatMessage key={msg.id} message={msg} />
        ))}

        {/* Thinking indicator */}
        {isThinking && (
          <div className="flex gap-3 px-4 py-3">
            <div className="w-8 h-8 rounded-lg bg-accent-cyan/20 flex items-center justify-center shrink-0 text-xs font-bold text-accent-cyan">
              O
            </div>
            <div className="bg-surface border border-border rounded-xl px-4 py-3">
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-muted">Orion is thinking</span>
                <div className="flex gap-1">
                  <span className="thinking-dot w-1.5 h-1.5 rounded-full bg-accent-cyan" />
                  <span className="thinking-dot w-1.5 h-1.5 rounded-full bg-accent-cyan" />
                  <span className="thinking-dot w-1.5 h-1.5 rounded-full bg-accent-cyan" />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <ChatInput onSend={handleSend} />
    </div>
  );
}
