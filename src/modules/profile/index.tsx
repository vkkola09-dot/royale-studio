import { createFileRoute } from "@tanstack/react-router";
import { Check, Copy, Crown, Flame, Pencil, Percent, Spade, Star, Trophy, X } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Orb, PlayerFace, Tabs } from "@/components/screens/kit";
import { ScreenShell } from "@/components/screens/ScreenShell";
import { useGame } from "@/hooks/use-game";
import { FRAME_OFFERS } from "@/modules/frames/catalog";
import { FRAMES, usePlayer } from "@/hooks/use-player";
import { AVATARS, formatChips } from "@/lib/lobby-map";
import { PLAYER_ID, PLAYER_STATS, checkPlayerName } from "@/lib/player-data";
import { copyText, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/profile")({
  head: () =>
    pageHead(
      "Player Profile — Royale Studio",
      "Your Royale Studio player card: name, picture, frame, rank and table stats.",
    ),
  component: Profile,
});

const PICKERS = [
  { id: "picture", label: "Picture" },
  { id: "frame", label: "Frame" },
] as const;

function Profile() {
  const { playerName, avatar, setAvatar, signIn } = useGame();
  const { records } = useGame();
  const { frame, setFrame, motto, setMotto } = usePlayer();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(playerName);
  const [line, setLine] = useState(motto);
  const [error, setError] = useState<string | null>(null);
  const [picker, setPicker] = useState<(typeof PICKERS)[number]["id"]>("picture");

  const stats = PLAYER_STATS;
  const winRate = Math.round((stats.handsWon / stats.handsPlayed) * 100);

  const startEdit = () => {
    setName(playerName);
    setLine(motto);
    setError(null);
    setEditing(true);
  };
  const save = (event: FormEvent) => {
    event.preventDefault();
    const result = checkPlayerName(name);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    signIn(result.name);
    setMotto(line.trim().slice(0, 60));
    setEditing(false);
    toast.success("Profile saved");
  };

  return (
    <ScreenShell title="Player Profile" subtitle="Your seat at the royal court">
      <div className="grid gap-5 lg:grid-cols-[21rem_minmax(0,1fr)]">
        <section
          aria-label="Player card"
          className="frost-panel flex flex-col items-center gap-4 p-6 text-center"
        >
          <div className="relative">
            <PlayerFace avatar={avatar} frame={frame} className="size-40" label="Your picture" />
            <span
              className="orb absolute -right-1 -bottom-1 size-11"
              data-tone="aqua"
              aria-label="Level 1"
            >
              <span className="text-sm font-extrabold">1</span>
            </span>
          </div>

          {editing ? (
            <form onSubmit={save} className="flex w-full flex-col gap-3 text-left" noValidate>
              <label className="flex flex-col gap-1 text-sm font-bold">
                Player name
                <input
                  className="realm-input"
                  value={name}
                  maxLength={24}
                  aria-invalid={error !== null}
                  aria-describedby={error ? "name-error" : undefined}
                  onChange={(e) => {
                    setName(e.target.value);
                    setError(null);
                  }}
                  autoFocus
                />
              </label>
              {error && (
                <p id="name-error" role="alert" className="text-sm font-semibold text-destructive">
                  {error}
                </p>
              )}
              <label className="flex flex-col gap-1 text-sm font-bold">
                Table motto
                <input
                  className="realm-input"
                  value={line}
                  maxLength={60}
                  placeholder="Say something to the table"
                  onChange={(e) => setLine(e.target.value)}
                />
              </label>
              <div className="flex justify-center gap-2">
                <button type="submit" className="g-btn" data-tone="green">
                  <Check className="g-ico" /> Save
                </button>
                <button
                  type="button"
                  className="g-btn"
                  data-tone="ghost"
                  onClick={() => setEditing(false)}
                >
                  <X className="g-ico" /> Cancel
                </button>
              </div>
            </form>
          ) : (
            <>
              <div className="min-w-0">
                <h2
                  className="gold-text truncate text-3xl font-extrabold"
                  data-testid="profile-name"
                >
                  {playerName}
                </h2>
                <p className="text-sm text-muted-foreground">{motto || "No motto yet"}</p>
              </div>
              <button type="button" className="g-btn" onClick={startEdit}>
                <Pencil className="g-ico" /> Edit profile
              </button>
            </>
          )}

          <div className="w-full">
            <div className="mb-1 flex justify-between text-xs font-bold text-muted-foreground">
              <span>Level 1</span>
              <span>
                {stats.xp} / {stats.xpGoal} XP
              </span>
            </div>
            <div
              className="g-bar"
              role="progressbar"
              aria-label="Level progress"
              aria-valuemin={0}
              aria-valuemax={stats.xpGoal}
              aria-valuenow={stats.xp}
            >
              <span style={{ width: `${(stats.xp / stats.xpGoal) * 100}%` }} />
            </div>
          </div>

          <div className="ice-card flex w-full items-center gap-2 px-3 py-2 text-left">
            <div className="min-w-0 flex-1">
              <div className="text-xs text-muted-foreground">Player ID</div>
              <div className="truncate font-bold tracking-wider">{PLAYER_ID}</div>
            </div>
            <button
              type="button"
              className="orb size-9"
              data-tone="aqua"
              aria-label="Copy Player ID"
              onClick={async () => {
                if (await copyText(PLAYER_ID)) toast.success("Player ID copied");
                else toast.error("Couldn't copy. Select the ID and copy it by hand.");
              }}
            >
              <Copy className="size-4" />
            </button>
          </div>
        </section>

        <div className="flex min-w-0 flex-col gap-5">
          <section aria-label="Table stats" className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {[
              {
                icon: Spade,
                tone: "aqua",
                label: "Hands played",
                value: String(stats.handsPlayed),
              },
              { icon: Percent, tone: "green", label: "Win rate", value: `${winRate}%` },
              {
                icon: Trophy,
                tone: "gold",
                label: "Biggest pot",
                value: formatChips(stats.biggestPot),
              },
              {
                icon: Flame,
                tone: "ruby",
                label: "Best streak",
                value: `${stats.bestStreak} wins`,
              },
            ].map((s) => (
              <div
                key={s.label}
                className="frost-panel flex flex-col items-center gap-1 p-4 text-center"
              >
                <Orb icon={s.icon} tone={s.tone as "aqua"} />
                <div className="text-2xl font-extrabold">{s.value}</div>
                <div className="text-xs text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </section>

          <section
            aria-label="Player rank"
            className="frost-panel flex flex-col gap-4 p-5 sm:flex-row sm:items-center"
          >
            <Orb icon={Crown} tone="violet" className="size-16" />
            <div className="min-w-0 flex-1">
              <h2 className="text-xl font-extrabold">Player Rank</h2>
              <p className="text-sm text-muted-foreground">
                Win {stats.weeklyGoal} hands this week to earn the{" "}
                <span className="font-bold text-gold">1 Star Rank</span>.
              </p>
              <div className="mt-2 flex items-center gap-3">
                <div
                  className="g-bar flex-1"
                  role="progressbar"
                  aria-label="Hands won this week"
                  aria-valuemin={0}
                  aria-valuemax={stats.weeklyGoal}
                  aria-valuenow={stats.handsWon}
                >
                  <span style={{ width: `${(stats.handsWon / stats.weeklyGoal) * 100}%` }} />
                </div>
                <span className="text-sm font-extrabold">
                  {stats.handsWon}/{stats.weeklyGoal}
                </span>
              </div>
            </div>
            <div className="flex gap-1" aria-label="0 of 3 stars earned">
              {[0, 1, 2].map((i) => (
                <Star key={i} className="size-7 text-muted-foreground/50" />
              ))}
            </div>
          </section>

          <section aria-label="Look" className="frost-panel p-5">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-extrabold">Choose your look</h2>
              <Tabs tabs={PICKERS} value={picker} onChange={setPicker} label="Look" />
            </div>
            {picker === "picture" ? (
              <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
                {AVATARS.map((item) => (
                  <button
                    key={item.index}
                    type="button"
                    className="g-avatar-btn"
                    aria-label={`Use ${item.name} picture`}
                    aria-pressed={avatar === item.index}
                    onClick={() => setAvatar(item.index)}
                  >
                    <PlayerFace avatar={item.index} className="size-full" label={item.name} />
                  </button>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {FRAMES.filter(
                  (f) =>
                    !(f.id in FRAME_OFFERS) ||
                    records[f.id] === 1 ||
                    (records[f.id] ?? 0) > Date.now(),
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={frame === item.id}
                    className="ice-card flex cursor-pointer flex-col items-center gap-2 p-4 transition hover:-translate-y-0.5 aria-pressed:border-gold aria-pressed:shadow-[0_0_20px_oklch(0.84_0.14_88/0.4)]"
                    onClick={() => setFrame(item.id)}
                  >
                    <PlayerFace
                      avatar={avatar}
                      frame={item.id}
                      className="size-20"
                      label={`${item.label} frame`}
                    />
                    <span className="text-sm font-bold">{item.label}</span>
                  </button>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </ScreenShell>
  );
}
