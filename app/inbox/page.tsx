"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Menu, X, Sparkles, MessageCircle, Filter } from "lucide-react";
import { Avatar, ChannelBadge, IntentBadge, StatusBadge } from "@/components/ui/Avatar";
import { Card } from "@/components/ui/Card";
import { Lead } from "@/lib/types";

export default function Inbox() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [filterChannel, setFilterChannel] = useState<"all" | "email" | "whatsapp">("all");
  const [filterStatus, setFilterStatus] = useState<"all" | "active" | "qualified">("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("/api/leads");
        const data = await res.json();
        if (data.success) setLeads(data.data);
      } catch (error) {
        console.error("Failed to fetch:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  let filteredLeads = leads;

  if (filterChannel !== "all") {
    filteredLeads = filteredLeads.filter((l) => l.channel === filterChannel);
  }

  if (filterStatus !== "all") {
    filteredLeads = filteredLeads.filter((l) => l.status === filterStatus);
  }

  if (searchTerm) {
    filteredLeads = filteredLeads.filter(
      (l) =>
        l.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        l.company.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  return (
    <div className="flex h-screen bg-black text-white">
      {/* Sidebar */}
      <div
        className={`${
          sidebarOpen ? "w-64" : "w-0"
        } border-r border-white/10 bg-gradient-to-b from-black to-blue-950/10 transition-all duration-300 overflow-hidden`}
      >
        <div className="h-full flex flex-col p-6 space-y-8">
          <div className="font-bold text-lg tracking-wider flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-blue-400" />
            ATLAS
          </div>

          <nav className="space-y-2 flex-1">
            <NavLink href="/dashboard" icon="📊" label="Dashboard" />
            <NavLink href="/inbox" icon="💬" label="Inbox" active />
            <NavLink href="/campaigns" icon="⚡" label="Campaigns" />
            <NavLink href="/analytics" icon="📈" label="Analytics" />
          </nav>

          <div className="border-t border-white/10 pt-4 space-y-3">
            <div className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Help</div>
            <button className="w-full text-left text-sm text-gray-400 hover:text-white transition">
              Documentation
            </button>
            <button className="w-full text-left text-sm text-gray-400 hover:text-white transition">
              Support
            </button>
          </div>
        </div>
      </div>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="border-b border-white/10 bg-gradient-to-r from-black/50 via-blue-950/5 to-black/50 backdrop-blur px-8 py-4 flex justify-between items-center">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-gray-400 hover:text-white hover:bg-white/10 p-2 rounded transition"
          >
            {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <h1 className="text-3xl font-bold flex-1 bg-gradient-to-r from-white via-blue-200 to-gray-300 bg-clip-text text-transparent">
            Inbox
          </h1>

          <div className="w-24"></div>
        </div>

        <div className="flex-1 overflow-auto bg-gradient-to-br from-black via-blue-950/5 to-black">
          <div className="p-8 space-y-8 max-w-7xl mx-auto">
            {/* Filters */}
            <Card className="space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <Filter size={18} className="text-blue-400" />
                <h3 className="text-sm font-semibold text-gray-200">Filter Conversations</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs text-gray-400 block mb-2 font-medium">Channel</label>
                  <select
                    value={filterChannel}
                    onChange={(e) => setFilterChannel(e.target.value as any)}
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-sm text-white hover:border-white/30 transition focus:border-blue-500/50 focus:outline-none"
                  >
                    <option value="all">All Channels</option>
                    <option value="email">Email</option>
                    <option value="whatsapp">WhatsApp</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-400 block mb-2 font-medium">Status</label>
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value as any)}
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-sm text-white hover:border-white/30 transition focus:border-blue-500/50 focus:outline-none"
                  >
                    <option value="all">All Status</option>
                    <option value="active">Active</option>
                    <option value="qualified">Qualified</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-400 block mb-2 font-medium">Search</label>
                  <input
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Name or company..."
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500 hover:border-white/30 transition focus:border-blue-500/50 focus:outline-none"
                  />
                </div>
              </div>
            </Card>

            {/* Conversations List */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-gray-200 flex items-center gap-2">
                  <MessageCircle size={20} className="text-blue-400" />
                  Conversations ({filteredLeads.length})
                </h3>
              </div>

              <div className="space-y-2">
                {loading ? (
                  <Card>
                    <div className="text-gray-400 py-12 text-center">
                      <div className="inline-block mb-4">
                        <div className="w-8 h-8 border-2 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
                      </div>
                      <p>Loading conversations...</p>
                    </div>
                  </Card>
                ) : filteredLeads.length === 0 ? (
                  <Card>
                    <p className="text-gray-400 text-center py-8">No conversations found. Try adjusting your filters.</p>
                  </Card>
                ) : (
                  filteredLeads.map((lead) => (
                    <Link
                      key={lead.id}
                      href={`/conversation/${lead.id}`}
                      className="group block"
                    >
                      <Card hover className="h-full">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-start gap-3 flex-1 min-w-0">
                            <Avatar name={lead.name} size="md" />
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <h4 className="font-semibold text-white truncate">{lead.name}</h4>
                                <ChannelBadge channel={lead.channel} />
                              </div>
                              <p className="text-sm text-gray-400 truncate">{lead.company}</p>
                              <p className="text-xs text-gray-500 mb-2">{lead.role}</p>
                              <p className="text-sm text-gray-300 line-clamp-2">{lead.lastMessage}</p>
                              <p className="text-xs text-gray-500 mt-2">{lead.lastMessageTime}</p>
                            </div>
                          </div>
                          <ArrowRight className="text-gray-500 group-hover:text-blue-400 flex-shrink-0 transition" size={20} />
                        </div>
                      </Card>
                    </Link>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavLink({
  href,
  icon,
  label,
  active,
}: {
  href: string;
  icon: string;
  label: string;
  active?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`flex items-center gap-3 px-4 py-3 rounded-lg transition font-semibold ${
        active
          ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg"
          : "text-gray-300 hover:text-white hover:bg-white/10"
      }`}
    >
      <span className="text-xl">{icon}</span>
      <span>{label}</span>
    </Link>
  );
}
