import { Back } from "@/components/screens/Back";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Mail, User } from "lucide-react";
import type { FormEvent } from "react";

import { AuthField, AuthShell, authButton } from "@/components/auth/AuthShell";
import { PasswordField } from "@/components/auth/PasswordField";
import { useGame } from "@/hooks/use-game";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "Sign Up — Royale Studio" },
      {
        name: "description",
        content: "Create your Royale Studio account and take a seat at the tables.",
      },
      { property: "og:title", content: "Sign Up — Royale Studio" },
      {
        property: "og:description",
        content: "Create your Royale Studio account and take a seat at the tables.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: SignUp,
});

function SignUp() {
  const navigate = useNavigate();
  const { signIn } = useGame();

  const enter = (name: string) => {
    signIn(name);
    void navigate({ to: "/lobby" });
  };
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    enter(String(new FormData(event.currentTarget).get("name") ?? ""));
  };

  return (
    <AuthShell dealer="gift">
      <Back to="Welcome" onClick={() => void navigate({ to: "/" })} />
      <form onSubmit={submit} className="flex w-full max-w-sm flex-col gap-4">
        <h1 className="auth-heading text-center text-3xl">Sign Up</h1>
        <AuthField icon={User} label="Full name" name="name" autoComplete="name" required />
        <p className="text-sm text-center">Preview only · Use sample details.</p>
        <AuthField
          icon={Mail}
          label="Email address"
          name="email"
          type="email"
          autoComplete="email"
          required
        />
        <PasswordField
          label="Create password"
          name="password"
          autoComplete="new-password"
          minLength={6}
          required
        />
        <button type="submit" className={cn(authButton.base, authButton.blue, "h-12 rounded-lg")}>
          Sign Up
        </button>
        <p className="auth-note text-center text-sm">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-bold text-foreground underline-offset-4 hover:underline"
          >
            Log In
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}
