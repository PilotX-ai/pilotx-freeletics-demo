export type SimulationPhase = "synthesis" | "planning" | "action" | "observation";

export interface Persona {
  name: string;
  avatar: string;
  description: string;
}

export interface SimulationEvent {
  id: string;
  phase: SimulationPhase;
  persona: Persona;
  content: string;
  timestamp: string;
  impact?: "positive" | "neutral" | "negative";
  metric?: string;
  metricDelta?: string;
}

export type SimulationStatus = "idle" | "running" | "paused" | "completed" | "cancelled";

export interface SimulationState {
  status: SimulationStatus;
  events: SimulationEvent[];
  progress: number; // 0..100
  currentPhase: SimulationPhase | null;
}
