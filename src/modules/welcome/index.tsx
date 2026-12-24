import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Mail, User } from "lucide-react";
import { useState } from "react";

import { ThemePicker } from "@/themes";
import { AuthShell } from "@/components/auth/AuthShell";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useGame } from "@/hooks/use-game";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Royale Studio — Sign in" },
      {
        name: "description",
        content:
          "Sign in or play as a guest to join Teen Patti, Rummy and Poker tables under the aurora.",
      },
      { property: "og:title", content: "Royale Studio — Sign in" },
      {
        property: "og:description",
        content:
          "Sign in or play as a guest to join Teen Patti, Rummy and Poker tables under the aurora.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Welcome,
});

const LEGAL = {
  terms: {
    title: "Terms and Conditions",
    body: "The terms for this game have not been added yet. They will appear here once they are provided.",
  },
  privacy: {
    title: "Privacy Policy",
    body: "The privacy policy for this game has not been added yet. It will appear here once it is provided.",
  },
} as const;

function Welcome() {
  const navigate = useNavigate();
  const { signIn } = useGame();
  const [legal, setLegal] = useState<keyof typeof LEGAL | null>(null);

  const enter = (name: string) => {
    signIn(name);
    void navigate({ to: "/lobby" });
  };

  return (
    <AuthShell dealer="fan">
      <section className="welcome">
        <div className="insignia">✦</div>
        <h1>Royale Studio</h1>
        <div className="filigree">◆</div>
        <button className="royal" onClick={() => enter("Guest")}>
          <User size={21} />
          Continue as Guest
        </button>
        <Link className="email" to="/login">
          <Mail size={20} />
          Sign in with Email
        </Link>
        <ThemePicker />
        <p>
          New here? <Link to="/signup">Create an account</Link>
        </p>
        <small>
          <button onClick={() => setLegal("terms")}>Terms and Conditions</button> ·{" "}
          <button onClick={() => setLegal("privacy")}>Privacy Policy</button>
        </small>
      </section>
      <Dialog open={legal !== null} onOpenChange={(open) => !open && setLegal(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{legal ? LEGAL[legal].title : ""}</DialogTitle>
            <DialogDescription>{legal ? LEGAL[legal].body : ""}</DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </AuthShell>
  );
}
