import { CloudOff, RefreshCw, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
export { PlayerFace } from "@/modules/frames/PlayerFace";
export type Tone = "gold" | "aqua" | "ruby" | "violet" | "green" | "ice";

/** Glossy round badge that holds an icon. */
export function Orb({
  icon: Icon,
  tone = "gold",
  className,
}: {
  icon: LucideIcon;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span className={cn("orb size-11", className)} data-tone={tone} aria-hidden="true">
      <Icon className="size-[52%]" strokeWidth={2.4} />
    </span>
  );
}

export function Tabs<T extends string>({
  tabs,
  value,
  onChange,
  label,
  className,
}: {
  tabs: ReadonlyArray<{ id: T; label: string; count?: number }>;
  value: T;
  onChange: (id: T) => void;
  label: string;
  className?: string;
}) {
  return (
    <div role="tablist" aria-label={label} className={cn("realm-tabs", className)}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          aria-selected={value === tab.id}
          className="realm-tab"
          onClick={() => onChange(tab.id)}
        >
          {tab.label}
          {tab.count !== undefined && tab.count > 0 && (
            <span className="realm-count">{tab.count}</span>
          )}
        </button>
      ))}
    </div>
  );
}

export function LoadingRows({ rows = 4, label = "Loading" }: { rows?: number; label?: string }) {
  return (
    <div role="status" aria-label={label} className="flex flex-col gap-3">
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="realm-skeleton h-16" />
      ))}
    </div>
  );
}

export function ErrorBlock({ what, onRetry }: { what: string; onRetry: () => void }) {
  return (
    <div role="alert" className="flex flex-col items-center gap-3 py-10 text-center">
      <Orb icon={CloudOff} tone="ruby" className="size-14" />
      <p className="text-lg font-bold">We couldn't load {what}.</p>
      <p className="text-sm text-muted-foreground">Check your connection and try again.</p>
      <button type="button" className="g-btn" onClick={onRetry}>
        <RefreshCw className="g-ico" /> Try again
      </button>
    </div>
  );
}

export function EmptyBlock({
  icon,
  title,
  body,
  children,
}: {
  icon: LucideIcon;
  title: string;
  body?: string;
  children?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center gap-3 py-10 text-center">
      <Orb icon={icon} tone="ice" className="size-14" />
      <p className="text-lg font-bold">{title}</p>
      {body && <p className="max-w-sm text-sm text-muted-foreground">{body}</p>}
      {children}
    </div>
  );
}

export function Switch({
  checked,
  onChange,
  labelledBy,
}: {
  checked: boolean;
  onChange: (on: boolean) => void;
  labelledBy: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-labelledby={labelledBy}
      className="g-switch text-lg"
      onClick={() => onChange(!checked)}
    />
  );
}
