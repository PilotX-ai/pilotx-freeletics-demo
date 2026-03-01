export interface PilotMetricCard {
  label: string;
  value: string;
  delta: string;
  trend: "up" | "down";
  sparkline: number[];
}

export interface ChartPoint {
  day: number;
  treatment: number;
  holdback: number;
}

export interface PilotPerformance {
  treatmentCount: number;
  treatmentLift: number;
  holdbackCount: number;
  dateRange: string;
  chartData: ChartPoint[];
}

export interface FunnelStep {
  label: string;
  value: string;
  percentage: number;
}

export interface PilotArtifact {
  kind: string;
  title: string;
  data: Record<string, unknown>;
}

export interface PilotData {
  id: string;
  name: string;
  status: "running" | "paused" | "stopped" | "completed";
  badge: string;
  badgeColor: "success" | "warning";
  metrics: PilotMetricCard[];
  performance: PilotPerformance;
  funnel: FunnelStep[];
  artifacts: PilotArtifact[];
}
