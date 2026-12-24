import { useEffect, useState } from "react";
import { GAMES } from "@/lib/lobby-map";
import { library, type Pack } from "@/modules/library/packages";

function saved(): string[] {
  try {
    const list = JSON.parse(localStorage.getItem("hidden-titles") || "[]");
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}
export function useLibrary() {
  const [packs, set] = useState<Pack[]>([]);
  const [hidden, hide] = useState(saved);
  const [error, report] = useState("");
  const [active, select] = useState("rummy");
  const [view, show] = useState<"lobby" | "library" | Pack>("lobby");
  useEffect(() => {
    let valid = true;
    library()
      .then((rows) => {
        if (valid) set(rows);
      })
      .catch(() => report("Game storage unavailable in this browser."));
    return () => {
      valid = false;
    };
  }, [view]);
  function toggle(id: string) {
    const next = hidden.includes(id) ? hidden.filter((x) => x !== id) : [...hidden, id];
    hide(next);
    try {
      localStorage.setItem("hidden-titles", JSON.stringify(next));
    } catch {
      report("Visibility applies only to this session.");
    }
  }
  const titles = [...GAMES.filter((g) => !hidden.includes(g.id)), ...packs];
  return { packs, set, hidden, toggle, active, select, view, show, titles, error };
}
