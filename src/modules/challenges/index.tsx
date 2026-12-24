import { Treasure } from "@/components/lobby/Court";

import { useGame } from "@/hooks/use-game";
import { formatChips as fmt } from "@/lib/lobby-map";
import * as R from "./rules";

import { Row, useDay } from "@/components/lobby/activities";
import type { ModalProps } from "@/components/lobby/contracts";
export default function Section({ notify, open }: ModalProps) {
  const { records: r, record, diamonds } = useGame();
  const { day, timer, videos } = useDay();
  const done = R.TASKS.every((t) => r[t.id + day]);
  return (
    <>
      <Row>
        Daily reset in {timer}
        <button
          onClick={() => notify("Weekly challenges unlock at level " + R.WEEKLY_UNLOCK_LEVEL)}
        >
          Weekly · Level {R.WEEKLY_UNLOCK_LEVEL}
        </button>
      </Row>
      <section className="missions">
        {R.TASKS.map((t, i) => {
          const key = t.id + day,
            progress =
              t.id === "login" ? 1 : t.id === "watch" ? Math.min(videos, 3) : r["wins" + day] || 0,
            ready = progress >= t.goal,
            amount = "chips" in t.reward ? t.reward.chips : 0;
          return (
            <Row key={key}>
              <Treasure index={[10, 14, 15][i] ?? 14} />
              <div>
                {t.text} · {progress}/{t.goal}
                <progress value={progress} max={t.goal} />
              </div>
              <strong>{amount ? fmt(amount) + " chips" : "2 diamonds"}</strong>
              <button
                disabled={!!r[key]}
                onClick={() =>
                  ready
                    ? record(key, 1, amount, amount ? 0 : 2)
                    : open(t.id === "watch" ? "freechips" : { game: "teen-patti" })
                }
              >
                {r[key] === 2 ? "Skipped" : r[key] ? "Collected" : ready ? "Collect" : t.action}
              </button>
              {!ready && !r[key] && (
                <button
                  disabled={diamonds < R.SKIP_COST}
                  onClick={() => record(key, 2, 0, -R.SKIP_COST)}
                >
                  Skip · {R.SKIP_COST} diamonds
                </button>
              )}
            </Row>
          );
        })}
      </section>
      <button
        className="grand-prize"
        disabled={!done || !!r["all" + day]}
        onClick={() => record("all" + day, 1, R.CHALLENGE_CHEST)}
      >
        <Treasure index={13} />{" "}
        {r["all" + day] ? "Opened" : "Finish all tasks · " + fmt(R.CHALLENGE_CHEST)}
      </button>
    </>
  );
}
