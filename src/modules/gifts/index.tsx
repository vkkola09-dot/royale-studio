import { useTheme } from "@/themes";
import { Magic, type Cast } from "@/modules/gifts/Magic";
import { useEffect, useState } from "react";
import { Check, LockKeyhole } from "lucide-react";
import { useGame } from "@/hooks/use-game";
import { GIFTS, giftOffer } from "./catalog";
import { TRIAL_MS } from "@/lib/rewards";
import { PlayerFace } from "@/components/screens/kit";
import { Court, Treasure, GiftArt, recipients } from "@/components/lobby/Court";

export function GiftGallery({ close }: { close: () => void }) {
  const { records: r, record, diamonds } = useGame();
  const first = 12 + 4 * useTheme().theme.index;
  const [index, choose] = useState(first);
  const [confirm, setConfirm] = useState(false);
  const [recipient, pick] = useState(0);
  const [sent, send] = useState<Cast | null>(null);
  const { avatar } = useGame();
  const cast = (angry: boolean) => send({ index, target: recipient, angry, time: Date.now() });
  const [now, tick] = useState(Date.now);
  useEffect(() => {
    const t = setInterval(() => tick(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const g = GIFTS[index] ?? GIFTS[0],
    offer = giftOffer(g.id),
    cost = offer.price || 0;
  const owned = (id: typeof g.id) => !giftOffer(id).price || r[id] === 1 || (r[id] ?? 0) > now;
  const locked = (offer.level || 0) > 1;
  const favorite = !!r["favorite:" + g.id];
  function select(i: number) {
    choose(i);
    setConfirm(false);
    send(null);
  }
  return (
    <Court title="Gifts" kind="gifts" onClose={close}>
      <div className="gallery">
        <section className="display-case">
          {sent ? (
            <div className="duel" key={sent.time}>
              <div data-player="3">
                <PlayerFace avatar={avatar ?? 0} frame="gold" />
                You
              </div>
              <div data-player={recipient}>
                <PlayerFace avatar={recipients[recipient]!.avatar} frame="gold" />
                {recipients[recipient]!.name}
              </div>
              <Magic cast={sent} />
            </div>
          ) : (
            <>
              {" "}
              <div className="plinth" key={index}>
                <GiftArt index={index} />
                <i />
                <i />
                <i />
              </div>
            </>
          )}
          <h2>{g.name}</h2>
          {sent ? (
            <>
              <p role="status">
                {sent.angry ? "Throw" : "Gift"} preview · You → {recipients[recipient]!.name}
              </p>
              <div className="actions">
                <button onClick={() => cast(false)}>Gift</button>
                <button className="throw" onClick={() => cast(true)}>
                  Throw
                </button>
                <button onClick={() => send(null)}>Done</button>
              </div>
            </>
          ) : (
            <>
              <div className="recipients">
                Preview for{" "}
                {recipients.map((f, i) => (
                  <button
                    key={f.name}
                    aria-label={f.name}
                    aria-pressed={recipient === i}
                    onClick={() => pick(i)}
                  >
                    <PlayerFace avatar={f.avatar} />
                    {f.name}
                  </button>
                ))}
              </div>
              <div className="actions">
                <button onClick={() => cast(false)}>Gift</button>
                <button className="throw" onClick={() => cast(true)}>
                  Throw
                </button>
                {owned(g.id) ? (
                  <button
                    className="primary"
                    disabled={favorite}
                    onClick={() => {
                      for (const item of GIFTS)
                        if (r["favorite:" + item.id]) record("favorite:" + item.id, 0);
                      record("favorite:" + g.id, 1);
                    }}
                  >
                    {favorite ? "Equipped" : "Equip"}
                  </button>
                ) : (
                  <button
                    className="primary"
                    disabled={locked || diamonds < cost}
                    onClick={() => {
                      if (!confirm) return setConfirm(true);
                      record(g.id, 1, 0, -cost);
                      setConfirm(false);
                    }}
                  >
                    {locked ? "Level " + offer.level : confirm ? "Confirm" : "Unlock"}{" "}
                    {!locked && (
                      <>
                        <Treasure index={10} />
                        {cost}
                      </>
                    )}
                  </button>
                )}
                {offer.trialVideos && !r[g.id] && (
                  <button onClick={() => record(g.id, now + TRIAL_MS)}>Try 2 days</button>
                )}
              </div>
            </>
          )}
        </section>
        <section className="cabinet">
          <h2>
            Collection{" "}
            <small>
              {GIFTS.filter((g) => owned(g.id)).length} / {GIFTS.length} unlocked
            </small>
          </h2>
          <div>
            {GIFTS.map((_, n) => (n + first) % GIFTS.length).map((i) => {
              const item = GIFTS[i]!;
              return (
                <button key={item.id} aria-pressed={i === index} onClick={() => select(i)}>
                  <GiftArt index={i} />
                  {item.name}
                  {owned(item.id) ? <Check /> : giftOffer(item.id).level ? <LockKeyhole /> : null}
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </Court>
  );
}
