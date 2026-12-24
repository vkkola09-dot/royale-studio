import { GameArt } from "@/themes";

import { Room } from "./Room";
import type { ModalProps } from "@/components/lobby/contracts";

import { Lock, Play } from "lucide-react";
import { useState } from "react";

import { useGame } from "@/hooks/use-game";
import { GAMES, formatChips, type GameId } from "@/lib/lobby-map";

import { GameModal } from "@/components/lobby/GameModal";

const TABLES = [
  { name: "Beginner", entry: 10_000 },
  { name: "Pro", entry: 100_000 },
  { name: "Royal", entry: 1_000_000 },
] as const;

export function GameTableModal({ game, onClose }: ModalProps & { game: GameId }) {
  const { coins } = useGame();
  const info = GAMES.find((g) => g.id === game);
  const [inside, enter] = useState(false);
  const [table, setTable] = useState(0);
  if (!info) return null;
  const picked = TABLES[table] ?? TABLES[0];
  if (inside) return <Room game={info} tier={picked} change={() => enter(false)} close={onClose} />;

  return (
    <GameModal title={info.name} onClose={onClose}>
      <div style={{ display: "flex", gap: "1.4em", alignItems: "center" }}>
        <GameArt id={info.id} />
        <div className="g-grow">
          {info.locked ? (
            <div style={{ textAlign: "center" }}>
              <Lock
                style={{
                  width: "3em",
                  height: "3em",
                  color: "var(--gold)",
                  margin: "0 auto 0.4em",
                }}
              />
              <p className="g-strong" style={{ margin: "0 0 0.3em" }}>
                {info.locked}
              </p>
              <p className="g-dim" style={{ margin: "0 0 1em" }}>
                {info.blurb}
              </p>
              <button type="button" className="g-btn" onClick={onClose}>
                Got it
              </button>
            </div>
          ) : (
            <>
              <p className="g-sub" style={{ textAlign: "left" }}>
                {info.blurb} Pick a table:
              </p>
              <ul className="g-list" role="radiogroup" aria-label="Table">
                {TABLES.map((t, i) => (
                  <li key={t.name}>
                    <button
                      type="button"
                      role="radio"
                      aria-checked={table === i}
                      className="g-row"
                      data-active={table === i}
                      disabled={coins < t.entry}
                      onClick={() => setTable(i)}
                      style={{
                        width: "100%",
                        font: "inherit",
                        color: "inherit",
                        cursor: coins < t.entry ? "not-allowed" : "pointer",
                        opacity: coins < t.entry ? 0.5 : 1,
                      }}
                    >
                      <span className="g-grow g-strong" style={{ textAlign: "left" }}>
                        {t.name} table
                      </span>
                      <span className="g-gold">Entry {formatChips(t.entry)}</span>
                    </button>
                  </li>
                ))}
              </ul>
              <div style={{ textAlign: "center", marginTop: "0.9em" }}>
                <button
                  type="button"
                  className="g-btn"
                  data-tone="green"
                  disabled={coins < picked.entry}
                  onClick={() => enter(true)}
                >
                  <Play className="g-ico" fill="currentColor" /> Open room
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </GameModal>
  );
}
