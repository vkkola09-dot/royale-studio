import { Back } from "@/components/screens/Back";
import { useNavigate } from "@tanstack/react-router";
import { Coins, Gem } from "lucide-react";
import type { ReactNode } from "react";

import { useGame } from "@/hooks/use-game";
import { LOBBY, formatChips } from "@/lib/lobby-map";

/** Shared frame for every menu screen: aurora sky, top bar with balances. */
export function ScreenShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  const navigate = useNavigate();
  const { coins, diamonds } = useGame();

  return (
    <main className="realm">
      <div className="realm-sky" aria-hidden="true">
        <div className="realm-art" style={{ backgroundImage: `url(${LOBBY.url})` }} />
        <div className="realm-aurora" />
        <div className="realm-stars" />
        <svg className="realm-castle" viewBox="0 0 1440 320" preserveAspectRatio="xMidYMax slice">
          <path
            className="realm-castle-far"
            d="M0 250 L140 150 L260 230 L420 110 L560 220 L700 140 L860 235 L1010 120 L1160 225 L1300 160 L1440 240 V320 H0Z"
          />
          <path
            className="realm-castle-keep"
            d="M930 320V210h20v-50l18-44 18 44v50h30v-84h-8l34-70 34 70h-8v84h34v-66l22-50 22 50v66h30v-40l16-36 16 36v40h22v110Z"
          />
          <path
            className="realm-castle-snow"
            d="M0 290 Q180 240 360 282 T720 276 T1080 288 T1440 268 V320 H0Z"
          />
        </svg>
      </div>

      <header className="realm-bar">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
          <Back to="Lobby" onClick={() => void navigate({ to: "/lobby" })} />
          <div className="min-w-0 flex-1">
            <h1 className="gold-text truncate text-2xl leading-tight font-extrabold sm:text-3xl">
              {title}
            </h1>
            <p className="truncate text-xs text-muted-foreground sm:text-sm">{subtitle}</p>
          </div>
          <span aria-label={`Chips: ${formatChips(coins)}`} className="realm-pill">
            <Coins className="size-4 text-gold" /> {formatChips(coins)}
          </span>
          <span aria-label={`Diamonds: ${diamonds}`} className="realm-pill max-sm:hidden">
            <Gem className="size-4 text-frost" /> {diamonds.toLocaleString("en-IN")}
          </span>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 pt-5 pb-24">{children}</div>
    </main>
  );
}
