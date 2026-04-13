"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Bell, ArrowRight, Menu, X, Sparkles, TrendingUp, MessageCircle, CheckCircle, Clock } from "lucide-react";
import { StatCard } from "@/components/ui/StatCard";
import { Avatar, IntentBadge, StatusBadge, ChannelBadge } from "@/components/ui/Avatar";
import { Card, CardHeader } from "@/components/ui/Card";
import { Onboarding } from "@/components/ui/Onboarding";
import { Lead, Campaign, Notification } from "@/lib/types";

export default function Dashboard() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [showNotifications, setShowNotifications] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [loading, setLoading] = useState(true);
  const [showOnboarding, setShowOnboarding] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [leadsRes, campaignsRes, notifsRes] = await Promise.all([
          fetch("/api/leads?status=qualified"),
          fetch("/api/campaigns"),
          fetch("/api/notifications?unread=true"),
        ]);

        const leadsData = await leadsRes.json();
        const campaignsData = await campaignsRes.json();
        const notifsData = await notifsRes.json();

        if (leadsData.success) setLeads(leadsData.data);
        if (campaignsData.success) setCampaigns(campaignsData.data);
        if (notifsData.success) {
          setNotifications(notifsData.data);
          setUnreadCount(notifsData.data.filter((n: Notification) => !n.read).length);
        }
      } catch (error) {
        console.error("Failed to fetch data:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  const totalSent = campaigns.reduce((sum, c) => sum + c.sent, 0);
  const totalOpens = campaigns.reduce((sum, c) => sum + c.opens, 0);
  const totalReplies = campaigns.reduce((sum, c) => sum + c.replies, 0);
  const totalQualified = campaigns.reduce((sum, c) => sum + c.qualified, 0);

  const activeCampaigns = campaigns.filter((c) => c.status === "active");
  const avgOpenRate = campaigns.length > 0
    ? (campaigns.reduce((sum, c) => sum + c.openRate, 0) / campaigns.length).toFixed(1)
    : 0;

  return (
    <>
      {showOnboarding && <Onboarding onComplete={() => setShowOnboarding(false)} />}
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
            <NavLink href="/dashboard" icon="📊" label="Dashboard" active />
            <NavLink href="/inbox" icon="💬" label="Inbox" />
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
        {/* Header */}
        <div className="border-b border-white/10 bg-gradient-to-r from-black/50 via-blue-950/5 to-black/50 backdrop-blur px-8 py-4 flex justify-between items-center">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-gray-400 hover:text-white hover:bg-white/10 p-2 rounded transition"
          >
            {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <h1 className="text-3xl font-bold flex-1 bg-gradient-to-r from-white via-blue-200 to-gray-300 bg-clip-text text-transparent">
            Dashboard
          </h1>

          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 hover:bg-white/10 rounded transition"
            >
              <Bell size={24} />
              {unreadCount > 0 && (
                <span className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center animate-pulse">
                  {unreadCount}
                </span>
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 top-full mt-2 w-96 bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-xl backdrop-blur max-h-96 overflow-y-auto shadow-xl">
                {notifications.length === 0 ? (
                  <div className="p-6 text-gray-400 text-center">No new notifications</div>
                ) : (
                  notifications.map((notif) => (
                    <div
                      key={notif.id}
                      className="p-4 border-b border-white/10 hover:bg-white/5 transition cursor-pointer text-sm"
                    >
                      <p className="font-semibold text-white">{notif.message}</p>
                      <p className="text-gray-400 text-xs mt-1">{notif.timestamp}</p>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto bg-gradient-to-br from-black via-blue-950/5 to-black">
          <div className="p-8 space-y-8 max-w-7xl mx-auto">
            {loading ? (
              <div className="text-gray-400 py-12 text-center">
                <div className="inline-block">
                  <div className="w-8 h-8 border-2 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
                </div>
              </div>
            ) : (
              <>
                {/* Welcome Section */}
                <Card className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 border-blue-500/30">
                  <div className="space-y-3">
                    <h2 className="text-2xl font-bold">Great progress! 🚀</h2>
                    <p className="text-gray-300">
                      {totalReplies} new replies this week. {leads.length} qualified leads waiting for you.
                    </p>
                    <div className="flex gap-3 pt-2">
                      <Link
                        href="/inbox"
                        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold text-sm transition flex items-center gap-2"
                      >
                        <MessageCircle size={16} />
                        Check Replies
                      </Link>
                      <Link
                        href="/campaigns"
                        className="border border-white/20 hover:border-white/40 text-gray-300 px-4 py-2 rounded-lg font-semibold text-sm transition"
                      >
                        View Campaigns
                      </Link>
                    </div>
                  </div>
                </Card>

                {/* Key Metrics */}
                <div className="space-y-3">
                  <h3 className="text-lg font-bold text-gray-200">This Month</h3>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <StatCard label="Sent" value={totalSent} icon="📧" delta="+142" />
                    <StatCard label="Opens" value={totalOpens} icon="👁️" delta={`${avgOpenRate}% avg`} />
                    <StatCard label="Replies" value={totalReplies} icon="💬" delta="+24%" />
                    <StatCard label="Qualified" value={totalQualified} icon="⭐" delta="+3" />
                  </div>
                </div>

                {/* Active Campaigns */}
                {activeCampaigns.length > 0 && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-bold text-gray-200 flex items-center gap-2">
                        <TrendingUp size={20} className="text-blue-400" />
                        Active Campaigns
                      </h3>
                      <Link href="/campaigns" className="text-blue-400 hover:text-blue-300 text-sm font-semibold transition">
                        View All →
                      </Link>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {activeCampaigns.map((campaign) => (
                        <Card key={campaign.id} hover>
                          <CardHeader title={campaign.name} subtitle={campaign.type} />
                          <div className="space-y-3 text-sm">
                            <div className="grid grid-cols-3 gap-3">
                              <div className="bg-white/5 rounded p-2 text-center">
                                <p className="text-gray-400 text-xs">Sent</p>
                                <p className="font-bold text-lg font-mono">{campaign.sent}</p>
                              </div>
                              <div className="bg-white/5 rounded p-2 text-center">
                                <p className="text-gray-400 text-xs">Open Rate</p>
                                <p className="font-bold text-lg font-mono">{campaign.openRate.toFixed(0)}%</p>
                              </div>
                              <div className="bg-white/5 rounded p-2 text-center">
                                <p className="text-gray-400 text-xs">Qualified</p>
                                <p className="font-bold text-lg font-mono">{campaign.qualified}</p>
                              </div>
                            </div>
                          </div>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}

                {/* Qualified Leads */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-gray-200 flex items-center gap-2">
                      <CheckCircle size={20} className="text-green-400" />
                      Qualified Leads ({leads.length})
                    </h3>
                    <Link href="/inbox" className="text-blue-400 hover:text-blue-300 text-sm font-semibold transition">
                      View All →
                    </Link>
                  </div>

                  <div className="space-y-2">
                    {leads.length === 0 ? (
                      <Card>
                        <p className="text-gray-400 text-center py-8">No qualified leads yet. Start a campaign to find them!</p>
                      </Card>
                    ) : (
                      leads.slice(0, 5).map((lead) => (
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
                                  <p className="text-xs text-gray-500 truncate">{lead.role}</p>
                                  <div className="flex items-center gap-2 mt-2">
                                    <IntentBadge level={lead.intent} />
                                    <span className="text-xs text-gray-500">{lead.lastMessageTime}</span>
                                  </div>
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
              </>
            )}
          </div>
        </div>
      </div>
      </div>
    </>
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
