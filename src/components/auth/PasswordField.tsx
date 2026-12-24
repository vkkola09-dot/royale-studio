import { Eye, EyeOff, Lock } from "lucide-react";
import { useState, type ComponentProps } from "react";

import { AuthField } from "./AuthShell";

/** Password box with the eye button that shows or hides what was typed. */
export function PasswordField({ label, ...props }: ComponentProps<"input"> & { label: string }) {
  const [shown, setShown] = useState(false);
  const Icon = shown ? EyeOff : Eye;
  return (
    <AuthField
      icon={Lock}
      label={label}
      type={shown ? "text" : "password"}
      trailing={
        <button
          type="button"
          onClick={() => setShown((v) => !v)}
          aria-label={shown ? "Hide password" : "Show password"}
          aria-pressed={shown}
          className="absolute right-2 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-md text-auth-field-muted hover:text-auth-field-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary"
        >
          <Icon className="size-5" />
        </button>
      }
      {...props}
    />
  );
}
