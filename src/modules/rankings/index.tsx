import { Treasure } from "@/components/lobby/Court";
import { useState } from "react";

import { useGame } from "@/hooks/use-game";
import { useRealmData } from "@/hooks/use-player";
import { PlayerFace } from "@/components/screens/kit";
import { formatChips as fmt } from "@/lib/lobby-map";
import { loadFriends, type Friend } from "@/modules/friends/data";
import { PLAYER_STATS } from "@/lib/player-data";
import * as R from "./rules";

import { Row, Tabs, useDay, useClock } from "@/components/lobby/activities";
import type { ModalProps } from "@/components/lobby/contracts";
export function Rankings({ friends }: { friends: Friend[] }) {
  const [tab, set] = useState(0),
    key = (["chips", "hands", "pot"] as const)[tab] ?? "chips",
    now = useClock();
  const list = [
    ...friends.map((f) => ({ ...f, ...R.friendWeekStats(f.id) })),
    {
      name: "You",
      id: "me",
      avatar: useGame().avatar,
      chips: 0,
      hands: PLAYER_STATS.handsWon,
      pot: PLAYER_STATS.biggestPot,
    },
  ].sort((a, b) => b[key] - a[key]);
  return (
    <div className="ice">
      <Tabs items={["Chips won", "Hands won", "Biggest pot"]} tab={tab} set={set} />
      <p>Weekly reset in {R.formatCountdown(R.msToWeekEnd(now))}</p>
      {list.map((f, i) => (
        <Row key={f.id}>
          <b>#{i + 1}</b>
          <PlayerFace avatar={f.avatar} />
          {f.name}
          <strong>{fmt(f[key])}</strong>
        </Row>
      ))}
    </div>
  );
}

export default function Section({ open }: ModalProps) {
  const [tab, set] = useState(0);
  const friends = useRealmData("friends", loadFriends);
  const { timer } = useDay();
  const game = R.BOARD_GAMES[tab] ?? R.BOARD_GAMES[0];
  return (
    <>
      <Tabs items={[...R.BOARD_GAMES.map((g) => g.name), "Friend scores"]} tab={tab} set={set} />
      {tab === R.BOARD_GAMES.length ? (
        friends.isPending ? (
          <p>Loading…</p>
        ) : friends.isError ? (
          <button onClick={() => void friends.refetch()}>Retry loading scores</button>
        ) : (
          <Rankings friends={friends.data.friends} />
        )
      ) : (
        <>
          <Row>
            {game.need} to qualify · {timer} left<strong>Pool {fmt(R.BOARD_POOL)}</strong>
          </Row>
          <div className="podium">
            {R.BOARD_PRIZES.slice(0, 3).map((p, i) => (
              <div className="ice-item" key={i}>
                <Treasure index={7} />
                <span>Rank {i + 1}</span>
                <strong>{fmt(p)}</strong>
              </div>
            ))}
          </div>
          <div className="places">
            {R.BOARD_PRIZES.slice(3).map((v, i) => (
              <div key={i}>
                #{i + 4}
                <strong>{fmt(v)}</strong>
              </div>
            ))}
          </div>
          <details>
            <summary>Competition rules</summary>Ranked by chips won before midnight. No collusion or
            cheating. Sample prize distribution.
          </details>
          <button onClick={() => open({ game: game.id })}>View {game.name} rooms</button>
        </>
      )}
    </>
  );
}
