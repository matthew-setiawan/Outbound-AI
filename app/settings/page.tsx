"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Sparkles, Key, CheckCircle, AlertCircle, Eye, EyeOff, Copy, Trash2, Plus } from "lucide-react";

export default function SettingsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showApiKey, setShowApiKey] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<"integrations" | "account">("integrations");

  const handleCopyApiKey = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex h-screen bg-slate-950 text-white">
      {/* Sidebar */}
      <div
        className={`${
          sidebarOpen ? "w-64" : "w-0"
        } border-r border-slate-700 bg-gradient-to-b from-slate-900 to-slate-950 transition-all duration-300 overflow-hidden`}
      >
        <div className="h-full flex flex-col p-6 space-y-8">
          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-cyan-400 rounded-lg flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-black" />
            </div>
            <span className="font-mono font-bold text-lg">ATLAS</span>
          </Link>

          <nav className="space-y-2 flex-1">
            <NavLink href="/dashboard" icon="📊" label="Dashboard" />
            <NavLink href="/inbox" icon="💬" label="Inbox" />
            <NavLink href="/campaigns" icon="⚡" label="Campaigns" />
            <NavLink href="/analytics" icon="📈" label="Analytics" />
          </nav>

          <div className="border-t border-slate-700 pt-4 space-y-3">
            <NavLink href="/settings" icon="⚙️" label="Settings" active />
          </div>
        </div>
      </div>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="border-b border-slate-700 bg-gradient-to-r from-slate-900/50 via-slate-800/30 to-slate-900/50 backdrop-blur px-8 py-4 flex justify-between items-center">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-slate-400 hover:text-white hover:bg-white/10 p-2 rounded transition"
          >
            {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <h1 className="text-3xl font-bold font-mono flex-1 text-cyan-400">
            Settings
          </h1>

          <div className="w-24"></div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
          <div className="p-8 space-y-8 max-w-4xl mx-auto">
            {/* Tabs */}
            <div className="flex gap-2 border-b border-slate-700">
              <button
                onClick={() => setActiveTab("integrations")}
                className={`px-4 py-3 font-mono text-sm uppercase tracking-wider transition border-b-2 ${
                  activeTab === "integrations"
                    ? "text-cyan-400 border-cyan-500"
                    : "text-slate-400 border-transparent hover:text-white"
                }`}
              >
                Integrations
              </button>
              <button
                onClick={() => setActiveTab("account")}
                className={`px-4 py-3 font-mono text-sm uppercase tracking-wider transition border-b-2 ${
                  activeTab === "account"
                    ? "text-cyan-400 border-cyan-500"
                    : "text-slate-400 border-transparent hover:text-white"
                }`}
              >
                Account
              </button>
            </div>

            {/* Integrations Tab */}
            {activeTab === "integrations" && (
              <div className="space-y-8">
                <div className="space-y-2">
                  <h2 className="text-2xl font-bold font-mono">Connected Services</h2>
                  <p className="text-slate-400 text-sm">Manage your integrations and API connections</p>
                </div>

                {/* RocketReach Integration */}
                <div className="bg-slate-900/50 border border-slate-700 rounded-lg p-6 space-y-6">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <h3 className="text-xl font-semibold">RocketReach</h3>
                        <CheckCircle className="w-5 h-5 text-green-500" />
                      </div>
                      <p className="text-sm text-slate-400">Access 500M+ B2B contacts</p>
                    </div>
                    <div className="text-right space-y-2">
                      <p className="text-xs text-slate-500">Status: Connected</p>
                      <p className="text-xs font-mono text-slate-600">Last synced: 2 hours ago</p>
                    </div>
                  </div>

                  {/* API Key Display */}
                  <div className="bg-slate-950 rounded-lg p-4 space-y-3">
                    <label className="text-xs font-mono text-slate-300 uppercase tracking-wider block">
                      API Key
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type={showApiKey ? "text" : "password"}
                        value="rr_api_key_d8f7d3b1c2a4e9f6h5g"
                        readOnly
                        className="flex-1 px-4 py-2 bg-slate-900 border border-slate-600 rounded text-sm font-mono text-slate-300 focus:outline-none"
                      />
                      <button
                        onClick={() => setShowApiKey(!showApiKey)}
                        className="p-2 hover:bg-slate-800 rounded transition text-slate-400 hover:text-white"
                        title="Show/hide"
                      >
                        {showApiKey ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                      <button
                        onClick={handleCopyApiKey}
                        className="p-2 hover:bg-slate-800 rounded transition text-slate-400 hover:text-white"
                        title="Copy"
                      >
                        <Copy size={18} />
                      </button>
                    </div>
                    {copied && (
                      <p className="text-xs text-cyan-400">✓ Copied to clipboard</p>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-4 border-t border-slate-700">
                    <button className="px-4 py-2 text-sm font-mono uppercase tracking-wider bg-slate-800 hover:bg-slate-700 rounded transition">
                      Test Connection
                    </button>
                    <button className="px-4 py-2 text-sm font-mono uppercase tracking-wider text-red-400 hover:text-red-300 border border-red-500/30 hover:border-red-500/50 rounded transition flex items-center gap-2">
                      <Trash2 size={16} />
                      Disconnect
                    </button>
                  </div>
                </div>

                {/* Email Integration (Placeholder) */}
                <div className="bg-slate-900/50 border border-slate-700 rounded-lg p-6 space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <h3 className="text-xl font-semibold">Email Service</h3>
                        <AlertCircle className="w-5 h-5 text-yellow-500" />
                      </div>
                      <p className="text-sm text-slate-400">Connect SendGrid, Resend, or AWS SES</p>
                    </div>
                    <p className="text-xs text-slate-500">Status: Not configured</p>
                  </div>

                  <button className="w-full py-3 border border-cyan-500/30 hover:border-cyan-500/50 text-cyan-400 hover:text-cyan-300 font-mono text-sm uppercase tracking-wider rounded transition flex items-center justify-center gap-2">
                    <Plus size={16} />
                    Connect Email Service
                  </button>
                </div>

                {/* WhatsApp Integration (Coming Soon) */}
                <div className="bg-slate-900/30 border border-slate-700/50 rounded-lg p-6 space-y-4 opacity-60">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <h3 className="text-xl font-semibold">WhatsApp Business</h3>
                      <p className="text-sm text-slate-400">Send personalized WhatsApp messages</p>
                    </div>
                    <p className="text-xs text-slate-500">Coming soon</p>
                  </div>
                </div>
              </div>
            )}

            {/* Account Tab */}
            {activeTab === "account" && (
              <div className="space-y-8">
                <div className="space-y-2">
                  <h2 className="text-2xl font-bold font-mono">Account Settings</h2>
                  <p className="text-slate-400 text-sm">Manage your profile and preferences</p>
                </div>

                {/* Profile Section */}
                <div className="bg-slate-900/50 border border-slate-700 rounded-lg p-6 space-y-6">
                  <h3 className="text-lg font-semibold">Profile</h3>

                  <div className="space-y-4">
                    <div>
                      <label className="text-xs font-mono text-slate-300 uppercase tracking-wider block mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        defaultValue="Sarah Chen"
                        className="w-full px-4 py-2 bg-slate-800 border border-slate-600 rounded text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-mono text-slate-300 uppercase tracking-wider block mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        defaultValue="sarah@acme.com"
                        className="w-full px-4 py-2 bg-slate-800 border border-slate-600 rounded text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-mono text-slate-300 uppercase tracking-wider block mb-2">
                        Company
                      </label>
                      <input
                        type="text"
                        defaultValue="Acme Corp"
                        className="w-full px-4 py-2 bg-slate-800 border border-slate-600 rounded text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition"
                      />
                    </div>
                  </div>

                  <button className="py-3 bg-cyan-500 hover:bg-cyan-600 text-black font-mono font-bold text-sm uppercase tracking-wider rounded transition">
                    Save Changes
                  </button>
                </div>

                {/* Billing Section */}
                <div className="bg-slate-900/50 border border-slate-700 rounded-lg p-6 space-y-6">
                  <h3 className="text-lg font-semibold">Billing</h3>

                  <div className="space-y-3 pb-6 border-b border-slate-700">
                    <div className="flex justify-between">
                      <span className="text-slate-300">Plan</span>
                      <span className="font-semibold text-white">Pro ($199/mo)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-300">Billing Date</span>
                      <span className="font-semibold text-white">March 15, 2025</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-300">Status</span>
                      <span className="text-green-400 font-semibold">Active</span>
                    </div>
                  </div>

                  <button className="py-3 border border-slate-600 hover:border-slate-500 text-white font-mono font-bold text-sm uppercase tracking-wider rounded transition">
                    Manage Billing
                  </button>
                </div>
              </div>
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
          ? "bg-cyan-500/20 text-cyan-400"
          : "text-slate-400 hover:text-white hover:bg-white/10"
      }`}
    >
      <span className="text-lg">{icon}</span>
      <span>{label}</span>
    </Link>
  );
}
