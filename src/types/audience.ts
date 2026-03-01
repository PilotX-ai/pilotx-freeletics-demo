export interface SegmentData {
  id: string;
  name: string;
  description: string;
  userCount: number;
  growth: {
    percentage: number;
    trend: "up" | "down" | "flat";
  };
  isBuiltIn: boolean;
  expression?: string;
  pilots: { name: string; status: "running" | "paused" }[];
  /** ~14 data points for the membership trend mini chart */
  trendData: number[];
}

export interface ContactRow {
  id: string;
  name: string;
  email: string;
  ltv: number;
  engagementScore: number;
  engagementTrend: "up" | "down" | "flat";
  lastSeen: string;
  segments: string[];
  activePilots: string[];
}

export interface AudienceHealthMetric {
  label: string;
  value: string;
  delta: string;
  trend: "up" | "down" | "flat";
}
