import { useTheme, ThemePicker, shareText } from "@/themes";
import { useQueryClient } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import {
  Palette,
  Languages,
  LogOut,
  Share2,
  SlidersHorizontal,
  Star,
  Trash2,
  UserCog,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Switch } from "@/components/screens/kit";
import { Branch, Choice } from "@/components/screens/Branch";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useGame } from "@/hooks/use-game";
import { LANGUAGES, TOGGLES, usePlayer } from "@/hooks/use-player";
import { PLAYER_ID } from "@/lib/player-data";
import { copyText, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/settings")({
  head: () =>
    pageHead(
      "Settings — Royale Studio",
      "Language, sound, alerts and account options for Royale Studio.",
    ),
  component: SettingsScreen,
});

const linkRow =
  "ice-card flex w-full cursor-pointer items-center gap-3 px-3 py-2.5 text-left font-bold transition hover:border-frost hover:brightness-125";

function SettingsScreen() {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const [page, setPage] = useState<"Themes" | "Language" | "Sound & alerts" | "Account" | null>(
    null,
  );
  const queryClient = useQueryClient();
  const { signOut } = useGame();
  const { language, setLanguage, toggles, setToggle, reset } = usePlayer();
  const [rating, setRating] = useState<number | null>(null);
  const [rateOpen, setRateOpen] = useState(false);
  const [confirm, setConfirm] = useState<"logout" | "delete" | null>(null);

  const leave = (message: string) => {
    signOut();
    reset();
    queryClient.removeQueries({ queryKey: ["realm"] });
    toast(message);
    void navigate({ to: "/" });
  };

  const share = `My player ID is ${PLAYER_ID}`;

  return (
    <Branch
      title={page ?? "Settings"}
      parent={page ? "Settings" : "Lobby"}
      blocked={rateOpen || !!confirm}
      back={() => (page ? setPage(null) : void navigate({ to: "/lobby" }))}
    >
      {!page && (
        <nav aria-label="Settings">
          <Choice
            label="Themes"
            hint={theme.name}
            icon={<Palette />}
            choose={() => setPage("Themes")}
          />
          <Choice
            label="Language"
            hint={LANGUAGES.find((l) => l.id === language)?.label ?? "English"}
            icon={<Languages />}
            choose={() => setPage("Language")}
          />
          <Choice
            label="Sound & alerts"
            hint="Music, notifications and vibration"
            icon={<SlidersHorizontal />}
            choose={() => setPage("Sound & alerts")}
          />
          <Choice
            label="Account"
            hint="Player ID, sharing and sign out"
            icon={<UserCog />}
            choose={() => setPage("Account")}
          />
        </nav>
      )}
      {page === "Themes" && <ThemePicker />}
      {page === "Language" && (
        <section aria-label="Language">
          <div role="radiogroup" aria-label="Language" className="flex flex-col gap-2">
            {LANGUAGES.map((item) => (
              <button
                key={item.id}
                type="button"
                role="radio"
                aria-checked={language === item.id}
                className="ice-card flex cursor-pointer items-center justify-between px-4 py-2.5 text-lg font-bold transition hover:border-frost aria-checked:border-gold aria-checked:text-gold"
                onClick={() => {
                  setLanguage(item.id);
                  toast.success(`Language set to ${item.label}`);
                }}
              >
                {item.label}
                <span
                  className="size-3 rounded-full border border-current"
                  data-on={language === item.id}
                  style={language === item.id ? { background: "currentColor" } : undefined}
                />
              </button>
            ))}
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            Your choice is saved. Translated screens are not added yet, so the game stays in English
            for now.
          </p>
        </section>
      )}

      {page === "Sound & alerts" && (
        <section aria-label="Sound & alerts">
          <ul className="flex flex-col gap-2">
            {TOGGLES.map((item) => (
              <li key={item.id} className="ice-card flex items-center gap-3 px-4 py-2.5">
                <div className="min-w-0 flex-1">
                  <div id={`toggle-${item.id}`} className="font-bold">
                    {item.label}
                  </div>
                  <div className="truncate text-xs text-muted-foreground">{item.hint}</div>
                </div>
                <span className="w-7 text-right text-xs font-bold text-muted-foreground">
                  {toggles[item.id] ? "On" : "Off"}
                </span>
                <Switch
                  checked={toggles[item.id]}
                  labelledBy={`toggle-${item.id}`}
                  onChange={(on) => setToggle(item.id, on)}
                />
              </li>
            ))}
          </ul>
        </section>
      )}

      {page === "Account" && (
        <section aria-label="Account">
          <div className="flex flex-col gap-2">
            <button type="button" className={linkRow} onClick={() => setRateOpen(true)}>
              <Star className="size-5 text-gold" /> Rate Us
            </button>
            <button type="button" className={linkRow} onClick={() => setConfirm("delete")}>
              <Trash2 className="size-5 text-destructive" /> Delete Account
            </button>
          </div>

          <div className="ice-card mt-4 p-3 text-center">
            <div className="text-xs text-muted-foreground">Player ID</div>
            <div className="mb-2 font-bold tracking-wider">{PLAYER_ID}</div>
            <div className="flex flex-wrap justify-center gap-2">
              <button className="g-btn" onClick={() => shareText(share)}>
                <Share2 className="g-ico" /> Share Player ID
              </button>
              <button
                type="button"
                className="g-btn"
                data-tone="ghost"
                onClick={async () => {
                  if (await copyText(PLAYER_ID)) toast.success("Player ID copied");
                  else toast.error("Couldn't copy. Select the ID and copy it by hand.");
                }}
              >
                Copy
              </button>
            </div>
          </div>

          <div className="mt-4 text-center">
            <button
              type="button"
              className="g-btn"
              data-tone="ghost"
              onClick={() => setConfirm("logout")}
            >
              <LogOut className="g-ico" /> Log Out
            </button>
          </div>
        </section>
      )}
      <Dialog open={rateOpen} onOpenChange={setRateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Rate Royale Studio</DialogTitle>
            <DialogDescription>How are the tables treating you?</DialogDescription>
          </DialogHeader>
          <div role="radiogroup" aria-label="Rating" className="flex justify-center gap-2">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                role="radio"
                aria-checked={rating === n}
                aria-label={`${n} star${n === 1 ? "" : "s"}`}
                className="cursor-pointer p-1 transition hover:scale-110"
                onClick={() => setRating(n)}
              >
                <Star
                  className="size-9 text-gold"
                  fill={rating !== null && n <= rating ? "currentColor" : "none"}
                />
              </button>
            ))}
          </div>
          <div className="text-center">
            <button
              type="button"
              className="g-btn"
              disabled={rating === null}
              onClick={() => {
                setRateOpen(false);
                toast.success("Thanks for rating! Store reviews aren't connected yet.");
              }}
            >
              Submit
            </button>
          </div>
        </DialogContent>
      </Dialog>

      <AlertDialog open={confirm !== null} onOpenChange={(open) => !open && setConfirm(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {confirm === "delete" ? "Delete your account?" : "Log out?"}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {confirm === "delete"
                ? "Your chips, diamonds, friends and progress on this device will be cleared and you will be signed out."
                : "You will return to the sign-in screen. Progress on this device is cleared."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Stay</AlertDialogCancel>
            <AlertDialogAction
              onClick={() =>
                leave(
                  confirm === "delete"
                    ? "Your data on this device was cleared"
                    : "You're logged out",
                )
              }
            >
              {confirm === "delete" ? "Delete account" : "Log out"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Branch>
  );
}
