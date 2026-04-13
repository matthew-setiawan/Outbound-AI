"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, Sparkles, Bell, CheckCircle, AlertCircle, Info } from "lucide-react";
import { Notification } from "@/lib/types";
import { Card } from "@/components/ui/Card";
import { mockNotifications } from "@/lib/db";

export default function Notifications() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [filter, setFilter] = useState<"all" | "unread" | "read">("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("/api/notifications");
        const data = await res.json();
        if (data.success) setNotifications(data.data);
      } catch (error) {
        console.error("Failed to fetch:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const handleMarkRead = async (notifId: string) => {
    try {
      const res = await fetch(`/api/notifications?id=${notifId}`, {
        method: "PUT",
      });
      const data = await res.json();
      if (data.success) {
        setNotifications(
          notifications.map((n) => (n.id === notifId ? data.data : n))
        );
      }
    } catch (error) {
      console.error("Failed to update:", error);
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await Promise.all(
        notifications
          .filter((n) => !n.read)
          .map((n) => handleMarkRead(n.id))
      );
    } catch (error) {
      console.error("Failed to mark all as read:", error);
    }
  };

  let filteredNotifications = notifications;
  if (filter === "unread") {
    filteredNotifications = filteredNotifications.filter((n) => !n.read);
  } else if (filter === "read") {
    filteredNotifications = filteredNotifications.filter((n) => n.read);
  }

  const unreadCount = notifications.filter((n) => !n.read).length;

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "qualified_batch":
      case "qualified":
        return <CheckCircle size={18} className="text-green-400" />;
      case "reply_batch":
      case "reply":
        return <AlertCircle size={18} className="text-blue-400" />;
      default:
        return <Info size={18} className="text-gray-400" />;
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case "qualified_batch":
      case "qualified":
        return "border-green-500/30 hover:border-green-500/50 bg-green-500/10";
      case "reply_batch":
      case "reply":
        return "border-blue-500/30 hover:border-blue-500/50 bg-blue-500/10";
      case "warning":
        return "border-amber-500/30 hover:border-amber-500/50 bg-amber-500/10";
      default:
        return "border-white/10 hover:border-white/20";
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
            Notifications
          </h1>

          <div className="w-24"></div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto bg-gradient-to-br from-black via-blue-950/5 to-black">
          <div className="p-8 space-y-8 max-w-4xl mx-auto">
            {loading ? (
              <Card>
                <div className="text-gray-400 py-12 text-center">
                  <div className="inline-block mb-4">
                    <div className="w-8 h-8 border-2 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
                  </div>
                  <p>Loading notifications...</p>
                </div>
              </Card>
            ) : (
              <>
                {/* Filter and Actions */}
                <Card className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <Bell size={18} className="text-blue-400" />
                      <span className="text-sm text-gray-400">
                        {unreadCount} unread notification{unreadCount !== 1 ? "s" : ""}
                      </span>
                    </div>
                    <div className="flex gap-2 border-l border-white/10 pl-4">
                      <button
                        onClick={() => setFilter("all")}
                        className={`px-3 py-1 rounded-lg text-sm font-medium transition ${
                          filter === "all"
                            ? "bg-blue-500/20 text-blue-300"
                            : "text-gray-400 hover:text-white"
                        }`}
                      >
                        All
                      </button>
                      <button
                        onClick={() => setFilter("unread")}
                        className={`px-3 py-1 rounded-lg text-sm font-medium transition ${
                          filter === "unread"
                            ? "bg-blue-500/20 text-blue-300"
                            : "text-gray-400 hover:text-white"
                        }`}
                      >
                        Unread
                      </button>
                      <button
                        onClick={() => setFilter("read")}
                        className={`px-3 py-1 rounded-lg text-sm font-medium transition ${
                          filter === "read"
                            ? "bg-blue-500/20 text-blue-300"
                            : "text-gray-400 hover:text-white"
                        }`}
                      >
                        Read
                      </button>
                    </div>
                  </div>
                  {unreadCount > 0 && (
                    <button
                      onClick={handleMarkAllRead}
                      className="text-sm text-blue-400 hover:text-blue-300 font-medium transition"
                    >
                      Mark all as read
                    </button>
                  )}
                </Card>

                {/* Notifications List */}
                <div className="space-y-3">
                  {filteredNotifications.length === 0 ? (
                    <Card>
                      <p className="text-gray-400 text-center py-8">
                        {filter === "unread"
                          ? "No unread notifications"
                          : filter === "read"
                          ? "No read notifications"
                          : "No notifications yet"}
                      </p>
                    </Card>
                  ) : (
                    filteredNotifications.map((notif) => (
                      <Card
                        key={notif.id}
                        className={`${getNotificationColor(
                          notif.type
                        )} cursor-pointer transition relative group`}
                      >
                        <div className="flex items-start gap-4">
                          <div className="flex-shrink-0 pt-1">
                            {getNotificationIcon(notif.type)}
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-4">
                              <div className="flex-1">
                                <h3
                                  className={`font-semibold mb-1 ${
                                    notif.read
                                      ? "text-gray-300"
                                      : "text-white font-bold"
                                  }`}
                                >
                                  {notif.message}
                                </h3>
                                <p className="text-sm text-gray-400">
                                  {notif.description || notif.message}
                                </p>
                                <p className="text-xs text-gray-500 mt-2">
                                  {new Date(notif.timestamp).toLocaleString()}
                                </p>
                              </div>

                              <div className="flex items-center gap-2">
                                {!notif.read && (
                                  <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></div>
                                )}
                                <button
                                  onClick={() => handleMarkRead(notif.id)}
                                  className="text-xs text-gray-400 hover:text-white transition opacity-0 group-hover:opacity-100"
                                >
                                  {notif.read ? "Unread" : "Mark read"}
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </Card>
                    ))
                  )}
                </div>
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
