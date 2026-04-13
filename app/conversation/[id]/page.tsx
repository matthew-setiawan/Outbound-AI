"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Send, ArrowLeft, X, Zap, Target } from "lucide-react";
import { Avatar, ChannelBadge, IntentBadge } from "@/components/ui/Avatar";
import { Card } from "@/components/ui/Card";
import { Conversation, Lead, Message } from "@/lib/types";
import { mockLeads, mockConversations } from "@/lib/db";

export default function ConversationPage() {
  const params = useParams();
  const leadId = params.id as string;

  const [lead, setLead] = useState<Lead | null>(null);
  const [conversation, setConversation] = useState<Conversation | null>(null);
  const [takenOver, setTakenOver] = useState(false);
  const [newMessage, setNewMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const l = mockLeads.find((x) => x.id === leadId);
    const conv = mockConversations.find((c) => c.leadId === leadId);

    setLead(l || null);
    if (conv) {
      setConversation(conv);
      setMessages(conv.messages);
    }
    setLoading(false);
  }, [leadId]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const message: Message = {
      id: `M${Date.now()}`,
      conversationId: conversation?.id || "",
      role: "user",
      content: newMessage,
      timestamp: new Date().toISOString(),
      read: true,
    };

    setMessages([...messages, message]);
    setNewMessage("");
  };

  if (loading) {
    return <div className="flex items-center justify-center h-screen text-gray-400">Loading...</div>;
  }

  if (!lead || !conversation) {
    return <div className="flex items-center justify-center h-screen text-gray-400">Lead not found</div>;
  }

  return (
    <div className="flex h-screen bg-black text-white">
      {/* Left Panel - Sidebar */}
      <div className="w-64 border-r border-white/10 bg-gradient-to-b from-black to-blue-950/10 p-6 overflow-auto">
        <Link href="/inbox" className="flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition">
          <ArrowLeft size={20} />
          Back to Inbox
        </Link>

        <div className="space-y-6">
          {/* Lead Info Card */}
          <Card className="text-center space-y-4">
            <div className="flex justify-center">
              <Avatar name={lead.name} size="lg" />
            </div>
            <div>
              <h1 className="text-xl font-bold">{lead.name}</h1>
              <p className="text-sm text-gray-400 mt-1">{lead.company}</p>
              <p className="text-xs text-gray-500">{lead.role}</p>
            </div>
            <div className="flex gap-2 justify-center pt-2">
              <ChannelBadge channel={lead.channel} />
              <IntentBadge level={lead.intent} />
            </div>
          </Card>

          {/* Intent Signals */}
          {lead.intentSignals.length > 0 && (
            <Card className="space-y-3">
              <div className="flex items-center gap-2">
                <Target size={16} className="text-green-400" />
                <p className="text-xs font-semibold text-gray-300 uppercase">Intent Signals</p>
              </div>
              <ul className="space-y-2">
                {lead.intentSignals.map((signal, idx) => (
                  <li key={idx} className="text-xs text-gray-300 flex items-start gap-2">
                    <span className="text-green-400 font-bold mt-0.5">✓</span>
                    <span>{signal}</span>
                  </li>
                ))}
              </ul>
            </Card>
          )}

          {/* Campaign Info */}
          <Card className="space-y-2">
            <div className="flex items-center gap-2">
              <Zap size={16} className="text-blue-400" />
              <p className="text-xs font-semibold text-gray-300 uppercase">Campaign</p>
            </div>
            <p className="text-sm font-mono text-gray-300 break-all">{lead.campaignId}</p>
          </Card>
        </div>
      </div>

      {/* Right Panel - Chat */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="border-b border-white/10 bg-gradient-to-r from-black/50 via-blue-950/5 to-black/50 backdrop-blur px-8 py-4 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold">{lead.name}</h2>
            <p className="text-sm text-gray-400 mt-1">{lead.company}</p>
          </div>
          {!takenOver && (
            <button
              onClick={() => setTakenOver(true)}
              className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold transition shadow-lg hover:shadow-xl flex items-center gap-2"
            >
              <Zap size={18} />
              Take Over
            </button>
          )}
        </div>

        {/* Taken Over Banner */}
        {takenOver && (
          <div className="bg-gradient-to-r from-amber-500/20 to-amber-600/10 border-b border-amber-500/30 px-8 py-4 flex items-center justify-between">
            <div>
              <p className="text-amber-200 font-semibold flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75 animate-pulse"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
                </span>
                You're live. AI is paused.
              </p>
            </div>
            <button
              onClick={() => setTakenOver(false)}
              className="text-amber-200 hover:text-amber-100 transition"
            >
              <X size={20} />
            </button>
          </div>
        )}

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-8 space-y-4 bg-gradient-to-br from-black via-blue-950/5 to-black">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === "user" || msg.role === "lead" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-2xl px-6 py-3 rounded-2xl ${
                  msg.role === "user" || msg.role === "lead"
                    ? "bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-br-none shadow-lg"
                    : "bg-white/10 text-gray-100 rounded-bl-none border border-white/20 hover:border-white/30 transition"
                }`}
              >
                {msg.role === "ai" && (
                  <p className="text-xs text-blue-200 font-semibold mb-2">🤖 ATLAS AI</p>
                )}
                <p className="text-sm leading-relaxed">{msg.content}</p>
                <p className={`text-xs mt-2 opacity-70 ${
                  msg.role === "user" || msg.role === "lead" ? "text-blue-100" : "text-gray-400"
                }`}>
                  {new Date(msg.timestamp).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Compose Area */}
        <div className="border-t border-white/10 bg-gradient-to-r from-black/50 via-blue-950/5 to-black/50 backdrop-blur p-8">
          {!takenOver ? (
            <div className="text-center space-y-3">
              <p className="text-gray-400">Click the "Take Over" button above to respond directly to this lead</p>
              <p className="text-xs text-gray-500">The AI will pause while you're in control</p>
            </div>
          ) : (
            <form onSubmit={handleSendMessage} className="space-y-4">
              <textarea
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Type your message..."
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:bg-white/20 transition resize-none h-20 focus:ring-2 focus:ring-blue-500/20"
              />
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={!newMessage.trim()}
                  className="bg-blue-500 hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg font-semibold transition flex items-center gap-2 shadow-lg hover:shadow-xl"
                >
                  <Send size={18} />
                  Send Message
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
