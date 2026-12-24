import { Host } from "@/themes";
import { Back } from "@/components/screens/Back";
import { ChevronRight } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import "./Branch.css";

export function Branch({
  title,
  parent,
  back,
  children,
  blocked = false,
}: {
  title: string;
  parent: string;
  back: () => void;
  children: ReactNode;
  blocked?: boolean;
}) {
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    button.current?.focus({ preventScroll: true });
  }, [title]);
  useEffect(() => {
    if (blocked) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") back();
    };
    window.addEventListener("keydown", key, true);
    return () => window.removeEventListener("keydown", key, true);
  }, [blocked, back]);
  return (
    <main className="branch realm" aria-label={title}>
      <Host />
      <Back ref={button} to={parent} onClick={back} />
      <div className="branch-page" key={title}>
        <h1>{title}</h1>
        {children}
      </div>
    </main>
  );
}
export function Choice({
  label,
  hint,
  icon,
  choose,
}: {
  label: string;
  hint: string;
  icon: ReactNode;
  choose: () => void;
}) {
  return (
    <button className="branch-choice" aria-label={label} onClick={choose}>
      <span aria-hidden>{icon}</span>
      <div>
        {label}
        <small>{hint}</small>
      </div>
      <ChevronRight />
    </button>
  );
}
