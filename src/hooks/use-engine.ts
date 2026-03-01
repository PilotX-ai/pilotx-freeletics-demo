import { useCallback, useRef } from "react";
import { useThreadStore } from "../stores/thread-store";
import { useUIStore } from "../stores/ui-store";
import * as engine from "../mock/pilot-engine";
import type { StreamHandle } from "../mock/helpers";
import type { ChoiceOption } from "../types/engine-events";

export function useEngine() {
  const handleEvent = useThreadStore((s) => s.handleEngineEvent);
  const addUserMessage = useThreadStore((s) => s.addUserMessage);
  const setActiveRightTab = useUIStore((s) => s.setActiveRightTab);
  const setRightPanelOpen = useUIStore((s) => s.setRightPanelOpen);
  const closePreview = useUIStore((s) => s.closePreview);
  const handleRef = useRef<StreamHandle | null>(null);

  const onEvent = useCallback(handleEvent, [handleEvent]);

  /** User submitted initial goal from starter screen. */
  const startCreation = useCallback(
    async (goal: string) => {
      addUserMessage(goal);
      handleRef.current = await engine.start(goal, onEvent);
    },
    [addUserMessage, onEvent],
  );

  /** User sent a chat message (any phase). */
  const sendMessage = useCallback(
    async (text: string) => {
      addUserMessage(text);
      handleRef.current = await engine.respond(text, onEvent);
    },
    [addUserMessage, onEvent],
  );

  /** User clicked a choice button. */
  const selectChoice = useCallback(
    async (option: ChoiceOption, index: number) => {
      const store = useThreadStore.getState();
      store.selectChoice(index);

      // "edit" action only pre-fills the composer — don't call engine
      if (option.action === "edit") return;

      handleRef.current = await engine.selectChoice(option.label, onEvent);
    },
    [onEvent],
  );

  const startSimulation = useCallback(async () => {
    closePreview();
    setActiveRightTab("simulation");
    setRightPanelOpen(true);
    handleRef.current = await engine.simulate(onEvent);
  }, [onEvent, setActiveRightTab, setRightPanelOpen, closePreview]);

  const cancelSimulation = useCallback(() => {
    engine.cancel();
    useThreadStore.getState().cancelSimulation();
  }, []);

  const launchPilot = useCallback(async () => {
    handleRef.current = await engine.launch(onEvent);
  }, [onEvent]);

  return {
    startCreation,
    sendMessage,
    selectChoice,
    startSimulation,
    cancelSimulation,
    launchPilot,
  };
}
