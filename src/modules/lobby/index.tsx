import "./lobby.css";
import { PlayerFace } from "@/components/screens/kit";
import { usePlayer } from "@/hooks/use-player";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";

import { Branch, Choice } from "@/components/screens/Branch";
import { Treasure } from "@/components/lobby/Court";
import { Extras } from "@/components/lobby/outlets";

import { Current } from "./Current";
import { useLibrary, Library, Player } from "@/components/lobby/outlets";
import { Settings, Ellipsis } from "lucide-react";
import { LobbyModal, type ModalId } from "@/components/lobby/outlets";
import { useGame } from "@/hooks/use-game";
import { LOBBY, formatChips } from "@/lib/lobby-map";

export const Route = createFileRoute("/lobby")({
  head: () => ({
    meta: [
      { title: "Lobby — Royale Studio" },
      {
        name: "description",
        content:
          "Pick a table: Teen Patti, Rummy, Poker and more, with daily rewards and challenges.",
      },
      { property: "og:title", content: "Lobby — Royale Studio" },
      {
        property: "og:description",
        content:
          "Pick a table: Teen Patti, Rummy, Poker and more, with daily rewards and challenges.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Lobby,
});

const dock: [string, ModalId][] = [
  ["Daily Bonus", "daily"],
  ["Challenges", "challenges"],
  ["Rankings", "leaderboards"],
  ["Shop", "bazaar"],
  ["Gifts", "gifts"],
];
const more = [
  ["Lucky Draw", "lucky", 9, "Reveal cards and discover prizes"],
  ["Invite & Earn", "invite", 5, "Share your code with friends"],
  ["Free Rewards", "freechips", 12, "Collect bonus chips"],
] as const;
function Lobby() {
  const shelf = useLibrary();
  const { frame } = usePlayer();
  const { avatar, coins, diamonds } = useGame();
  const navigate = useNavigate();
  const [modal, setModal] = useState<ModalId | null>(null);
  const [toast, setToast] = useState<{ id: number; text: string } | null>(null);

  const close = useCallback(() => setModal(null), []);
  const notify = useCallback((text: string) => setToast({ id: Date.now(), text }), []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const [moreOpen, setMoreOpen] = useState(false);
  const [child, selectChild] = useState<(typeof more)[number] | null>(null);
  useEffect(() => {
    if (modal !== null || moreOpen) setToast(null);
  }, [modal, moreOpen, child]);
  if (shelf.view === "library") return <Library state={shelf} />;
  if (typeof shelf.view === "object")
    return <Player game={shelf.view} back={() => shelf.show("lobby")} />;
  if (moreOpen) {
    const back = () => (child ? selectChild(null) : setMoreOpen(false));
    const item = child?.[1];
    return (
      <Branch title={child?.[0] ?? "More"} parent={child ? "More" : "Lobby"} back={back}>
        {!item ? (
          <nav aria-label="More">
            {more.map((option) => (
              <Choice
                key={option[1]}
                label={option[0]}
                hint={option[3]}
                icon={<Treasure index={option[2]} />}
                choose={() => selectChild(option)}
              />
            ))}
          </nav>
        ) : (
          <Extras key={item} id={item} embedded onClose={back} notify={notify} open={setModal} />
        )}
        {toast && (
          <div className="g-toast court-toast" role="status">
            {toast.text}
          </div>
        )}
      </Branch>
    );
  }
  if (
    modal === "bazaar" ||
    modal === "daily" ||
    modal === "gifts" ||
    modal === "challenges" ||
    modal === "leaderboards"
  )
    return (
      <>
        <LobbyModal modal={modal} onClose={close} open={setModal} notify={notify} />
        {toast && (
          <div className="g-toast court-toast" role="status">
            {toast.text}
          </div>
        )}
      </>
    );

  return (
    <main className="stage-backdrop">
      <div className="stage-backdrop-art" style={{ backgroundImage: "url(" + LOBBY.url + ")" }} />
      <div className="stage">
        <div className="stage-inner studio reef">
          <Current s={shelf} paused={!!modal} open={(game) => setModal({ game })} />
          <header>
            <button aria-label="Profile" onClick={() => navigate({ to: "/profile" })}>
              <PlayerFace avatar={avatar ?? 0} frame={frame} />
              Level 1
            </button>
            <button className="lib-open" onClick={() => shelf.show("library")}>
              <svg
                viewBox="0 0 30 30"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden
              >
                <path d="M3 4h5v21H3zM12 4h4v21h-4zM19 6l4-1 5 19-4 1z" />
              </svg>
              Library
            </button>
            <span>
              <Treasure index={12} />
              {formatChips(coins)}
            </span>
            <span>
              <Treasure index={10} />
              {diamonds.toLocaleString()}
            </span>
            <button aria-label="More" onClick={() => setMoreOpen(true)}>
              <Ellipsis />
            </button>
            <button aria-label="Settings" onClick={() => navigate({ to: "/settings" })}>
              <Settings />
            </button>
          </header>
          <nav className="studio-dock" aria-label="Lobby menu">
            {["Friends", ...dock.map((d) => d[0])].map((label, i) => (
              <button
                key={label}
                onClick={() => (i === 0 ? navigate({ to: "/friends" }) : setModal(dock[i - 1]![1]))}
              >
                <Treasure index={[0, 12, 14, 7, 13, 5][i]!} />
                {label}
              </button>
            ))}
          </nav>
          {modal !== null && (
            <LobbyModal modal={modal} onClose={close} open={setModal} notify={notify} />
          )}
          {toast && (
            <div key={toast.id} role="status" className="g-toast">
              {toast.text}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
