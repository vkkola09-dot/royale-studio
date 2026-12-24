import { useEffect, useState, type ReactNode } from "react";

import { useGame } from "@/hooks/use-game";
import * as R from "@/lib/rewards";

export function useClock() {
  const [now, set] = useState(Date.now);
  useEffect(() => {
    const t = setInterval(() => set(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  return now;
}
export function Tabs({
  items,
  tab,
  set,
}: {
  items: string[];
  tab: number;
  set: (i: number) => void;
}) {
  return (
    <div className="g-tabs">
      {items.map((t, i) => (
        <button key={t} className="g-tab" aria-selected={tab === i} onClick={() => set(i)}>
          {t}
        </button>
      ))}
    </div>
  );
}
export function Row({ children }: { children: ReactNode }) {
  return <div className="ice-row">{children}</div>;
}
export function useDay() {
  const { records: r, record } = useGame();
  const now = useClock(),
    date = new Date(now);
  const day = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000);
  useEffect(() => {
    if (!r["start"]) record("start", day);
  }, [day, r["start"], record]);
  return { now, day, timer: R.formatCountdown(R.msToMidnight(now)), videos: r["video" + day] || 0 };
}
