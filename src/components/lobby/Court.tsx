import { Edition } from "@/themes";
import { Back } from "@/components/screens/Back";
import { useEffect, useRef, type ReactNode } from "react";
import { useGame } from "@/hooks/use-game";
import { formatChips } from "@/lib/lobby-map";
import "./court.css";

export function Treasure({ index }: { index: number }) {
  return (
    <span
      aria-hidden
      className="treasure"
      style={{
        backgroundPosition:
          ((index % 4) * 100) / 3 + "% " + (Math.floor(index / 4) * 100) / 3 + "%",
      }}
    />
  );
}
export function Court({
  title,
  parent = "Lobby",
  onClose,
  children,
  kind,
}: {
  title: string;
  parent?: string;
  onClose: () => void;
  children: ReactNode;
  kind: string;
}) {
  const { coins, diamonds } = useGame();
  const back = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    back.current?.focus({ preventScroll: true });
  }, [title]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [onClose]);
  return (
    <main className={"court " + kind} aria-label={title}>
      <header>
        <Back ref={back} to={parent} onClick={onClose} />
        <h1>{title}</h1>
        <aside>
          <Treasure index={12} />
          {formatChips(coins)}
          <Treasure index={10} />
          {diamonds.toLocaleString()}
        </aside>
      </header>
      {children}
    </main>
  );
}
export const recipients = [
  { name: "Neon", avatar: 1 },
  { name: "Sylva", avatar: 7 },
  { name: "Ria", avatar: 11 },
];
export function GiftArt({ index }: { index: number }) {
  return index >= 12 ? <Edition index={index - 12} /> : <Treasure index={index} />;
}
