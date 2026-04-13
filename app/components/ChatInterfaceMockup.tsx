'use client';

import { useEffect, useState } from 'react';

interface ChatMessage {
  type: 'user' | 'ai' | 'match';
  content: string;
  delay: number;
  isMatching?: boolean;
  matchData?: {
    name: string;
    title: string;
    company: string;
    avatar: string;
    response?: string;
  };
}

export default function ChatInterfaceMockup() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [activeMatchIndex, setActiveMatchIndex] = useState<number | null>(null);

  const chatFlow: ChatMessage[] = [
    {
      type: 'user',
      content: 'Find me acquisition targets in SaaS with $5-50M ARR',
      delay: 0,
    },
    {
      type: 'ai',
      content: 'Perfect! I\'ll search for qualified targets. Let me ask a few clarifying questions first:',
      delay: 800,
    },
    {
      type: 'ai',
      content: 'What industries are you focusing on? (e.g., Fintech, MarTech, HR Tech)',
      delay: 1600,
    },
    {
      type: 'user',
      content: 'MarTech and Fintech preferably',
      delay: 3000,
    },
    {
      type: 'ai',
      content: 'Great! Geographic focus? Any preference on founder background?',
      delay: 3800,
    },
    {
      type: 'user',
      content: 'US-based, prefer technical founders',
      delay: 5200,
    },
    {
      type: 'ai',
      content: '✓ Searching for qualified targets matching your criteria...',
      delay: 6000,
    },
    {
      type: 'match',
      content: 'Found 8 qualified targets. Reaching out via email & WhatsApp...',
      delay: 7200,
      isMatching: true,
      matchData: {
        name: 'Sarah Chen',
        title: 'Founder & CEO',
        company: 'FinFlow',
        avatar: '👩‍💼',
      },
    },
    {
      type: 'match',
      content: 'Sarah responded! Available for a call?',
      delay: 10000,
      matchData: {
        name: 'Sarah Chen',
        title: 'Founder & CEO',
        company: 'FinFlow',
        avatar: '👩‍💼',
        response: 'Yes! Happy to chat about potential partnership.',
      },
    },
    {
      type: 'ai',
      content: 'Sarah is interested. Are you available for a 30-min call? She suggests $0 (just interested in exploring).',
      delay: 11200,
    },
    {
      type: 'user',
      content: 'Perfect! What time works?',
      delay: 12600,
    },
    {
      type: 'ai',
      content: '📅 Call booked for Tuesday at 2:00 PM. Calendar link sent. Sarah will join the Zoom.',
      delay: 13400,
    },
  ];

  useEffect(() => {
    chatFlow.forEach((msg, idx) => {
      setTimeout(() => {
        setMessages((prev) => [...prev, msg]);
        if (msg.isMatching && msg.matchData) {
          setActiveMatchIndex(idx);
        }
      }, msg.delay);
    });
  }, []);

  return (
    <div className="w-full max-w-2xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#faf9f7] to-white px-6 py-4 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#00a896] rounded-full flex items-center justify-center text-white font-semibold">
              A
            </div>
            <div>
              <p className="font-semibold text-gray-900 font-serif">ATLAS</p>
              <p className="text-xs text-gray-500">Always online</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="w-3 h-3 rounded-full bg-gray-300 hover:bg-gray-400 transition"></button>
            <button className="w-3 h-3 rounded-full bg-gray-300 hover:bg-gray-400 transition"></button>
            <button className="w-3 h-3 rounded-full bg-gray-300 hover:bg-gray-400 transition"></button>
          </div>
        </div>
      </div>

      {/* Chat Container */}
      <div className="h-96 overflow-y-auto px-6 py-6 space-y-4 bg-[#faf9f7]">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'} animate-fade-up`}>
            <div className={`max-w-xs ${msg.type === 'user' ? 'bg-gray-900 text-white' : 'bg-white border border-gray-200 text-gray-900'} rounded-lg px-4 py-3 text-sm leading-relaxed`}>
              {msg.type === 'match' && msg.matchData ? (
                <div className="space-y-3">
                  <p className="text-gray-600">{msg.content}</p>
                  <div className="bg-[#e6faf7] border border-[#00a896] rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-2xl">{msg.matchData.avatar}</span>
                      <div>
                        <p className="font-semibold text-gray-900">{msg.matchData.name}</p>
                        <p className="text-xs text-gray-600">{msg.matchData.title} at {msg.matchData.company}</p>
                      </div>
                    </div>
                    {msg.matchData.response && (
                      <p className="text-xs text-[#00a896] italic mt-2">"{msg.matchData.response}"</p>
                    )}
                  </div>
                </div>
              ) : (
                <p>{msg.content}</p>
              )}
            </div>
          </div>
        ))}

        {/* Typing indicator */}
        {messages.length > 0 && messages.length < chatFlow.length && (
          <div className="flex justify-start">
            <div className="bg-white border border-gray-200 rounded-lg px-4 py-3">
              <div className="flex gap-2">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="bg-white px-6 py-4 border-t border-gray-100">
        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Ask ATLAS to find anyone..."
            disabled
            className="flex-1 bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-500 placeholder-gray-400 disabled:opacity-50"
          />
          <button className="bg-[#00a896] hover:bg-[#008b7e] transition text-white rounded-lg px-4 py-3 font-medium disabled:opacity-50" disabled>
            Send
          </button>
        </div>
      </div>

      {/* Status Bar */}
      <div className="bg-gradient-to-r from-[#e6faf7] to-white px-6 py-3 border-t border-[#00a896]/20">
        <p className="text-xs text-[#00a896] font-medium">
          {messages.length >= 13 ? '✓ Call booked with Sarah Chen' : messages.length >= 8 ? '⏳ Finding matches...' : 'Chatting with ATLAS...'}
        </p>
      </div>
    </div>
  );
}
