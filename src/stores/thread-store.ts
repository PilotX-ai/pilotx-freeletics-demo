import { create } from "zustand";
import type { ThreadMessage, ChoicePrompt, AgentStatus, MessageGroup } from "../types/thread";
import type { ArtifactCard, ArtifactKind } from "../types/artifacts";
import type { SimulationState, SimulationEvent } from "../types/simulation";
import type { EngineEvent } from "../types/engine-events";
import { newId, isoNow } from "../lib/utils";

interface ThreadState {
  messages: ThreadMessage[];
  artifacts: Map<ArtifactKind, ArtifactCard>;
  simulation: SimulationState;
  agentStatus: AgentStatus;
  streamingText: string;
  activeChoice: ChoicePrompt | null;
  composerPrefill: string | null;
  launched: boolean;
  currentGroupId: string | null;

  // Computed
  getMessageGroups: () => MessageGroup[];
  getArtifactList: () => ArtifactCard[];

  // Actions
  handleEngineEvent: (event: EngineEvent) => void;
  addUserMessage: (content: string) => void;
  selectChoice: (optionIndex: number) => void;
  setComposerPrefill: (text: string | null) => void;
  cancelSimulation: () => void;
  reset: () => void;
}

const initialSimulation: SimulationState = {
  status: "idle",
  events: [],
  progress: 0,
  currentPhase: null,
};

export const useThreadStore = create<ThreadState>((set, get) => ({
  messages: [],
  artifacts: new Map(),
  simulation: { ...initialSimulation },
  agentStatus: "idle",
  streamingText: "",
  activeChoice: null,
  composerPrefill: null,
  launched: false,
  currentGroupId: null,

  getMessageGroups: () => {
    const { messages } = get();
    const groups: MessageGroup[] = [];
    let currentGroup: MessageGroup | null = null;

    for (const msg of messages) {
      const groupRole = msg.role === "user" ? "user" : "assistant";
      const groupId = msg.groupId ?? msg.id;

      if (!currentGroup || currentGroup.role !== groupRole || (groupRole === "user" && currentGroup.id !== groupId)) {
        currentGroup = { id: groupId, role: groupRole, messages: [] };
        groups.push(currentGroup);
      }
      currentGroup.messages.push(msg);
    }
    return groups;
  },

  getArtifactList: () => {
    const { artifacts } = get();
    return Array.from(artifacts.values());
  },

  addUserMessage: (content) => {
    const msg: ThreadMessage = {
      id: newId(),
      role: "user",
      content,
      timestamp: isoNow(),
    };
    set((s) => ({
      messages: [...s.messages, msg],
      currentGroupId: null,
    }));
  },

  selectChoice: (optionIndex) => {
    const { activeChoice } = get();
    if (!activeChoice) return;
    const option = activeChoice.options[optionIndex];
    if (!option) return;

    if (option.action === "edit") {
      // Pre-fill composer, don't send message
      set({
        activeChoice: null,
        composerPrefill: option.prefill ?? option.label,
      });
    } else {
      // accept / reply — send label as user message
      get().addUserMessage(option.label);
      set({ activeChoice: null });
    }
  },

  setComposerPrefill: (text) => set({ composerPrefill: text }),

  cancelSimulation: () => {
    set((s) => ({
      simulation: { ...s.simulation, status: "cancelled", currentPhase: null },
    }));
  },

  reset: () => {
    set({
      messages: [],
      artifacts: new Map(),
      simulation: { ...initialSimulation },
      agentStatus: "idle",
      streamingText: "",
      activeChoice: null,
      composerPrefill: null,
      launched: false,
      currentGroupId: null,
    });
  },

  handleEngineEvent: (event: EngineEvent) => {
    const state = get();

    switch (event.type) {
      case "THINKING_START":
        set({ agentStatus: "thinking" });
        break;

      case "THINKING_DONE":
        set({ agentStatus: "idle" });
        break;

      case "TEXT_DELTA": {
        const groupId = state.currentGroupId ?? newId();
        set((s) => ({
          agentStatus: "streaming",
          streamingText: s.streamingText + event.text,
          currentGroupId: groupId,
        }));
        break;
      }

      case "TEXT_DONE": {
        const text = state.streamingText;
        if (text) {
          const msg: ThreadMessage = {
            id: newId(),
            role: "assistant",
            content: text,
            timestamp: isoNow(),
            groupId: state.currentGroupId ?? undefined,
          };
          set((s) => ({
            messages: [...s.messages, msg],
            streamingText: "",
            agentStatus: "idle",
          }));
        } else {
          set({ agentStatus: "idle" });
        }
        break;
      }

      case "TOOL_CALL_START": {
        const groupId = state.currentGroupId ?? newId();
        const msg: ThreadMessage = {
          id: newId(),
          role: "tool",
          content: "",
          timestamp: isoNow(),
          toolName: event.toolName,
          toolArgs: event.args,
          groupId,
        };
        set((s) => ({
          messages: [...s.messages, msg],
          agentStatus: "tool_calling",
          currentGroupId: groupId,
        }));
        break;
      }

      case "TOOL_CALL_RESULT": {
        set((s) => {
          const msgs = [...s.messages];
          for (let i = msgs.length - 1; i >= 0; i--) {
            if (msgs[i]!.role === "tool" && msgs[i]!.toolName === event.toolName && !msgs[i]!.toolResult) {
              msgs[i] = { ...msgs[i]!, toolResult: event.result };
              break;
            }
          }
          return { messages: msgs, agentStatus: "streaming" };
        });
        break;
      }

      case "ARTIFACT": {
        const groupId = state.currentGroupId ?? newId();
        const card: ArtifactCard = {
          kind: event.kind,
          title: event.title,
          data: event.data,
          createdAt: isoNow(),
          updatedAt: isoNow(),
        };
        const notice: ThreadMessage = {
          id: newId(),
          role: "status",
          content: `Created: ${event.title}`,
          timestamp: isoNow(),
          artifactKind: event.kind,
          statusType: "info",
          groupId,
        };
        set((s) => {
          const arts = new Map(s.artifacts);
          arts.set(event.kind, card);
          return {
            artifacts: arts,
            messages: [...s.messages, notice],
            currentGroupId: groupId,
          };
        });
        break;
      }

      case "ARTIFACT_UPDATE": {
        set((s) => {
          const arts = new Map(s.artifacts);
          const existing = arts.get(event.kind);
          if (existing) {
            arts.set(event.kind, {
              ...existing,
              data: { ...existing.data, ...event.data },
              updatedAt: isoNow(),
            });
          }
          return { artifacts: arts };
        });
        break;
      }

      case "CHOICE_PROMPT":
        set({
          activeChoice: { id: event.id, question: event.question, options: event.options },
          agentStatus: "idle",
        });
        break;

      case "STATUS": {
        const groupId = state.currentGroupId ?? newId();
        const msg: ThreadMessage = {
          id: newId(),
          role: "status",
          content: event.message,
          timestamp: isoNow(),
          statusType: event.statusType ?? "info",
          groupId,
        };
        set((s) => ({
          messages: [...s.messages, msg],
          currentGroupId: groupId,
        }));
        break;
      }

      case "SIM_START":
        set({
          simulation: { status: "running", events: [], progress: 0, currentPhase: "synthesis" },
        });
        break;

      case "SIM_EVENT": {
        const simEvent: SimulationEvent = {
          id: newId(),
          phase: event.phase,
          persona: event.persona,
          content: event.content,
          timestamp: isoNow(),
          impact: event.impact,
          metric: event.metric,
          metricDelta: event.metricDelta,
        };
        set((s) => ({
          simulation: {
            ...s.simulation,
            events: [...s.simulation.events, simEvent],
          },
        }));
        break;
      }

      case "SIM_PROGRESS":
        set((s) => ({
          simulation: {
            ...s.simulation,
            progress: event.progress,
            currentPhase: event.phase,
          },
        }));
        break;

      case "SIM_DONE":
        set((s) => ({
          simulation: { ...s.simulation, status: "completed", progress: 100, currentPhase: null },
        }));
        break;

      case "SIM_CANCELLED":
        set((s) => ({
          simulation: { ...s.simulation, status: "cancelled", currentPhase: null },
        }));
        break;

      case "LAUNCHED":
        set({ launched: true });
        break;

      case "DONE":
        set({ agentStatus: "idle", currentGroupId: null });
        break;
    }
  },
}));
