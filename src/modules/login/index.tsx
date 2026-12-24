import { Back } from "@/components/screens/Back";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Mail } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { AuthField, AuthShell, authButton } from "@/components/auth/AuthShell";
import { PasswordField } from "@/components/auth/PasswordField";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useGame } from "@/hooks/use-game";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Log In — Royale Studio" },
      {
        name: "description",
        content: "Log in with your email to get back to your Royale Studio tables.",
      },
      { property: "og:title", content: "Log In — Royale Studio" },
      {
        property: "og:description",
        content: "Log in with your email to get back to your Royale Studio tables.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Login,
});

function Login() {
  const navigate = useNavigate();
  const { signIn } = useGame();
  const [forgotOpen, setForgotOpen] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email") ?? "");
    signIn(email.split("@")[0] ?? "");
    void navigate({ to: "/lobby" });
  };

  const sendReset = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setForgotOpen(false);
    toast("Password reset emails aren't connected yet.");
  };

  return (
    <AuthShell dealer="gift">
      <Back to="Welcome" onClick={() => void navigate({ to: "/" })} />
      <form onSubmit={submit} className="flex w-full max-w-sm flex-col gap-4">
        <h1 className="auth-heading text-center text-3xl">Log In</h1>
        <p className="text-sm text-center">Preview only · Use sample details.</p>
        <AuthField
          icon={Mail}
          label="Email address"
          name="email"
          type="email"
          autoComplete="email"
          required
        />
        <PasswordField label="Password" name="password" autoComplete="current-password" required />
        <button
          type="button"
          onClick={() => setForgotOpen(true)}
          className="auth-note -mt-1 self-end text-sm hover:text-foreground hover:underline"
        >
          Forgot password?
        </button>
        <button type="submit" className={cn(authButton.base, authButton.blue, "h-12 rounded-lg")}>
          Log In
        </button>
        <p className="auth-note text-center text-sm">
          Don't have an account?{" "}
          <Link
            to="/signup"
            className="font-bold text-foreground underline-offset-4 hover:underline"
          >
            Sign Up
          </Link>
        </p>
      </form>

      <Dialog open={forgotOpen} onOpenChange={setForgotOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reset your password</DialogTitle>
            <DialogDescription>
              Enter your email and we'll send you a link to choose a new password.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={sendReset} className="flex flex-col gap-3">
            <AuthField
              icon={Mail}
              label="Email address"
              name="reset-email"
              type="email"
              autoComplete="email"
              required
            />
            <button
              type="submit"
              className={cn(authButton.base, authButton.blue, "h-12 rounded-lg")}
            >
              Send reset link
            </button>
          </form>
        </DialogContent>
      </Dialog>
    </AuthShell>
  );
}
