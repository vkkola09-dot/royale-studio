import { useState } from "react";
import "./store.css";
import { Court, Treasure } from "@/components/lobby/Court";
import { useGame } from "@/hooks/use-game";
import { formatChips as fmt } from "@/lib/lobby-map";

const tabs = ["Offers", "Coins", "Diamonds", "Frames", "Packages"] as const;
type Tab = (typeof tabs)[number];
type Pack = { name: string; coins: number; gems: number; price: number; bonus: number };
const packs: Record<Exclude<Tab, "Frames">, Pack[]> = {
  Offers: [
    { name: "Welcome chest", coins: 1000000, gems: 100, price: 49, bonus: 50 },
    { name: "Palace vault", coins: 5000000, gems: 500, price: 199, bonus: 75 },
    { name: "Royal fortune", coins: 25000000, gems: 1200, price: 799, bonus: 100 },
  ],
  Coins: [10, 50, 250, 1000].map((n, i) => ({
    name: ["Purse", "Chest", "Vault", "Treasury"][i]!,
    coins: n * 100000,
    gems: 0,
    price: [49, 199, 799, 2499][i]!,
    bonus: [0, 15, 30, 60][i]!,
  })),
  Diamonds: [100, 550, 1200, 3000].map((n, i) => ({
    name: ["Spark", "Brilliance", "Radiance", "Imperial"][i]!,
    coins: 0,
    gems: n,
    price: [79, 399, 799, 1799][i]!,
    bonus: [0, 10, 25, 50][i]!,
  })),
  Packages: [
    { name: "Courtier", coins: 2000000, gems: 300, price: 149, bonus: 10 },
    { name: "Regent", coins: 10000000, gems: 1000, price: 499, bonus: 25 },
    { name: "Emperor", coins: 50000000, gems: 3000, price: 1499, bonus: 60 },
  ],
};
const total = (n: number, b: number) => Math.round((n * (100 + b)) / 100);
function contents(p: Pack, b: number) {
  return [
    p.coins ? fmt(total(p.coins, b)) + " coins" : "",
    p.gems ? total(p.gems, b).toLocaleString() + " diamonds" : "",
  ]
    .filter(Boolean)
    .join(" + ");
}
export function Market({
  close,
  FramePanel,
}: {
  close: () => void;
  FramePanel: import("react").ComponentType<{ say: (message: string) => void }>;
}) {
  const { coins, diamonds, record, records } = useGame();

  const [tab, go] = useState<Tab>("Offers");
  const [pack, review] = useState<Pack | null>(null);
  const [notice, say] = useState("");
  const key = pack ? "purchase:" + tab + pack.name : "";
  const once = tab === "Offers";
  function reset() {
    say("");
    review(null);
  }
  function purchase() {
    if (!pack) return;
    record(
      key,
      (records[key] ?? 0) + 1,
      total(pack.coins, pack.bonus),
      total(pack.gems, pack.bonus),
    );
    review(null);
    say("Added " + contents(pack, pack.bonus) + " to your demo balance.");
  }
  return (
    <Court
      title={pack ? "Review purchase" : "Shop"}
      kind="market"
      parent={pack ? "Shop" : "Lobby"}
      onClose={pack ? reset : close}
    >
      <div className="market-body">
        {!pack && (
          <nav>
            {tabs.map((t) => (
              <button
                key={t}
                aria-pressed={tab === t}
                onClick={() => {
                  reset();
                  go(t);
                }}
              >
                {t}
              </button>
            ))}
          </nav>
        )}
        {pack ? (
          <section className="order">
            <Treasure index={pack.gems && pack.coins ? 13 : pack.gems ? 10 : 12} />
            <h2>{pack.name}</h2>
            <p>
              {contents(pack, 0)} · {pack.bonus}% bonus
            </p>
            <strong>{contents(pack, pack.bonus)}</strong>
            <p>
              New balance · {fmt(coins + total(pack.coins, pack.bonus))} coins ·{" "}
              {(diamonds + total(pack.gems, pack.bonus)).toLocaleString()} diamonds
            </p>
            <button className="primary" onClick={purchase}>
              Confirm demo · ₹{pack.price.toLocaleString()}
            </button>
          </section>
        ) : tab === "Frames" ? (
          <FramePanel say={say} />
        ) : (
          <>
            <div className="sale">
              <h2>
                {once
                  ? "The Royal Sale"
                  : tab === "Packages"
                    ? "Royal packages"
                    : "Buy " + tab.toLowerCase()}
              </h2>
              <p>
                {once
                  ? "Up to double the treasure · One of each per session"
                  : "Larger packs include a bigger bonus"}
              </p>
            </div>
            <section className="goods">
              {packs[tab].map((p, i) => {
                const sold = once && !!records["purchase:" + tab + p.name];
                return (
                  <article key={p.name}>
                    <b>{p.bonus ? "+" + p.bonus + "% EXTRA" : "STANDARD"}</b>
                    <div className="loot">
                      {Array.from({ length: i + 1 }, (_, j) => (
                        <Treasure
                          key={j}
                          index={p.coins && p.gems ? [13, 12, 10][j]! : p.gems ? 10 : 12}
                        />
                      ))}
                    </div>
                    <h3>{p.name}</h3>
                    <small>{p.bonus ? "Base · " + contents(p, 0) : "Base pack"}</small>
                    <strong>{contents(p, p.bonus)}</strong>
                    <button
                      disabled={sold}
                      className="primary"
                      onClick={() => {
                        say("");
                        review(p);
                      }}
                    >
                      {sold ? "Claimed" : "Buy · ₹" + p.price.toLocaleString()}
                    </button>
                  </article>
                );
              })}
            </section>
          </>
        )}
        <footer role="status">{notice || "Demo shop · No real payments"}</footer>
      </div>
    </Court>
  );
}
