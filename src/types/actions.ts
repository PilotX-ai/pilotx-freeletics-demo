export type ActionStatus = "scheduled" | "sent" | "draft" | "cancelled";
export type ActionChannel = "email" | "in-app" | "push" | "sms";
export type ActionPriority = "low" | "medium" | "high";

export interface ActionData {
  id: string;
  title: string;
  description: string;
  body: string;
  status: ActionStatus;
  channel: ActionChannel;
  priority: ActionPriority;
  pilotId: string;
  pilotName: string;
  targetSegment: { id: string; name: string; userCount: number };
  from: { name: string; email: string };
  to: { name: string; email: string };
  createdAt: string;
  starred: boolean;
  unread: boolean;
  delivery?: {
    sent: number;
    opened: number;
    clicked: number;
    converted: number;
  };
  aiReasoning: string;
  aiConfidence: number;
  customerContext: {
    ltv: number;
    engagementScore: number;
    engagementTrend: "up" | "down" | "flat";
    segments: string[];
    lastSeen: string;
    accountAge: string;
  };
}

export interface ActionFilter {
  type: "pilot" | "status" | "channel";
  value: string;
}
