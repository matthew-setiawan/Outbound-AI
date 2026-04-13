"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, Sparkles, Zap, TrendingUp } from "lucide-react";
import { Campaign } from "@/lib/types";
import { Card } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";

export default function Campaigns() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("/api/campaigns");
        const data = await res.json();
        if (data.success) setCampaigns(data.data);
      } catch (error) {
        console.error("Failed to fetch:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const toggleStatus = async (campaignId: string, newStatus: "active" | "paused") => {
    try {
      const res = await fetch(`/api/campaigns?id=${campaignId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json();
      if (data.success) {
        setCampaigns(campaigns.map((c) => (c.id === campaignId ? data.data : c)));
      }
    } catch (error) {
      console.error("Failed to update:", error);
    }
  };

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
            <NavLink href="/inbox" icon="💬" label="Inbox" />
            <NavLink href="/campaigns" icon="⚡" label="Campaigns" active />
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
            Campaigns
          </h1>

          <div className="w-24"></div>
        </div>

        <div className="flex-1 overflow-auto bg-gradient-to-br from-black via-blue-950/5 to-black">
          <div className="p-8 space-y-8 max-w-7xl mx-auto">
            <div className="space-y-4">
              {loading ? (
                <Card>
                  <div className="text-gray-400 py-12 text-center">
                    <div className="inline-block mb-4">
                      <div className="w-8 h-8 border-2 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
                    </div>
                    <p>Loading campaigns...</p>
                  </div>
                </Card>
              ) : campaigns.length === 0 ? (
                <Card>
                  <p className="text-gray-400 text-center py-8">No campaigns yet. Create one to get started!</p>
                </Card>
              ) : (
                campaigns.map((campaign) => (
                  <Card key={campaign.id} hover>
                    <div className="space-y-6">
                      {/* Header */}
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Zap size={18} className="text-blue-400" />
                            <h3 className="text-xl font-bold text-white">{campaign.name}</h3>
                          </div>
                          <p className="text-sm text-gray-400">{campaign.description || campaign.type}</p>
                        </div>
                        <button
                          onClick={() =>
                            toggleStatus(campaign.id, campaign.status === "active" ? "paused" : "active")
                          }
                          className={`px-4 py-2 rounded-lg font-semibold text-sm transition ${
                            campaign.status === "active"
                              ? "bg-amber-500/20 text-amber-300 hover:bg-amber-500/30"
                              : "bg-green-500/20 text-green-300 hover:bg-green-500/30"
                          }`}
                        >
                          {campaign.status === "active" ? "Pause" : "Resume"}
                        </button>
                      </div>

                      {/* Stats Grid */}
                      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                        <div className="bg-white/5 rounded-lg p-3 text-center">
                          <p className="text-xs text-gray-400 font-medium">Sent</p>
                          <p className="text-2xl font-bold font-mono mt-1">{campaign.sent}</p>
                        </div>
                        <div className="bg-white/5 rounded-lg p-3 text-center">
                          <p className="text-xs text-gray-400 font-medium">Opens</p>
                          <p className="text-2xl font-bold font-mono mt-1">{campaign.opens}</p>
                        </div>
                        <div className="bg-white/5 rounded-lg p-3 text-center">
                          <p className="text-xs text-gray-400 font-medium">Replies</p>
                          <p className="text-2xl font-bold font-mono mt-1">{campaign.replies}</p>
                        </div>
                        <div className="bg-white/5 rounded-lg p-3 text-center">
                          <p className="text-xs text-gray-400 font-medium">Qualified</p>
                          <p className="text-2xl font-bold font-mono mt-1">{campaign.qualified}</p>
                        </div>
                        <div className="bg-white/5 rounded-lg p-3 text-center">
                          <p className="text-xs text-gray-400 font-medium">Score</p>
                          <p className="text-2xl font-bold font-mono mt-1">{campaign.score}</p>
                        </div>
                      </div>

                      {/* Progress Bars */}
                      <div className="space-y-4 pt-2">
                        <ProgressBar
                          value={campaign.openRate ?? 0}
                          max={100}
                          label="Open Rate"
                          color="blue"
                        />
                        <ProgressBar
                          value={campaign.replyRate ?? 0}
                          max={100}
                          label="Reply Rate"
                          color="green"
                        />
                      </div>

                      {/* Footer */}
                      <div className="text-xs text-gray-500 pt-2 border-t border-white/10">
                        Started: {campaign.startDate}
                      </div>
                    </div>
                  </Card>
                ))
              )}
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
