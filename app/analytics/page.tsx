"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, Sparkles, TrendingUp, Zap, Target, BarChart3 } from "lucide-react";
import { Campaign } from "@/lib/types";
import { Card } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";

export default function Analytics() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCampaigns() {
      try {
        const res = await fetch("/api/campaigns");
        const data = await res.json();
        if (data.success) {
          setCampaigns(data.data);
          setSelectedCampaign(data.data[0]);
        }
      } catch (error) {
        console.error("Failed to fetch:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchCampaigns();
  }, []);

  if (!selectedCampaign) return null;

  const funnel = [
    { label: "Sent", value: selectedCampaign.sent, color: "bg-blue-500" },
    { label: "Opened", value: selectedCampaign.opens, color: "bg-green-500" },
    { label: "Replied", value: selectedCampaign.replies, color: "bg-amber-500" },
    { label: "Qualified", value: selectedCampaign.qualified, color: "bg-purple-500" },
  ];

  const maxValue = Math.max(...funnel.map((f) => f.value || 0));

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
            <NavLink href="/campaigns" icon="⚡" label="Campaigns" />
            <NavLink href="/analytics" icon="📈" label="Analytics" active />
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
            Analytics
          </h1>

          <div className="w-24"></div>
        </div>

        <div className="flex-1 overflow-auto bg-gradient-to-br from-black via-blue-950/5 to-black">
          <div className="p-8 space-y-8 max-w-5xl mx-auto">
            {loading ? (
              <Card>
                <div className="text-gray-400 py-12 text-center">
                  <div className="inline-block">
                    <div className="w-8 h-8 border-2 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
                  </div>
                </div>
              </Card>
            ) : (
              <>
                {/* Campaign Selector */}
                <Card className="space-y-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Target size={18} className="text-blue-400" />
                    <h3 className="text-sm font-semibold text-gray-200">Select Campaign</h3>
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    {campaigns.map((campaign) => (
                      <button
                        key={campaign.id}
                        onClick={() => setSelectedCampaign(campaign)}
                        className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
                          selectedCampaign.id === campaign.id
                            ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg"
                            : "bg-white/5 border border-white/10 text-gray-300 hover:border-white/30"
                        }`}
                      >
                        {campaign.name}
                      </button>
                    ))}
                  </div>
                </Card>

                {/* Funnel */}
                <Card className="space-y-6">
                  <div className="flex items-center gap-2">
                    <TrendingUp size={20} className="text-blue-400" />
                    <h2 className="text-lg font-bold text-gray-200">Conversion Funnel</h2>
                  </div>
                  <div className="space-y-6">
                    {funnel.map((stage) => (
                      <div key={stage.label} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-semibold text-gray-300">{stage.label}</span>
                          <span className="text-sm font-mono font-bold text-gray-300">{stage.value}</span>
                        </div>
                        <div className="h-10 bg-white/10 rounded-lg overflow-hidden border border-white/10">
                          <div
                            className={`h-full ${stage.color} transition-all flex items-center justify-end pr-3 shadow-lg`}
                            style={{ width: `${((stage.value || 0) / maxValue) * 100}%` }}
                          >
                            {(stage.value || 0) > 0 && (
                              <span className="text-xs font-bold text-white">
                                {Math.round(((stage.value || 0) / maxValue) * 100)}%
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Metrics */}
                <Card className="space-y-6">
                  <div className="flex items-center gap-2">
                    <BarChart3 size={20} className="text-blue-400" />
                    <h2 className="text-lg font-bold text-gray-200">Key Metrics</h2>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-gradient-to-br from-white/8 to-white/3 border border-white/10 rounded-xl p-6 space-y-2 hover:border-blue-500/30 transition">
                      <p className="text-gray-400 text-sm">Open Rate</p>
                      <p className="text-4xl font-bold font-mono bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
                        {(selectedCampaign.openRate ?? 0).toFixed(1)}%
                      </p>
                    </div>
                    <div className="bg-gradient-to-br from-white/8 to-white/3 border border-white/10 rounded-xl p-6 space-y-2 hover:border-blue-500/30 transition">
                      <p className="text-gray-400 text-sm">Reply Rate</p>
                      <p className="text-4xl font-bold font-mono bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
                        {(selectedCampaign.replyRate ?? 0).toFixed(1)}%
                      </p>
                    </div>
                    <div className="bg-gradient-to-br from-white/8 to-white/3 border border-white/10 rounded-xl p-6 space-y-2 hover:border-blue-500/30 transition">
                      <p className="text-gray-400 text-sm">Qualification Rate</p>
                      <p className="text-4xl font-bold font-mono bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
                        {(selectedCampaign.replies ?? 0) > 0
                          ? (((selectedCampaign.qualified ?? 0) / (selectedCampaign.replies ?? 1)) * 100).toFixed(1)
                          : 0}
                        %
                      </p>
                    </div>
                    <div className="bg-gradient-to-br from-white/8 to-white/3 border border-white/10 rounded-xl p-6 space-y-2 hover:border-blue-500/30 transition">
                      <p className="text-gray-400 text-sm">Campaign Score</p>
                      <p className="text-4xl font-bold font-mono bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
                        {selectedCampaign.score}
                        <span className="text-lg text-gray-400">/100</span>
                      </p>
                    </div>
                  </div>
                </Card>
              </>
            )}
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
