// Mock Database - In-memory data store
// In production, this would be replaced with Supabase or another database

import { Lead, Campaign, Conversation, Notification, Message } from "./types";

// Mock Leads Data
export const mockLeads: Lead[] = [
  {
    id: "L001",
    name: "Sarah Chen",
    company: "Acme Corp",
    role: "VP of Growth",
    email: "sarah@acme.com",
    channel: "email",
    intent: "high",
    status: "qualified",
    campaignId: "C001",
    lastMessage: "Yes, I'd love to learn more about pricing",
    lastMessageTime: "2m ago",
    intentSignals: ["Asked about pricing", "Mentioned Q2 budget"],
    createdAt: "2024-03-10T09:00:00Z",
    updatedAt: "2024-03-14T14:30:00Z",
  },
  {
    id: "L002",
    name: "James Rodriguez",
    company: "TechFlow Inc",
    role: "CTO",
    email: "james@techflow.com",
    channel: "email",
    intent: "high",
    status: "qualified",
    campaignId: "C001",
    lastMessage: "When can we schedule a call?",
    lastMessageTime: "1h ago",
    intentSignals: ["Requested call", "Engaged in conversation"],
    createdAt: "2024-03-11T10:15:00Z",
    updatedAt: "2024-03-14T13:45:00Z",
  },
  {
    id: "L003",
    name: "Emma Wilson",
    company: "StartupXYZ",
    role: "Founder",
    email: "emma@startupxyz.com",
    channel: "whatsapp",
    intent: "medium",
    status: "active",
    campaignId: "C002",
    lastMessage: "That sounds interesting, tell me more",
    lastMessageTime: "4h ago",
    intentSignals: ["Showed interest", "Asked follow-up questions"],
    createdAt: "2024-03-12T08:30:00Z",
    updatedAt: "2024-03-14T10:20:00Z",
  },
  {
    id: "L004",
    name: "Marcus Kim",
    company: "Global Ventures",
    role: "CEO",
    email: "marcus@globalventures.com",
    channel: "email",
    intent: "high",
    status: "qualified",
    campaignId: "C001",
    lastMessage: "Our team loves this approach",
    lastMessageTime: "30m ago",
    intentSignals: ["Team engagement", "Positive sentiment"],
    createdAt: "2024-03-13T11:00:00Z",
    updatedAt: "2024-03-14T14:00:00Z",
  },
  {
    id: "L005",
    name: "Lisa Park",
    company: "DataStream",
    role: "Product Manager",
    email: "lisa@datastream.com",
    channel: "email",
    intent: "medium",
    status: "active",
    campaignId: "C001",
    lastMessage: "Interesting, but need to discuss with leadership",
    lastMessageTime: "2h ago",
    intentSignals: ["Internal review required"],
    createdAt: "2024-03-14T09:30:00Z",
    updatedAt: "2024-03-14T12:15:00Z",
  },
  {
    id: "L006",
    name: "David Zhang",
    company: "CloudSync",
    role: "Head of Operations",
    email: "david@cloudsync.com",
    channel: "whatsapp",
    intent: "low",
    status: "waiting",
    campaignId: "C002",
    lastMessage: "Not sure if this fits our needs",
    lastMessageTime: "1d ago",
    intentSignals: [],
    createdAt: "2024-03-10T14:00:00Z",
    updatedAt: "2024-03-13T16:30:00Z",
  },
  {
    id: "L007",
    name: "Rachel Adams",
    company: "Momentum Labs",
    role: "VP Sales",
    email: "rachel@momentumlabs.com",
    channel: "email",
    intent: "high",
    status: "qualified",
    campaignId: "C003",
    lastMessage: "Definitely interested in a demo",
    lastMessageTime: "3h ago",
    intentSignals: ["Requested demo", "Mentioned timeline"],
    createdAt: "2024-03-12T13:45:00Z",
    updatedAt: "2024-03-14T11:30:00Z",
  },
  {
    id: "L008",
    name: "Tom Hughes",
    company: "NextGen AI",
    role: "Founder",
    email: "tom@nextgenai.com",
    channel: "email",
    intent: "medium",
    status: "active",
    campaignId: "C003",
    lastMessage: "Could you send more details?",
    lastMessageTime: "5h ago",
    intentSignals: ["Requested information"],
    createdAt: "2024-03-11T15:20:00Z",
    updatedAt: "2024-03-14T09:45:00Z",
  },
  {
    id: "L009",
    name: "Natalie Scott",
    company: "VenturePlus",
    role: "Investment Director",
    email: "natalie@ventureplus.com",
    channel: "whatsapp",
    intent: "high",
    status: "qualified",
    campaignId: "C002",
    lastMessage: "Perfect timing, we were just looking for this",
    lastMessageTime: "15m ago",
    intentSignals: ["Perfect fit", "Immediate need"],
    createdAt: "2024-03-13T10:00:00Z",
    updatedAt: "2024-03-14T14:45:00Z",
  },
  {
    id: "L010",
    name: "Alex Turner",
    company: "TechHub Co",
    role: "Director of Growth",
    email: "alex@techhub.com",
    channel: "email",
    intent: "low",
    status: "disqualified",
    campaignId: "C001",
    lastMessage: "Not a good fit for us right now",
    lastMessageTime: "2d ago",
    intentSignals: [],
    createdAt: "2024-03-09T12:00:00Z",
    updatedAt: "2024-03-12T10:30:00Z",
  },
];

// Mock Campaigns Data
export const mockCampaigns: Campaign[] = [
  {
    id: "C001",
    name: "SaaS Q2 Expansion",
    description: "Targeting mid-market SaaS companies for Q2 outreach",
    status: "active",
    type: "Cold Email",
    sent: 486,
    opens: 207,
    openRate: 42.6,
    replies: 89,
    replyRate: 18.3,
    qualified: 12,
    score: 94,
    startDate: "Mar 15",
    leadIds: ["L001", "L002", "L004", "L005", "L010"],
    createdAt: "2024-03-15T08:00:00Z",
    updatedAt: "2024-03-14T18:00:00Z",
  },
  {
    id: "C002",
    name: "Enterprise Targeting",
    description: "Direct outreach to enterprise decision makers",
    status: "active",
    type: "WhatsApp + Email",
    sent: 124,
    opens: 58,
    openRate: 46.8,
    replies: 34,
    replyRate: 27.4,
    qualified: 8,
    score: 92,
    startDate: "Mar 18",
    leadIds: ["L003", "L006", "L009"],
    createdAt: "2024-03-18T10:30:00Z",
    updatedAt: "2024-03-14T16:45:00Z",
  },
  {
    id: "C003",
    name: "Startup Founder Outreach",
    description: "Connecting with early-stage founders and CTOs",
    status: "active",
    type: "Email",
    sent: 215,
    opens: 89,
    openRate: 41.4,
    replies: 32,
    replyRate: 14.9,
    qualified: 5,
    score: 78,
    startDate: "Mar 20",
    leadIds: ["L007", "L008"],
    createdAt: "2024-03-20T09:15:00Z",
    updatedAt: "2024-03-14T17:30:00Z",
  },
  {
    id: "C004",
    name: "Agency Partners",
    description: "Building partnerships with digital agencies",
    status: "paused",
    type: "Email",
    sent: 87,
    opens: 31,
    openRate: 35.6,
    replies: 8,
    replyRate: 9.2,
    qualified: 2,
    score: 45,
    startDate: "Mar 10",
    leadIds: [],
    createdAt: "2024-03-10T14:00:00Z",
    updatedAt: "2024-03-14T15:20:00Z",
  },
];

// Mock Conversations Data
export const mockConversations: Conversation[] = [
  {
    id: "CONV001",
    leadId: "L001",
    campaignId: "C001",
    status: "qualified",
    messages: [
      {
        id: "M1",
        conversationId: "CONV001",
        role: "ai",
        content:
          "Hi Sarah, I came across Acme Corp and your work in growth caught my attention. We help companies like yours automate B2B outreach and scale conversations. Curious if this is something worth exploring?",
        timestamp: "2024-03-13T09:00:00Z",
        read: true,
      },
      {
        id: "M2",
        conversationId: "CONV001",
        role: "lead",
        content: "Thanks for reaching out. What exactly do you offer?",
        timestamp: "2024-03-13T11:30:00Z",
        read: true,
      },
      {
        id: "M3",
        conversationId: "CONV001",
        role: "ai",
        content:
          "Great question! We provide an AI assistant that manages your outreach pipeline—from initial contact to qualification. It sends personalized emails, follows up automatically, and only involves you when there's a real opportunity.",
        timestamp: "2024-03-13T11:45:00Z",
        read: true,
      },
      {
        id: "M4",
        conversationId: "CONV001",
        role: "lead",
        content: "That sounds useful. What's the pricing like?",
        timestamp: "2024-03-14T08:00:00Z",
        read: true,
        intentSignals: ["pricing_ask"],
      },
      {
        id: "M5",
        conversationId: "CONV001",
        role: "ai",
        content:
          "Our pricing is based on volume and features. We have three tiers: Starter ($99/mo for 100 contacts), Pro ($299/mo for unlimited), and Enterprise (custom). Most teams start with Pro. Want me to send over a comparison?",
        timestamp: "2024-03-14T08:15:00Z",
        read: true,
      },
      {
        id: "M6",
        conversationId: "CONV001",
        role: "lead",
        content: "Yes, I'd love to learn more about pricing",
        timestamp: "2024-03-14T14:30:00Z",
        read: false,
      },
    ],
    createdAt: "2024-03-13T09:00:00Z",
    updatedAt: "2024-03-14T14:30:00Z",
  },
  {
    id: "CONV002",
    leadId: "L002",
    campaignId: "C001",
    status: "qualified",
    messages: [
      {
        id: "M1",
        conversationId: "CONV002",
        role: "ai",
        content:
          "Hi James, saw that you're CTO at TechFlow. We help technical teams like yours scale outreach without the manual work. Worth a quick chat?",
        timestamp: "2024-03-13T10:00:00Z",
        read: true,
      },
      {
        id: "M2",
        conversationId: "CONV002",
        role: "lead",
        content: "Possibly. What's your solution?",
        timestamp: "2024-03-13T14:00:00Z",
        read: true,
      },
      {
        id: "M3",
        conversationId: "CONV002",
        role: "ai",
        content:
          "We automate the entire outreach process—from lead sourcing to follow-ups to qualification. The AI handles everything until there's a real opportunity, then you take over.",
        timestamp: "2024-03-13T14:15:00Z",
        read: true,
      },
      {
        id: "M4",
        conversationId: "CONV002",
        role: "lead",
        content: "When can we schedule a call?",
        timestamp: "2024-03-14T13:45:00Z",
        read: true,
        intentSignals: ["call_request"],
      },
    ],
    createdAt: "2024-03-13T10:00:00Z",
    updatedAt: "2024-03-14T13:45:00Z",
  },
  {
    id: "CONV003",
    leadId: "L003",
    campaignId: "C002",
    status: "active",
    messages: [
      {
        id: "M1",
        conversationId: "CONV003",
        role: "ai",
        content:
          "Hi Emma! Congrats on the launch of StartupXYZ. We specialize in helping early-stage startups scale their B2B outreach. Thought you might be interested?",
        timestamp: "2024-03-12T10:00:00Z",
        read: true,
      },
      {
        id: "M2",
        conversationId: "CONV003",
        role: "lead",
        content: "That sounds interesting, tell me more",
        timestamp: "2024-03-12T15:30:00Z",
        read: true,
      },
      {
        id: "M3",
        conversationId: "CONV003",
        role: "ai",
        content:
          "Perfect! We use AI to automate your entire outreach—it finds prospects, sends personalized messages, follows up, and qualifies leads. You only get involved for real deals.",
        timestamp: "2024-03-12T16:00:00Z",
        read: true,
      },
    ],
    createdAt: "2024-03-12T10:00:00Z",
    updatedAt: "2024-03-14T10:20:00Z",
  },
];

// Mock Notifications Data
export const mockNotifications: Notification[] = [
  {
    id: "N1",
    type: "pricing_ask",
    leadId: "L001",
    message: "Sarah Chen asked about pricing",
    timestamp: "2024-03-14T14:30:00Z",
    read: false,
  },
  {
    id: "N2",
    type: "call_request",
    leadId: "L002",
    message: "James Rodriguez wants to schedule a call",
    timestamp: "2024-03-14T13:45:00Z",
    read: false,
  },
  {
    id: "N3",
    type: "qualified_batch",
    count: 2,
    message: "2 new leads qualified in SaaS Q2 campaign",
    timestamp: "2024-03-14T12:00:00Z",
    read: false,
  },
  {
    id: "N4",
    type: "qualified",
    leadId: "L007",
    message: "Rachel Adams is now qualified — high intent",
    timestamp: "2024-03-14T11:30:00Z",
    read: true,
  },
  {
    id: "N5",
    type: "reply_batch",
    count: 3,
    message: "3 leads replied in Enterprise Targeting campaign",
    timestamp: "2024-03-14T10:00:00Z",
    read: true,
  },
  {
    id: "N6",
    type: "qualified",
    leadId: "L009",
    message: "Natalie Scott is now qualified — perfect timing match",
    timestamp: "2024-03-14T14:45:00Z",
    read: false,
  },
];

// In-memory database (replace with real DB in production)
export interface Database {
  leads: Lead[];
  campaigns: Campaign[];
  conversations: Conversation[];
  notifications: Notification[];
}

export const db: Database = {
  leads: mockLeads,
  campaigns: mockCampaigns,
  conversations: mockConversations,
  notifications: mockNotifications,
};

// Helper functions
export function getLead(id: string): Lead | undefined {
  return db.leads.find((l) => l.id === id);
}

export function getCampaign(id: string): Campaign | undefined {
  return db.campaigns.find((c) => c.id === id);
}

export function getConversation(leadId: string): Conversation | undefined {
  return db.conversations.find((c) => c.leadId === leadId);
}

export function getNotifications(read?: boolean): Notification[] {
  if (read === undefined) return db.notifications;
  return db.notifications.filter((n) => n.read === read);
}

export function getCampaignLeads(campaignId: string): Lead[] {
  return db.leads.filter((l) => l.campaignId === campaignId);
}

export function getQualifiedLeads(): Lead[] {
  return db.leads.filter((l) => l.status === "qualified");
}

export function updateNotificationRead(id: string): void {
  const notif = db.notifications.find((n) => n.id === id);
  if (notif) notif.read = true;
}

export function updateCampaignStatus(
  campaignId: string,
  status: "active" | "paused" | "completed"
): void {
  const campaign = db.campaigns.find((c) => c.id === campaignId);
  if (campaign) {
    campaign.status = status;
    campaign.updatedAt = new Date().toISOString();
  }
}
