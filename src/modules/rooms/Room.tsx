import { GiftArt } from "@/components/lobby/Court";
import { Magic, type Cast } from "@/modules/gifts/Magic";
import { recipients } from "@/components/lobby/Court";
import { useState, type ComponentType } from "react";

import { GameModal } from "@/components/lobby/GameModal";
import { useGame } from "@/hooks/use-game";
import { usePlayer } from "@/hooks/use-player";
import { PlayerFace } from "@/components/screens/kit";
import { GAMES, formatChips as fmt } from "@/lib/lobby-map";
import * as R from "@/modules/gifts/catalog";

import { Row, Tabs } from "@/components/lobby/activities";
export type RoomProps = {
  game: (typeof GAMES)[number];
  tier: { name: string; entry: number };
  change: () => void;
  close: () => void;
};
export const gameViews: Partial<Record<RoomProps["game"]["id"], ComponentType<RoomProps>>> = {};
export function Room(props: RoomProps) {
  const { game, tier, change, close } = props,
    View = gameViews[game.id];
  const [sentGift, deliver] = useState<Cast | null>(null);
  const [angry, setAngry] = useState(false);
  const [panel, set] = useState(0),
    [message, say] = useState(""),
    [target, pick] = useState("Neon");
  const { playerName, avatar, records } = useGame(),
    { frame } = usePlayer();
  const seats = [...recipients, { name: playerName, avatar }];
  const gifts = R.GIFTS.filter(
    (g) => !R.giftOffer(g.id).price || records[g.id] === 1 || (records[g.id] ?? 0) > Date.now(),
  ).sort((a, b) => (records["favorite:" + b.id] || 0) - (records["favorite:" + a.id] || 0));
  return (
    <GameModal title={game.name + " · " + tier.name} onClose={close} size="lg">
      <div className="ice">
        <Tabs items={["Room", "Chat", "Gifts", "Info", "Menu"]} tab={panel} set={set} />
        {panel === 0 &&
          (View ? (
            <View {...props} />
          ) : (
            <div className="frost-room">
              {seats.map((f, i) => (
                <div className="seat" data-player={i} key={i}>
                  <PlayerFace avatar={f.avatar ?? 0} frame={i === 3 ? frame : "gold"} />
                  {f.name}
                </div>
              ))}
              <div>
                <h3>{game.name}</h3>
                {sentGift ? (
                  <div role="status">
                    {sentGift.angry ? "Threw" : "Gifted"} {R.GIFTS[sentGift.index]?.name} to{" "}
                    {recipients[sentGift.target]?.name}
                  </div>
                ) : (
                  "Room preview"
                )}
              </div>
              {sentGift && <Magic key={sentGift.time} cast={sentGift} />}
            </div>
          ))}
        {panel === 1 && (
          <div className="ice-grid">
            {["Hello!", "Good luck!", "Well played!", "Thanks!", "One moment", "See you!"].map(
              (t) => (
                <button key={t} onClick={() => say(playerName + " · " + t)}>
                  {t}
                </button>
              ),
            )}
          </div>
        )}
        {panel === 2 && (
          <>
            <Row>
              To{" "}
              <select value={target} onChange={(e) => pick(e.target.value)}>
                {seats.slice(0, 3).map((f) => (
                  <option key={f.name}>{f.name}</option>
                ))}
              </select>
              Owned gifts
            </Row>
            <Tabs items={["Gift", "Throw"]} tab={angry ? 1 : 0} set={(i) => setAngry(i === 1)} />
            <div className="ice-grid">
              {gifts.map((g) => (
                <button
                  key={g.id}
                  className="room-gift"
                  onClick={() => {
                    deliver({
                      index: R.GIFTS.indexOf(g),
                      target: recipients.findIndex((f) => f.name === target),
                      angry,
                      time: Date.now(),
                    });
                    set(0);
                  }}
                >
                  <GiftArt index={R.GIFTS.indexOf(g)} />
                  {g.name}
                </button>
              ))}
            </div>
          </>
        )}
        {panel === 3 && (
          <>
            <Row>
              {game.name}
              <strong>
                {tier.name} · {fmt(tier.entry)} chips
              </strong>
            </Row>
            <p>{game.blurb} This preview uses sample players. No chips are deducted.</p>
          </>
        )}
        {panel === 4 && (
          <div className="ice-grid">
            <button onClick={change}>Change room</button>

            <button onClick={close}>Exit to lobby</button>
          </div>
        )}
        {message && (
          <p key={message} role="status" className="g-gold">
            Local preview · {message}
          </p>
        )}
      </div>
    </GameModal>
  );
}
