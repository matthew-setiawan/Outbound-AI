// ============ TYPE ALIASES (Backward compatible with frontend) ============

export type Channel = "email" | "whatsapp";
export type IntentLevel = "high" | "medium" | "low";
export type LeadStatus = "active" | "qualified" | "waiting" | "disqualified";
export type CampaignStatus = "draft" | "active" | "paused" | "completed";
export type NotificationType =
  | "pricing_ask"
  | "call_request"
  | "qualified"
  | "qualified_batch"
  | "reply_batch"
  | "reply_batch"
  | "integration_error";
export type MessageRole = "ai" | "lead" | "user";
export type SubscriptionTier = "starter" | "pro" | "enterprise";
export type IntegrationType = "rocketreach" | "email" | "whatsapp";
export type ContactSource = "rocketreach" | "manual" | "csv";
export type ContactStatus = "new" | "contacted" | "interested" | "qualified" | "rejected";
export type CampaignContactStatus = "pending" | "sent" | "opened" | "replied" | "qualified" | "bounced";
export type MessageDirection = "outbound" | "inbound";
export type MessageStatus = "draft" | "sent" | "opened" | "bounced";

// ============ DATABASE MODELS (from Supabase) ============

export interface User {
  id: string;
  email: string;
  full_name?: string;
  company?: string;
  subscription_tier: SubscriptionTier;
  created_at: string;
  updated_at: string;
}

export interface Integration {
  id: string;
  user_id: string;
  integration_type: IntegrationType;
  api_key: string;
  status: "connected" | "disconnected" | "error";
  last_tested_at?: string;
  metadata?: Record<string, any>;
  created_at: string;
  updated_at: string;
}

export interface Contact {
  id: string;
  user_id: string;
  email: string;
  first_name?: string;
  last_name?: string;
  company?: string;
  title?: string;
  phone?: string;
  linkedin_url?: string;
  source: ContactSource;
  rocket_reach_id?: string;
  status: ContactStatus;
  created_at: string;
  updated_at: string;
}

export interface Campaign {
  id: string;
  user_id: string;
  name: string;
  description?: string;
  channel: Channel;
  status: CampaignStatus;
  contact_count: number;
  sent_count: number;
  opened_count: number;
  replied_count: number;
  qualified_count: number;
  scheduled_at?: string;
  started_at?: string;
  completed_at?: string;
  metadata?: Record<string, any>;
  created_at: string;
  updated_at: string;

  // Frontend computed fields
  type?: string;
  sent?: number;
  opens?: number;
  openRate?: number;
  replies?: number;
  replyRate?: number;
  qualified?: number;
  qualificationRate?: number;
  score?: number;
  startDate?: string;
  leadIds?: string[];
}

export interface CampaignContact {
  id: string;
  campaign_id: string;
  contact_id: string;
  status: CampaignContactStatus;
  message_drafted: boolean;
  message_content?: string;
  message_sent_at?: string;
  first_reply_at?: string;
  qualified_at?: string;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface Message {
  id: string;
  campaign_contact_id: string;
  content: string;
  channel: Channel;
  direction: MessageDirection;
  status: MessageStatus;
  opened_at?: string;
  replied_at?: string;
  external_id?: string;
  created_at: string;

  // Frontend fields for backward compatibility
  conversationId?: string;
  role?: MessageRole;
  timestamp?: string;
  read?: boolean;
}

export interface Conversation {
  id: string;
  user_id: string;
  contact_id: string;
  messages: Message[];
  takenover?: boolean;
  created_at: string;

  // Backward compatible fields
  leadId?: string;
  campaignId?: string;
  status?: LeadStatus;
  updatedAt?: string;
}

export interface Notification {
  id: string;
  user_id: string;
  type: NotificationType;
  title: string;
  message: string;
  related_campaign_id?: string;
  related_contact_id?: string;
  read: boolean;
  created_at: string;

  // Backward compatible fields
  leadId?: string;
  campaignId?: string;
  count?: number;
  timestamp?: string;
}

// ============ MOCK TYPES (for demo/testing backward compatibility) ============

export interface Lead {
  id: string;
  name: string;
  company: string;
  role: string;
  email?: string;
  whatsapp?: string;
  channel: Channel;
  intent: IntentLevel;
  status: LeadStatus;
  campaignId: string;
  lastMessage: string;
  lastMessageTime: string;
  intentSignals: string[];
  createdAt: string;
  updatedAt: string;
}

// Analytics
export interface CampaignAnalytics {
  campaignId: string;
  sent: number;
  opened: number;
  replied: number;
  qualified: number;
  openRate: number;
  replyRate: number;
  qualificationRate: number;
  dailyMetrics: {
    date: string;
    sent: number;
    opens: number;
    replies: number;
    qualified: number;
  }[];
}

// ============ API RESPONSE ============

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
