import { Treasure } from "@/components/lobby/Court";
import { useState } from "react";

import { useGame } from "@/hooks/use-game";
import { useRealmData } from "@/hooks/use-player";
import { formatChips as fmt } from "@/lib/lobby-map";
import { loadFriends } from "@/modules/friends/data";
import * as R from "./rules";

import { Row, Tabs, useDay } from "@/components/lobby/activities";
export default function Section(_props: import("@/components/lobby/contracts").ModalProps) {
  const { records: r, record } = useGame();
  const [tab, set] = useState(0);
  const friends = useRealmData("friends", loadFriends);
  const { day } = useDay();
  const revealed = [0, 1, 2].filter((i) => r["card" + day + i]).length;
  return (
    <>
      <Tabs items={["Reveal", "Send cards", "Prizes"]} tab={tab} set={set} />
      {tab === 0 && (
        <>
          <div className="ice-grid">
            {["A♣", "A♥", "K♠"].map((face, i) => {
              const k = "card" + day + i;
              return (
                <button
                  className="ice-item"
                  key={k}
                  disabled={!!r[k]}
                  onClick={() => record(k, 1, revealed === 2 ? 30000 : 0)}
                >
                  <i>{r[k] ? face : <Treasure index={9} />}</i>
                  {r[k] ? "Revealed" : "Reveal " + (i + 1)}
                </button>
              );
            })}
          </div>
          <h3>{revealed === 3 ? "Pair · +30,000 demo chips" : "Reveal three sample cards"}</h3>
        </>
      )}
      {tab === 1 &&
        (friends.data?.friends.length ? (
          friends.data.friends.map((f) => (
            <Row key={f.id}>
              {f.name}
              <button disabled={!!r[f.id + day]} onClick={() => record(f.id + day, 1)}>
                {r[f.id + day] ? "Sent" : "Send demo card"}
              </button>
            </Row>
          ))
        ) : (
          <p>{friends.isPending ? "Loading…" : "No friends to invite"}</p>
        ))}
      {tab === 2 && (
        <>
          <p>Send one card per friend each day. Reveal all three to see the sample reward.</p>
          {R.LUCKY_PRIZES.map((p) => (
            <Row key={p.kind}>
              {p.example} · {p.name}
              <strong>{fmt(p.chips)}</strong>
            </Row>
          ))}
        </>
      )}
    </>
  );
}
