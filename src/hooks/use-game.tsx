import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

/** What the lobby artwork shows before the player does anything. */
export const START_COINS = 466_000;
export const START_DIAMONDS = 1105;

type GameState = {
  playerName: string;
  avatar: number | null;
  coins: number;
  diamonds: number;
  records: Record<string, number>;
  claimed: ReadonlySet<string>;
};

type GameContextValue = GameState & {
  record: (key: string, value: number, coins?: number, gems?: number) => void;
  signIn: (name: string) => void;
  signOut: () => void;
  setAvatar: (index: number) => void;
  addCoins: (amount: number) => void;
  /** Marks a one-off reward as taken; returns false when it already was. */
  claim: (key: string, coins: number) => boolean;
};

const initial: GameState = {
  playerName: "Guest",
  avatar: null,
  coins: START_COINS,
  diamonds: START_DIAMONDS,
  records: {},
  claimed: new Set(),
};

const GameContext = createContext<GameContextValue | null>(null);

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<GameState>(initial);

  const record = useCallback(
    (key: string, value: number, coins = 0, gems = 0) =>
      setState((s) => {
        if (s.records[key] === value || s.diamonds + gems < 0) return s;
        return {
          ...s,
          records: { ...s.records, [key]: value },
          coins: s.coins + coins,
          diamonds: s.diamonds + gems,
        };
      }),
    [],
  );
  const signIn = useCallback((name: string) => {
    setState((s) => ({ ...s, playerName: name.trim() || "Guest" }));
  }, []);
  const signOut = useCallback(() => setState(initial), []);
  const setAvatar = useCallback((index: number) => {
    setState((s) => ({ ...s, avatar: index }));
  }, []);
  const addCoins = useCallback((amount: number) => {
    setState((s) => ({ ...s, coins: s.coins + amount }));
  }, []);
  const claim = useCallback(
    (key: string, coins: number) => {
      if (state.claimed.has(key)) return false;
      setState((s) => ({
        ...s,
        coins: s.coins + coins,
        claimed: new Set(s.claimed).add(key),
      }));
      return true;
    },
    [state.claimed],
  );

  const value = useMemo(
    () => ({ ...state, record, signIn, signOut, setAvatar, addCoins, claim }),
    [state, record, signIn, signOut, setAvatar, addCoins, claim],
  );
  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame() {
  const value = useContext(GameContext);
  if (!value) throw new Error("useGame must be used inside GameProvider");
  return value;
}
