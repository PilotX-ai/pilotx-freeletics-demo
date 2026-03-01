import type { SegmentData, ContactRow, AudienceHealthMetric } from "../types/audience";

export const SEGMENTS: Record<string, SegmentData> = {
  "all-users": {
    id: "all-users",
    name: "All Users",
    description: "Every user in your workspace across all segments",
    userCount: 45200,
    growth: { percentage: 5, trend: "up" },
    isBuiltIn: true,
    pilots: [
      { name: "Upsell Premium Features", status: "running" },
      { name: "Win-back Dormant Users", status: "paused" },
      { name: "Onboarding Activation", status: "running" },
    ],
    trendData: [38200, 39100, 39800, 40300, 40900, 41200, 41800, 42500, 42900, 43400, 43800, 44300, 44700, 45200],
  },
  "high-value-churn-risk": {
    id: "high-value-churn-risk",
    name: "High-Value Churn Risk",
    description: "Users with LTV > $200 showing declining engagement in the last 14 days",
    userCount: 2340,
    growth: { percentage: 12, trend: "up" },
    isBuiltIn: false,
    expression: "ltv > 200 AND engagement_trend = 'declining' AND days_since_active < 14",
    pilots: [
      { name: "Win-back Dormant Users", status: "paused" },
    ],
    trendData: [1800, 1850, 1920, 1980, 2010, 2050, 2080, 2120, 2150, 2180, 2220, 2260, 2300, 2340],
  },
  "power-users": {
    id: "power-users",
    name: "Power Users",
    description: "Users with 10+ sessions per week and engagement score above 85",
    userCount: 4800,
    growth: { percentage: 0, trend: "flat" },
    isBuiltIn: false,
    expression: "weekly_sessions >= 10 AND engagement_score > 85",
    pilots: [
      { name: "Upsell Premium Features", status: "running" },
    ],
    trendData: [4750, 4780, 4760, 4790, 4800, 4810, 4780, 4790, 4800, 4810, 4790, 4800, 4810, 4800],
  },
  "loyal-users": {
    id: "loyal-users",
    name: "Loyal Users",
    description: "Users active for 90+ days with at least 3 sessions per week",
    userCount: 18200,
    growth: { percentage: 3, trend: "up" },
    isBuiltIn: false,
    expression: "account_age_days >= 90 AND weekly_sessions >= 3",
    pilots: [
      { name: "Upsell Premium Features", status: "running" },
    ],
    trendData: [16800, 16950, 17100, 17200, 17350, 17500, 17600, 17750, 17850, 17950, 18000, 18050, 18100, 18200],
  },
  "new-signups": {
    id: "new-signups",
    name: "New Signups",
    description: "Users who joined in the last 7 days",
    userCount: 1240,
    growth: { percentage: 8, trend: "up" },
    isBuiltIn: false,
    expression: "account_age_days <= 7",
    pilots: [
      { name: "Onboarding Activation", status: "running" },
    ],
    trendData: [980, 1010, 1030, 1050, 1080, 1100, 1110, 1130, 1150, 1170, 1190, 1210, 1220, 1240],
  },
  dormant: {
    id: "dormant",
    name: "Dormant",
    description: "Users with no activity in the past 30 days",
    userCount: 3890,
    growth: { percentage: 2, trend: "down" },
    isBuiltIn: false,
    expression: "days_since_active > 30",
    pilots: [
      { name: "Win-back Dormant Users", status: "paused" },
    ],
    trendData: [4200, 4180, 4150, 4120, 4100, 4080, 4050, 4020, 3990, 3970, 3950, 3930, 3910, 3890],
  },
};

export const SEGMENT_ORDER = [
  "all-users",
  "high-value-churn-risk",
  "power-users",
  "loyal-users",
  "new-signups",
  "dormant",
];

export const CONTACTS: ContactRow[] = [
  { id: "c1", name: "Elena Marchetti", email: "elena.m@example.com", ltv: 342, engagementScore: 92, engagementTrend: "up", lastSeen: "2 hours ago", segments: ["all-users", "power-users", "loyal-users"], activePilots: ["Upsell Premium"] },
  { id: "c2", name: "James Okoro", email: "j.okoro@example.com", ltv: 128, engagementScore: 67, engagementTrend: "down", lastSeen: "1 day ago", segments: ["all-users", "loyal-users"], activePilots: [] },
  { id: "c3", name: "Aria Chen", email: "aria.chen@example.com", ltv: 510, engagementScore: 34, engagementTrend: "down", lastSeen: "12 days ago", segments: ["all-users", "high-value-churn-risk"], activePilots: ["Win-back Dormant"] },
  { id: "c4", name: "Marcus Reynolds", email: "m.reynolds@example.com", ltv: 89, engagementScore: 88, engagementTrend: "up", lastSeen: "3 hours ago", segments: ["all-users", "power-users", "new-signups"], activePilots: ["Onboarding Activation"] },
  { id: "c5", name: "Sofia Petrov", email: "s.petrov@example.com", ltv: 275, engagementScore: 15, engagementTrend: "down", lastSeen: "34 days ago", segments: ["all-users", "dormant", "high-value-churn-risk"], activePilots: ["Win-back Dormant"] },
  { id: "c6", name: "Kai Tanaka", email: "kai.t@example.com", ltv: 198, engagementScore: 91, engagementTrend: "up", lastSeen: "1 hour ago", segments: ["all-users", "power-users", "loyal-users"], activePilots: ["Upsell Premium"] },
  { id: "c7", name: "Leah Johnson", email: "leah.j@example.com", ltv: 45, engagementScore: 72, engagementTrend: "flat", lastSeen: "5 hours ago", segments: ["all-users", "new-signups"], activePilots: ["Onboarding Activation"] },
  { id: "c8", name: "Omar Al-Rashid", email: "omar.ar@example.com", ltv: 412, engagementScore: 42, engagementTrend: "down", lastSeen: "8 days ago", segments: ["all-users", "high-value-churn-risk", "loyal-users"], activePilots: ["Win-back Dormant"] },
  { id: "c9", name: "Priya Sharma", email: "priya.s@example.com", ltv: 156, engagementScore: 85, engagementTrend: "up", lastSeen: "30 mins ago", segments: ["all-users", "power-users"], activePilots: [] },
  { id: "c10", name: "Ethan Brooks", email: "e.brooks@example.com", ltv: 22, engagementScore: 58, engagementTrend: "flat", lastSeen: "2 days ago", segments: ["all-users", "new-signups"], activePilots: ["Onboarding Activation"] },
  { id: "c11", name: "Nina Volkov", email: "nina.v@example.com", ltv: 320, engagementScore: 8, engagementTrend: "down", lastSeen: "45 days ago", segments: ["all-users", "dormant"], activePilots: ["Win-back Dormant"] },
  { id: "c12", name: "David Park", email: "d.park@example.com", ltv: 187, engagementScore: 76, engagementTrend: "up", lastSeen: "6 hours ago", segments: ["all-users", "loyal-users"], activePilots: ["Upsell Premium"] },
];

export const AUDIENCE_HEALTH: AudienceHealthMetric[] = [
  { label: "Total Users", value: "45,200", delta: "+5.2%", trend: "up" },
  { label: "Active (30d)", value: "32,140", delta: "+3.1%", trend: "up" },
  { label: "At Risk", value: "2,340", delta: "+12%", trend: "up" },
  { label: "New This Week", value: "1,240", delta: "+8%", trend: "up" },
];
