"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle,
  Zap,
  Mail,
  MessageSquare,
  Key,
  Users,
  Sparkles,
} from "lucide-react";

type OnboardingStep = "welcome" | "channels" | "rocketreach" | "complete";

export default function OnboardingPage() {
  const [step, setStep] = useState<OnboardingStep>("welcome");
  const [selectedChannels, setSelectedChannels] = useState<string[]>([]);
  const [rocketReachKey, setRocketReachKey] = useState("");
  const [loading, setLoading] = useState(false);

  const toggleChannel = (channel: string) => {
    setSelectedChannels((prev) =>
      prev.includes(channel) ? prev.filter((c) => c !== channel) : [...prev, channel]
    );
  };

  const handleNext = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (step === "welcome") setStep("channels");
      else if (step === "channels") setStep("rocketreach");
      else if (step === "rocketreach") setStep("complete");
    }, 600);
  };

  const handleBack = () => {
    if (step === "channels") setStep("welcome");
    else if (step === "rocketreach") setStep("channels");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white overflow-hidden">
      {/* Animated background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-20 right-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-40 left-1/3 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl"></div>
      </div>

      {/* Progress Bar */}
      {step !== "complete" && (
        <div className="fixed top-0 left-0 right-0 h-1 bg-slate-700">
          <div
            className={`h-full bg-gradient-to-r from-cyan-500 to-purple-500 transition-all duration-500 ${
              step === "welcome"
                ? "w-1/3"
                : step === "channels"
                ? "w-2/3"
                : "w-full"
            }`}
          ></div>
        </div>
      )}

      <div className="min-h-screen flex items-center justify-center px-6 py-12 pt-20">
        <div className="w-full max-w-2xl">
          {/* WELCOME STEP */}
          {step === "welcome" && (
            <div className="animate-in fade-in duration-500 space-y-12">
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-cyan-400 rounded-lg flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-black" />
                  </div>
                  <span className="font-mono font-bold text-lg tracking-tighter">ATLAS</span>
                </div>

                <h1 className="text-5xl font-bold font-mono tracking-tighter leading-tight">
                  Welcome to<br />
                  <span className="text-cyan-400">your new outreach engine</span>
                </h1>

                <p className="text-slate-300 font-sans text-lg max-w-lg">
                  In the next 2 minutes, we'll connect RocketReach, choose your channels, and you'll be ready to launch campaigns.
                </p>
              </div>

              {/* Features */}
              <div className="space-y-4">
                <div className="flex gap-4">
                  <Users className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-white mb-1">Access 500M+ B2B contacts</h3>
                    <p className="text-sm text-slate-400">Via RocketReach integration</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Mail className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-white mb-1">Send personalized emails</h3>
                    <p className="text-sm text-slate-400">AI writes. You approve. Inbox tracks replies.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <MessageSquare className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-white mb-1">WhatsApp (coming soon)</h3>
                    <p className="text-sm text-slate-400">Expand reach to messaging apps</p>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <button
                onClick={handleNext}
                className="w-full py-4 bg-cyan-500 hover:bg-cyan-600 text-black font-mono font-bold uppercase tracking-wider rounded-lg transition flex items-center justify-center gap-2 group text-sm"
              >
                Let's get set up
                <ArrowRight size={16} className="group-hover:translate-x-1 transition" />
              </button>

              <p className="text-center text-xs text-slate-500">
                Takes about 2 minutes. We'll guide you through it.
              </p>
            </div>
          )}

          {/* CHANNELS STEP */}
          {step === "channels" && (
            <div className="animate-in fade-in duration-500 space-y-12">
              <div className="space-y-4">
                <h2 className="text-4xl font-bold font-mono tracking-tighter">
                  Choose your channels
                </h2>
                <p className="text-slate-400 font-sans">
                  Pick where you want to send outreach. You can always add more later.
                </p>
              </div>

              {/* Channel Options */}
              <div className="space-y-3">
                {[
                  {
                    id: "email",
                    name: "Email",
                    desc: "Cold emails powered by AI",
                    icon: Mail,
                  },
                  {
                    id: "whatsapp",
                    name: "WhatsApp",
                    desc: "Personalized WhatsApp messages (coming soon)",
                    icon: MessageSquare,
                    disabled: true,
                  },
                ].map(({ id, name, desc, icon: Icon, disabled }) => (
                  <button
                    key={id}
                    onClick={() => !disabled && toggleChannel(id)}
                    disabled={disabled}
                    className={`w-full p-4 rounded-lg border-2 transition text-left ${
                      selectedChannels.includes(id)
                        ? "border-cyan-500 bg-cyan-500/10"
                        : "border-slate-700 hover:border-slate-600"
                    } ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex gap-3">
                        <Icon className="w-5 h-5 text-cyan-400 mt-1 flex-shrink-0" />
                        <div>
                          <h3 className="font-semibold text-white">{name}</h3>
                          <p className="text-sm text-slate-400">{desc}</p>
                        </div>
                      </div>
                      {selectedChannels.includes(id) && (
                        <CheckCircle className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                      )}
                    </div>
                  </button>
                ))}
              </div>

              {/* Navigation */}
              <div className="flex gap-3">
                <button
                  onClick={handleBack}
                  className="flex-1 py-3 border border-slate-700 hover:border-slate-600 text-white font-mono font-bold text-sm uppercase tracking-wider rounded-lg transition flex items-center justify-center gap-2"
                >
                  <ArrowLeft size={16} />
                  Back
                </button>
                <button
                  onClick={handleNext}
                  disabled={selectedChannels.length === 0 || loading}
                  className="flex-1 py-3 bg-cyan-500 hover:bg-cyan-600 disabled:opacity-50 text-black font-mono font-bold text-sm uppercase tracking-wider rounded-lg transition flex items-center justify-center gap-2 group"
                >
                  {loading ? (
                    <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin"></div>
                  ) : (
                    <>
                      Next
                      <ArrowRight size={16} className="group-hover:translate-x-1 transition" />
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* ROCKETREACH STEP */}
          {step === "rocketreach" && (
            <div className="animate-in fade-in duration-500 space-y-12">
              <div className="space-y-4">
                <h2 className="text-4xl font-bold font-mono tracking-tighter">
                  Connect RocketReach
                </h2>
                <p className="text-slate-400 font-sans">
                  Unlock access to 500M+ B2B contacts. Get your API key from RocketReach.
                </p>
              </div>

              {/* API Key Input */}
              <div className="space-y-4">
                <div className="bg-slate-900/50 border border-slate-700 rounded-lg p-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <Key className="w-5 h-5 text-cyan-400" />
                    <span className="font-mono text-sm font-semibold">API Key</span>
                  </div>

                  <input
                    type="password"
                    value={rocketReachKey}
                    onChange={(e) => setRocketReachKey(e.target.value)}
                    placeholder="rr_api_key_..."
                    className="w-full px-4 py-3 bg-slate-800 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition font-mono text-sm"
                  />

                  <div className="text-xs text-slate-400 space-y-1">
                    <p>Don't have a RocketReach account?</p>
                    <a
                      href="#"
                      className="text-cyan-400 hover:text-cyan-300 transition inline-block"
                    >
                      Sign up free →
                    </a>
                  </div>
                </div>

                {/* Instructions */}
                <div className="bg-slate-900/30 border border-slate-700/50 rounded-lg p-4 space-y-2">
                  <p className="text-xs font-semibold text-slate-300">How to get your API key:</p>
                  <ol className="text-xs text-slate-400 space-y-1 list-decimal list-inside">
                    <li>Log in to RocketReach</li>
                    <li>Go to Settings → API Keys</li>
                    <li>Create a new key</li>
                    <li>Paste it above</li>
                  </ol>
                </div>
              </div>

              {/* Navigation */}
              <div className="flex gap-3">
                <button
                  onClick={handleBack}
                  className="flex-1 py-3 border border-slate-700 hover:border-slate-600 text-white font-mono font-bold text-sm uppercase tracking-wider rounded-lg transition flex items-center justify-center gap-2"
                >
                  <ArrowLeft size={16} />
                  Back
                </button>
                <button
                  onClick={handleNext}
                  disabled={!rocketReachKey || loading}
                  className="flex-1 py-3 bg-cyan-500 hover:bg-cyan-600 disabled:opacity-50 text-black font-mono font-bold text-sm uppercase tracking-wider rounded-lg transition flex items-center justify-center gap-2 group"
                >
                  {loading ? (
                    <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin"></div>
                  ) : (
                    <>
                      Connect
                      <ArrowRight size={16} className="group-hover:translate-x-1 transition" />
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* COMPLETE STEP */}
          {step === "complete" && (
            <div className="animate-in fade-in duration-500 text-center space-y-12">
              <div className="space-y-6">
                <div className="flex justify-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-cyan-400 rounded-lg flex items-center justify-center">
                    <CheckCircle className="w-8 h-8 text-black" />
                  </div>
                </div>

                <div className="space-y-3">
                  <h2 className="text-4xl font-bold font-mono tracking-tighter">
                    All set!
                  </h2>
                  <p className="text-slate-400 font-sans text-lg">
                    You're ready to launch your first campaign. We'll create one to show you how it works.
                  </p>
                </div>
              </div>

              {/* Feature Highlights */}
              <div className="bg-slate-900/30 border border-slate-700/50 rounded-lg p-8 space-y-4">
                <p className="text-sm font-semibold text-slate-300 text-left">Next steps:</p>
                <ul className="text-sm text-slate-400 space-y-2 text-left">
                  <li className="flex gap-3">
                    <span className="text-cyan-400 font-bold">1.</span>
                    <span>Search contacts on RocketReach</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-cyan-400 font-bold">2.</span>
                    <span>Import into a campaign</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-cyan-400 font-bold">3.</span>
                    <span>AI writes personalized emails (you approve each one)</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-cyan-400 font-bold">4.</span>
                    <span>Send. Track replies. Qualify leads.</span>
                  </li>
                </ul>
              </div>

              {/* CTA */}
              <Link
                href="/dashboard"
                className="inline-block w-full py-4 bg-cyan-500 hover:bg-cyan-600 text-black font-mono font-bold uppercase tracking-wider rounded-lg transition flex items-center justify-center gap-2 group text-sm"
              >
                Go to Dashboard
                <ArrowRight size={16} className="group-hover:translate-x-1 transition" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
