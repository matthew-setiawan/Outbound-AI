import { ArrowRight, CheckCircle, Zap, BarChart3, MessageCircle } from "lucide-react";
import Link from "next/link";

interface OnboardingProps {
  onComplete: () => void;
}

export function Onboarding({ onComplete }: OnboardingProps) {
  return (
    <div className="fixed inset-0 bg-gradient-to-b from-black via-blue-950/20 to-black flex items-center justify-center z-50 backdrop-blur">
      <div className="max-w-2xl mx-auto px-6 space-y-8 text-center">
        {/* Header */}
        <div className="space-y-4">
          <div className="flex justify-center">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-500 rounded-xl flex items-center justify-center">
              <Zap className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-white via-blue-200 to-gray-300 bg-clip-text text-transparent">
            Welcome to ATLAS
          </h1>
          <p className="text-xl text-gray-300">
            AI-powered outreach automation. Finally.
          </p>
        </div>

        {/* Features */}
        <div className="space-y-4 pt-8">
          <div className="flex items-start gap-4 text-left">
            <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold text-white mb-1">AI writes personalized emails</h3>
              <p className="text-gray-400">Natural, contextual messages that actually get replies</p>
            </div>
          </div>
          <div className="flex items-start gap-4 text-left">
            <MessageCircle className="w-6 h-6 text-blue-400 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold text-white mb-1">Manage all conversations</h3>
              <p className="text-gray-400">Email and WhatsApp in one unified inbox</p>
            </div>
          </div>
          <div className="flex items-start gap-4 text-left">
            <BarChart3 className="w-6 h-6 text-purple-400 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold text-white mb-1">See what's working</h3>
              <p className="text-gray-400">Real-time analytics on open rates, replies, and qualified leads</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="pt-8 space-y-4">
          <button
            onClick={onComplete}
            className="w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white px-8 py-4 rounded-lg font-bold text-lg transition shadow-xl hover:shadow-2xl flex items-center justify-center gap-2"
          >
            Enter Dashboard <ArrowRight size={20} />
          </button>
          <p className="text-sm text-gray-400">
            14-day free trial. No credit card required.
          </p>
        </div>
      </div>
    </div>
  );
}
