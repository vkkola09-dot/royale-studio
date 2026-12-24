import "./library.css";
import { useState, useRef } from "react";
import { GAMES } from "@/lib/lobby-map";
import {
  checkVersion,
  library,
  MAX_ZIP,
  parseZip,
  policy,
  type Pack,
} from "@/modules/library/packages";
import { GameArt, Edition } from "@/themes";
import { Back } from "@/components/screens/Back";
import { useLibrary } from "@/modules/library/shelf";
type State = ReturnType<typeof useLibrary>;
export function Player({ game, back }: { game: Pack; back: () => void }) {
  return (
    <div className="module-player">
      <header>
        <Back to="Lobby" onClick={back} />
        {game.name} · v{game.version}
      </header>
      <iframe
        title={game.name}
        sandbox="allow-scripts"
        referrerPolicy="no-referrer"
        srcDoc={policy + game.html}
      />
    </div>
  );
}
export function Library({ state: s }: { state: State }) {
  const file = useRef<HTMLInputElement>(null);
  const [pending, ask] = useState<Pack | { remove: string; version: number; name: string } | null>(
    null,
  );
  const [status, tell] = useState("");
  const [busy, wait] = useState(false);
  const old = pending && "id" in pending ? s.packs.find((g) => g.id === pending.id) : undefined;
  async function inspect(f: File) {
    wait(true);
    ask(null);
    tell("");
    try {
      if (f.size > MAX_ZIP) throw Error("ZIP exceeds 8 MiB.");
      const game = parseZip(new Uint8Array(await f.arrayBuffer()));
      checkVersion(
        game,
        s.packs.find((g) => g.id === game.id),
      );
      ask(game);
    } catch (e) {
      tell("Cannot install. " + (e instanceof Error ? e.message : "Invalid archive."));
    } finally {
      wait(false);
    }
  }
  async function commit() {
    if (!pending) return;
    wait(true);
    try {
      const rows = await library(pending);
      s.set(rows);
      if ("id" in pending) s.select(pending.id);
      tell(pending.name + ("remove" in pending ? " removed." : old ? " updated." : " installed."));
    } catch (e) {
      tell(e instanceof Error ? e.message : "Storage failed. No changes saved.");
    } finally {
      wait(false);
      ask(null);
    }
  }
  return (
    <main className="game-library">
      <Back to="Lobby" onClick={() => s.show("lobby")} />
      <div className="shelves">
        <h1>Game library</h1>
        <section>
          <h2>Game packs</h2>
          <input
            ref={file}
            type="file"
            hidden
            accept=".zip"
            aria-label="Game ZIP"
            onChange={(e) => {
              const f = e.target.files?.[0];
              e.target.value = "";
              if (f) void inspect(f);
            }}
          />
          <button className="sun" disabled={busy} onClick={() => file.current?.click()}>
            + Install or update ZIP
          </button>
          <p>Use trusted offline packs only · 8 MiB max</p>
          {pending && (
            <article>
              <strong>
                {pending.name} · v{pending.version}
              </strong>
              <p>
                {"remove" in pending
                  ? "Remove this pack from this browser?"
                  : old
                    ? "Replace " + old.name + " v" + old.version + "?"
                    : pending.blurb}
              </p>
              <button className="sun" disabled={busy} onClick={commit}>
                {"remove" in pending ? "Confirm removal" : old ? "Replace" : "Install"}
              </button>{" "}
              <button disabled={busy} onClick={() => ask(null)}>
                Cancel
              </button>
            </article>
          )}
          <p role="status">{status || s.error}</p>
          {s.packs.map((g) => (
            <div key={g.id}>
              <Edition index={g.icon} />
              <b>
                {g.name} · v{g.version}
              </b>
              <button onClick={() => s.show(g)}>Launch</button>
              <button
                disabled={busy}
                onClick={() => ask({ remove: g.id, name: g.name, version: g.version })}
              >
                Remove
              </button>
            </div>
          ))}
        </section>
        <section>
          <h2>Core bundle</h2>
          <p>Choose which titles appear in the lounge.</p>
          {GAMES.map((g) => (
            <div key={g.id}>
              <GameArt id={g.id} />
              <b>
                {g.name}
                {g.locked ? " · Locked" : ""}
              </b>
              <button onClick={() => s.toggle(g.id)}>
                {s.hidden.includes(g.id) ? "Restore" : "Hide"}
              </button>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}
