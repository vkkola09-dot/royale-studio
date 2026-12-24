import { createContext, useContext, useLayoutEffect, useState, type ReactNode } from "react";
const themes = ["Starlight", "Ocean", "Garden"].map((name, index) => ({
  name,
  index,
  id: name.toLowerCase(),
}));
const Context = createContext({ theme: themes[0]!, pick: (_i: number) => {} });
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, set] = useState(() => {
    try {
      return themes.find((t) => t.id === localStorage.getItem("studio-theme")) ?? themes[0]!;
    } catch {
      return themes[0]!;
    }
  });
  useLayoutEffect(() => {
    document.documentElement.dataset["theme"] = theme.id;
    try {
      localStorage.setItem("studio-theme", theme.id);
    } catch {}
  }, [theme]);
  return (
    <Context.Provider value={{ theme, pick: (i) => set(themes[i]!) }}>{children}</Context.Provider>
  );
}
export const useTheme = () => useContext(Context);
export function ThemePicker() {
  const { theme, pick } = useTheme();
  return (
    <div className="switch-theme" role="group" aria-label="Theme">
      {themes.map((t) => (
        <button key={t.id} aria-pressed={theme === t} onClick={() => pick(t.index)}>
          <Edition index={4 * t.index} />
          {t.name}
        </button>
      ))}
    </div>
  );
}
export function Edition({ index }: { index: number }) {
  return (
    <span
      aria-hidden
      className="treasure edition"
      style={{
        backgroundPosition:
          ((index % 4) * 100) / 3 + "% " + (Math.floor(index / 4) * 100) / 3 + "%",
      }}
    />
  );
}
export function Host() {
  return (
    <span
      aria-hidden
      className="studio-host"
      style={{ backgroundPosition: useTheme().theme.index * 50 + "% center" }}
    />
  );
}
export function GameArt({ id }: { id: string }) {
  return <Edition index={12 + ({ "teen-patti": 0, rummy: 1, poker: 2 }[id] ?? 3)} />;
}
export async function shareText(text: string) {
  try {
    if (navigator.share) return await navigator.share({ text });
    await navigator.clipboard.writeText(text);
    window.alert("Copied to clipboard");
  } catch (e) {
    if ((e as Error).name !== "AbortError") window.prompt("Copy this text", text);
  }
}
