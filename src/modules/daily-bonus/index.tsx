import { Treasure } from "@/components/lobby/Court";

import { useGame } from "@/hooks/use-game";
import { formatChips as fmt } from "@/lib/lobby-map";
import * as R from "./rules";

import { Row, useDay } from "@/components/lobby/activities";
import type { ModalProps } from "@/components/lobby/contracts";
export default function Section({ notify }: ModalProps) {
  const { records: r, record } = useGame();
  const { day, timer } = useDay();
  const start = r["start"] ?? day,
    offset = day - start,
    today = offset % 7,
    week = day - today;
  const days = R.DAILY_REWARDS.flatMap((_, i) => (r["daily" + (week + i)] ? [i] : []));
  const season = start + Math.floor(offset / 20) * 20;
  const logins = Array.from({ length: 20 }, (_, i) => r["daily" + (season + i)]).filter(
    Boolean,
  ).length;
  return (
    <>
      <Row>
        Week streak · {R.streakLength(today, days)} days<strong>Next day in {timer}</strong>
      </Row>
      <div className="ice-grid seven">
        {R.DAILY_REWARDS.map((amount, i) => {
          const status = R.dayState(i, today, days);
          return (
            <button
              className="ice-item"
              data-state={status}
              key={i}
              disabled={status !== "available"}
              onClick={() => {
                record("daily" + day, 1, amount);
                notify("+" + fmt(amount) + " chips");
              }}
            >
              Day {i + 1}
              <Treasure index={i === 6 ? 13 : 12} />
              <strong>{fmt(amount)}</strong>
              <span>{status === "available" ? "Claim" : status}</span>
            </button>
          );
        })}
      </div>
      <h3>Season • {logins} / 20 days collected</h3>
      <progress value={logins} max={20} />
      <div className="ice-grid">
        {R.SEASON_CHESTS.map((c) => {
          const key = "chest" + season + c.name;
          return (
            <button
              key={key}
              className="ice-item"
              disabled={logins < c.day || !!r[key]}
              onClick={() => record(key, 1, c.chips)}
            >
              <Treasure index={13} />
              <span>
                Day {c.day} · {c.name}
              </span>
              <strong>{r[key] ? "Opened" : fmt(c.chips) + " chips"}</strong>
            </button>
          );
        })}
      </div>
      <details>
        <summary>Reward rules</summary>Collect once each day before local midnight. A missed day
        breaks the weekly streak. Each claim fills the 20-day season meter. Progress is local to
        this session.
      </details>
    </>
  );
}
