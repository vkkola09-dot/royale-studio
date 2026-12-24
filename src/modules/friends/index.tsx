import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Search, Send, UserMinus, UserPlus, Users, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { EmptyBlock, ErrorBlock, LoadingRows, PlayerFace, Tabs } from "@/components/screens/kit";
import { ScreenShell } from "@/components/screens/ScreenShell";
import { usePlayer, useRealmData } from "@/hooks/use-player";
import { loadFriends } from "@/modules/friends/data";
import { pageHead } from "@/lib/seo";

const TAB_IDS = ["friends", "requests", "find"] as const;
type TabId = (typeof TAB_IDS)[number];

export const Route = createFileRoute("/friends")({
  validateSearch: (search: Record<string, unknown>): { tab?: TabId } => {
    const hit = TAB_IDS.find((id) => id === search["tab"]);
    return hit ? { tab: hit } : {};
  },
  head: () =>
    pageHead(
      "Friends — Royale Studio",
      "See who is online, answer friend requests and find new players in Royale Studio.",
    ),
  component: FriendsScreen,
});

function FriendsScreen() {
  const { tab = "friends" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const { toggles } = usePlayer();
  const data = useRealmData("friends", loadFriends);
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState(false);
  const term = query.trim().toLowerCase();

  const setTab = (id: TabId) => {
    setQuery("");
    setEditing(false);
    void navigate({ to: ".", search: id === "friends" ? {} : { tab: id }, replace: true });
  };

  const body = () => {
    if (data.isPending) return <LoadingRows label="Loading friends" />;
    if (data.isError) return <ErrorBlock what="your friends" onRetry={() => void data.refetch()} />;
    const { friends, requests, pool, sent } = data.data;

    if (tab === "friends") {
      const shown = friends.filter((f) => f.name.toLowerCase().includes(term));
      if (friends.length === 0)
        return (
          <EmptyBlock
            icon={Users}
            title="Oops! We could not find your friends."
            body="Add players you meet at the tables, or invite friends to join you."
          >
            <button
              type="button"
              className="g-btn"
              data-tone="green"
              onClick={() => setTab("find")}
            >
              <UserPlus className="g-ico" /> Find players
            </button>
          </EmptyBlock>
        );
      if (shown.length === 0)
        return (
          <EmptyBlock
            icon={Search}
            title={`No friend named "${query.trim()}"`}
            body="Check the spelling or look in Find players."
          />
        );
      return (
        <ul className="grid gap-3 md:grid-cols-2">
          {shown.map((f) => (
            <li key={f.id} className="ice-card flex items-center gap-3 p-3">
              <div className="relative">
                <PlayerFace avatar={f.avatar} className="size-14" label={f.name} />
                <span
                  className={`absolute right-0 bottom-0 size-3.5 rounded-full border-2 border-panel-deep ${f.online ? "bg-aurora" : "bg-muted-foreground"}`}
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="truncate text-lg font-extrabold">{f.name}</div>
                <div
                  className={`truncate text-xs ${f.online ? "text-aurora" : "text-muted-foreground"}`}
                >
                  Level {f.level} · {f.online ? f.status : f.status}
                </div>
              </div>
              {editing ? (
                <button
                  type="button"
                  className="g-btn"
                  data-tone="ghost"
                  aria-label={`Remove ${f.name}`}
                  onClick={() => {
                    data.update((d) => ({ ...d, friends: d.friends.filter((x) => x.id !== f.id) }));
                    toast(`${f.name} removed from friends`);
                  }}
                >
                  <UserMinus className="g-ico" /> Remove
                </button>
              ) : (
                <button
                  type="button"
                  className="g-btn"
                  data-tone="blue"
                  disabled={!f.online}
                  aria-label={`Invite ${f.name} to a table`}
                  onClick={() => toast.success(`Invite sent to ${f.name}`)}
                >
                  <Send className="g-ico" /> Invite
                </button>
              )}
            </li>
          ))}
        </ul>
      );
    }

    if (tab === "requests") {
      if (requests.length === 0)
        return (
          <EmptyBlock
            icon={Check}
            title="No pending requests"
            body={
              toggles.friendRequests
                ? "New requests will show up here."
                : "Friend requests are switched off in Settings."
            }
          />
        );
      return (
        <ul className="flex flex-col gap-3">
          {requests.map((r) => (
            <li key={r.id} className="ice-card flex flex-wrap items-center gap-3 p-3">
              <PlayerFace avatar={r.avatar} className="size-14" label={r.name} />
              <div className="min-w-0 flex-1">
                <div className="truncate text-lg font-extrabold">{r.name}</div>
                <div className="text-xs text-muted-foreground">
                  Level {r.level} · {r.mutual} mutual friend{r.mutual === 1 ? "" : "s"}
                </div>
              </div>
              <button
                type="button"
                className="g-btn"
                data-tone="green"
                aria-label={`Accept ${r.name}`}
                onClick={() => {
                  data.update((d) => ({
                    ...d,
                    requests: d.requests.filter((x) => x.id !== r.id),
                    friends: [
                      ...d.friends,
                      {
                        id: r.id,
                        avatar: r.avatar,
                        name: r.name,
                        level: r.level,
                        online: true,
                        status: "In the lobby",
                      },
                    ],
                  }));
                  toast.success(`You and ${r.name} are now friends`);
                }}
              >
                <Check className="g-ico" /> Accept
              </button>
              <button
                type="button"
                className="g-btn"
                data-tone="ghost"
                aria-label={`Decline ${r.name}`}
                onClick={() => {
                  data.update((d) => ({ ...d, requests: d.requests.filter((x) => x.id !== r.id) }));
                  toast(`Request from ${r.name} declined`);
                }}
              >
                <X className="g-ico" /> Decline
              </button>
            </li>
          ))}
        </ul>
      );
    }

    const found = pool.filter(
      (p) => term === "" || p.name.toLowerCase().includes(term) || p.playerId.includes(term),
    );
    return (
      <>
        {found.length === 0 ? (
          <EmptyBlock
            icon={Search}
            title="No player found"
            body="Search by name or by the full Player ID."
          />
        ) : (
          <ul className="grid gap-3 md:grid-cols-2">
            {found.map((p) => {
              const pending = sent.includes(p.id);
              return (
                <li key={p.id} className="ice-card flex items-center gap-3 p-3">
                  <PlayerFace avatar={p.avatar} className="size-14" label={p.name} />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-lg font-extrabold">{p.name}</div>
                    <div className="truncate text-xs text-muted-foreground">
                      Level {p.level} · ID {p.playerId}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="g-btn"
                    data-tone="green"
                    disabled={pending}
                    aria-label={pending ? `Request sent to ${p.name}` : `Add ${p.name}`}
                    onClick={() => {
                      data.update((d) => ({ ...d, sent: [...d.sent, p.id] }));
                      toast.success(`Friend request sent to ${p.name}`);
                    }}
                  >
                    <UserPlus className="g-ico" /> {pending ? "Sent" : "Add"}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3 border-t border-border pt-5 text-center">
          <p className="text-sm text-muted-foreground">Friends not playing yet?</p>
          <Link to="/lobby" className="g-btn" data-tone="green">
            Back to lobby to invite
          </Link>
        </div>
      </>
    );
  };

  const counts = data.data;
  return (
    <ScreenShell title="Friends" subtitle="Your circle at the royal court">
      <section className="frost-panel p-4 sm:p-6">
        <div className="mb-5 flex flex-wrap items-center gap-3">
          <Tabs
            label="Friends sections"
            value={tab}
            onChange={setTab}
            tabs={[
              { id: "friends", label: "Friends" },
              { id: "requests", label: "Requests", count: counts?.requests.length ?? 0 },
              { id: "find", label: "Find players" },
            ]}
          />
          {tab !== "requests" && (
            <label className="relative min-w-40 flex-1">
              <span className="sr-only">
                {tab === "friends" ? "Search friends" : "Search players"}
              </span>
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                className="realm-input pl-9"
                placeholder={tab === "friends" ? "Search friends" : "Name or Player ID"}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
          )}
          {tab === "friends" && (counts?.friends.length ?? 0) > 0 && (
            <button
              type="button"
              className="g-btn"
              data-tone="ghost"
              aria-pressed={editing}
              onClick={() => setEditing((v) => !v)}
            >
              {editing ? "Done" : "Edit"}
            </button>
          )}
        </div>
        {body()}
      </section>
    </ScreenShell>
  );
}
