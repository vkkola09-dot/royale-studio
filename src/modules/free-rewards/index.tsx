import { useEffect, useState } from "react";

import { useGame } from "@/hooks/use-game";
import { formatChips as fmt } from "@/lib/lobby-map";
import * as R from "./rules";

import { Row, useDay } from "@/components/lobby/activities";
import type { ModalProps } from "@/components/lobby/contracts";
export default function Section({ notify }: ModalProps) {
  const { record } = useGame();
  const { day, timer, videos } = useDay();
  const [busy, wait] = useState(false);
  useEffect(() => {
    if (!busy) return;
    const t = setTimeout(() => {
      const reward = R.freeChipReward(videos + 1);
      record("video" + day, videos + 1, reward);
      notify("+" + fmt(reward) + " chips");
      wait(false);
    }, 2000);
    return () => clearTimeout(t);
  }, [busy, videos, day, record]);
  return (
    <>
      <Row>
        {20 - videos} attempts left<strong>Reset in {timer}</strong>
      </Row>
      <div className="ice-grid five">
        {Array.from({ length: 20 }, (_, i) => (
          <div className="ice-item" key={i}>
            {i < videos ? "✓" : i + 1}
            <strong>{fmt(R.freeChipReward(i + 1))}</strong>
          </div>
        ))}
      </div>
      <button disabled={busy || videos >= 20} onClick={() => wait(true)}>
        {busy
          ? "Preview playing…"
          : videos >= 20
            ? "Completed"
            : "Watch demo · " + fmt(R.freeChipReward(videos + 1))}
      </button>
    </>
  );
}
