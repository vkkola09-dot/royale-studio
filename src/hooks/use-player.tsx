import { useQuery, useQueryClient } from "@tanstack/react-query";
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

import type { FrameId } from "@/modules/frames/catalog";
import type { LanguageId, ToggleId } from "@/modules/settings/options";
export * from "@/modules/settings/options";
export { FRAMES, type FrameId } from "@/modules/frames/catalog";
type PlayerState = {
  language: LanguageId;
  toggles: Record<ToggleId, boolean>;
  frame: FrameId;
  motto: string;
};

const initial: PlayerState = {
  language: "en",
  toggles: {
    sounds: true,
    notifications: true,
    vibration: true,
    friendRequests: true,
    music: true,
  },
  frame: "gold",
  motto: "Here for the big bluffs.",
};

type PlayerContextValue = PlayerState & {
  setLanguage: (id: LanguageId) => void;
  setToggle: (id: ToggleId, on: boolean) => void;
  setFrame: (id: FrameId) => void;
  setMotto: (text: string) => void;
  reset: () => void;
};

const PlayerContext = createContext<PlayerContextValue | null>(null);

export function PlayerProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PlayerState>(initial);
  const setLanguage = useCallback(
    (language: LanguageId) => setState((s) => ({ ...s, language })),
    [],
  );
  const setToggle = useCallback(
    (id: ToggleId, on: boolean) => setState((s) => ({ ...s, toggles: { ...s.toggles, [id]: on } })),
    [],
  );
  const setFrame = useCallback((frame: FrameId) => setState((s) => ({ ...s, frame })), []);
  const setMotto = useCallback((motto: string) => setState((s) => ({ ...s, motto })), []);
  const reset = useCallback(() => setState(initial), []);
  const value = useMemo(
    () => ({ ...state, setLanguage, setToggle, setFrame, setMotto, reset }),
    [state, setLanguage, setToggle, setFrame, setMotto, reset],
  );
  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>;
}

export function usePlayer() {
  const value = useContext(PlayerContext);
  if (!value) throw new Error("usePlayer must be used inside PlayerProvider");
  return value;
}

/** One list of menu-screen data: loads once, then changes are kept for the session. */
export function useRealmData<T>(key: string, load: () => Promise<T>) {
  const client = useQueryClient();
  const query = useQuery({
    queryKey: ["realm", key],
    queryFn: load,
    staleTime: Infinity,
    gcTime: Infinity,
    retry: 1,
  });
  const update = useCallback(
    (change: (previous: T) => T) => {
      client.setQueryData<T>(["realm", key], (previous) =>
        previous === undefined ? previous : change(previous),
      );
    },
    [client, key],
  );
  return { ...query, update };
}
