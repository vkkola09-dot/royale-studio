import { unzipSync } from "fflate";
import { z } from "zod";
import { GAMES } from "@/lib/lobby-map";

export const MAX_ZIP = 8 * 1024 * 1024;
export const core = GAMES.filter((g) => !g.locked);
const manifest = z
  .object({
    schema: z.literal(1),
    id: z.string().regex(/^[a-z][a-z0-9-]{1,39}$/),
    version: z.number().int().positive().max(2147483647),
    name: z.string().trim().min(1).max(22),
    blurb: z.string().trim().min(1).max(80),
    icon: z.number().int().min(0).max(11),
  })
  .strict();
export type Pack = z.infer<typeof manifest> & { html: string };
export function parseZip(bytes: Uint8Array): Pack {
  if (bytes.length > MAX_ZIP) throw Error("ZIP exceeds 8 MiB.");
  const seen = new Set<string>();
  const files = unzipSync(bytes, {
    filter: (f) => {
      const limit = f.name === "game.json" ? 4096 : f.name === "index.html" ? MAX_ZIP : 0;
      if (
        !limit ||
        seen.has(f.name) ||
        !f.originalSize ||
        f.originalSize > limit ||
        f.size > MAX_ZIP
      )
        throw Error("Expected only game.json and index.html at the ZIP root.");
      seen.add(f.name);
      return true;
    },
  });
  const decoder = new TextDecoder("utf-8", { fatal: true });
  const meta = files["game.json"],
    entry = files["index.html"];
  if (!meta || !entry) throw Error("Missing game.json or index.html.");
  const result = manifest.safeParse(JSON.parse(decoder.decode(meta)));
  if (!result.success) throw Error("Invalid game.json. Check the package guide.");
  const game = result.data;
  if (GAMES.some((g) => g.id === game.id)) throw Error("That ID belongs to the core bundle.");
  const html = decoder.decode(entry);
  if (!/<body[\s>]/i.test(html)) throw Error("Include a body in index.html.");
  return { ...game, html };
}
export function checkVersion(next: Pack, current?: Pack) {
  if (current && next.version <= current.version)
    throw Error("Already installed. Choose a higher version.");
}
// A single transaction compares the stored version and replaces the record.
// No uninstall window or partial entry if a write fails.
export function library(change?: Pack | { remove: string; version: number }) {
  return new Promise<Pack[]>((resolve, reject) => {
    const request = indexedDB.open("royale-modules", 1);
    request.onupgradeneeded = () => request.result.createObjectStore("games", { keyPath: "id" });
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      const db = request.result;
      const tx = db.transaction("games", change ? "readwrite" : "readonly");
      const store = tx.objectStore("games");
      let rows: Pack[] = [],
        problem: unknown;
      const read = () => {
        const list = store.getAll();
        list.onsuccess = () => {
          rows = list.result;
        };
      };
      tx.oncomplete = () => {
        db.close();
        resolve(rows);
      };
      tx.onabort = () => {
        db.close();
        reject(problem ?? tx.error);
      };
      if (!change) return read();
      const id = "remove" in change ? change.remove : change.id;
      const get = store.get(id);
      get.onsuccess = () => {
        try {
          if ("remove" in change) {
            if (get.result?.version !== change.version)
              throw Error("This game changed. Reopen the library.");
            store.delete(id);
          } else {
            checkVersion(change, get.result);
            store.put(change);
          }
          read();
        } catch (e) {
          problem = e;
          tx.abort();
        }
      };
    };
  });
}
export const policy = `<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; media-src data: blob:; font-src data:; base-uri 'none'; form-action 'none'">`;
