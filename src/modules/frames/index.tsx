import { useTheme } from "@/themes";
import { useState } from "react";

import { PlayerFace } from "@/components/screens/kit";
import { useGame } from "@/hooks/use-game";
import { usePlayer, FRAMES } from "@/hooks/use-player";
import { crowns, houses, crownMap } from "./catalog";
import { FRAME_OFFERS } from "./catalog";
import { TRIAL_MS } from "@/lib/rewards";

export function Frames({ say }: { say: (message: string) => void }) {
  const { diamonds, avatar, record, records } = useGame();
  const { frame, setFrame } = usePlayer();
  const { theme } = useTheme();
  const [selected, select] = useState("regalia-" + (5 + theme.index) + "-0");
  const [confirm, ask] = useState(false);
  const group = crownMap.get(selected)?.house ?? houses.length;
  const current = FRAMES.find((f) => f.id === selected)!;
  const offer = FRAME_OFFERS[selected];
  const price = offer?.price ?? 0,
    owned = !price || records[selected] === 1 || (records[selected] ?? 0) > Date.now();

  function choose(id: string) {
    ask(false);
    say("");
    select(id);
  }
  return (
    <div className="wardrobe">
      <section className="mirror">
        <PlayerFace avatar={avatar ?? 0} frame={selected} className="portrait" />
        <h2>{current.label}</h2>
        <small>
          {group === houses.length ? "Classic" : houses[group]} ·{" "}
          {owned ? "Owned" : price + " diamonds"}
        </small>
        <button
          className="primary"
          disabled={frame === selected || (!owned && (diamonds < price || !!offer?.level))}
          onClick={() => {
            if (!owned && !confirm) return ask(true);
            if (!owned) record(selected, 1, 0, -price);
            setFrame(selected);
            ask(false);
            say(current.label + " equipped");
          }}
        >
          {frame === selected
            ? "Equipped"
            : owned
              ? "Equip"
              : offer?.level
                ? "Level " + offer.level
                : diamonds < price
                  ? "Need " + (price - diamonds) + " more"
                  : confirm
                    ? "Confirm · " + price + " diamonds"
                    : "Unlock & equip"}
        </button>
        {offer?.trialVideos && !records[selected] && (
          <button onClick={() => record(selected, Date.now() + TRIAL_MS)}>Try for two days</button>
        )}
      </section>
      <section className="wardrobe-list">
        <label>
          Collection{" "}
          <select
            value={group}
            onChange={(e) =>
              choose(crowns.find((c) => c.house === Number(e.target.value))?.id ?? "gold")
            }
          >
            {[...houses, "Classic"].map((h, i) => (
              <option key={h} value={i}>
                {h}
              </option>
            ))}
          </select>
        </label>
        <div key={group}>
          {FRAMES.filter((f) => (crownMap.get(f.id)?.house ?? houses.length) === group).map((f) => (
            <button
              key={f.id}
              aria-pressed={selected === f.id}
              aria-label={f.label}
              onClick={() => choose(f.id)}
            >
              <PlayerFace avatar={avatar ?? 0} frame={f.id} />
              {f.label}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
