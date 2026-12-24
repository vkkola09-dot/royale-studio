import type { ComponentProps, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

import {Host} from "@/themes";
import { cn } from "@/lib/utils";
export function AuthShell({ children }: { dealer: "fan" | "gift"; children: ReactNode }) {
  return (
    <main className="palace" ><Host/>
      <div className="entry">{children}</div>
    </main>
  );
}

export function AuthField({
  icon: Icon,
  label,
  trailing,
  className,
  ...props
}: ComponentProps<"input"> & { icon: LucideIcon; label: string; trailing?: ReactNode }) {
  return (
    <label className="relative block">
      <span className="sr-only">{label}</span>
      <Icon className="pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-auth-field-muted" />
      <input
        placeholder={label}
        className={cn(
          "h-12 w-full rounded-lg border border-transparent bg-auth-field pl-11 pr-11 text-base text-auth-field-foreground shadow-md outline-hidden placeholder:text-auth-field-muted focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-primary/40",
          className,
        )}
        {...props}
      />
      {trailing}
    </label>
  );
}

export const authButton = {
  base: "flex h-13 w-full items-center justify-center gap-2.5 rounded-xl px-4 text-base font-semibold shadow-lg transition hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0 active:brightness-95 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring",
  white: "bg-auth-field text-auth-field-foreground",
  blue: "bg-primary text-primary-foreground",
  soft: "bg-secondary text-secondary-foreground",
} as const;

