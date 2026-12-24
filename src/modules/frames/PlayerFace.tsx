import "./frames.css";
import { Edition } from "@/themes";
import { crownMap } from "./catalog";
import { User } from "lucide-react";

import type { FrameId } from "@/hooks/use-player";
import { AVATARS } from "@/lib/lobby-map";
import { cn } from "@/lib/utils";

/** A player's picture inside an optional decorative frame. */
export function PlayerFace({
  avatar,
  frame = "none",
  className,
  label,
}: {
  avatar: number | null;
  frame?: FrameId;
  className?: string;
  label?: string;
}) {
  const crown = crownMap.get(frame);
  const face = avatar === null && !crown ? undefined : AVATARS[avatar ?? 0];
  const cols = crown?.house === 0 ? 4 : 5,
    rows = crown?.house === 0 ? 3 : 5;
  return (
    <span
      className={cn("face-frame size-12", className)}
      data-frame={frame}
      data-house={crown?.house}
    >
      {crown && crown.house >= 5 && (
        <span className={"crest crest" + crown.house}>
          <Edition index={(crown.house - 5) * 4 + crown.cell} />
        </span>
      )}
      {crown && crown.house < 5 && (
        <span
          aria-hidden
          className="regalia"
          style={{
            backgroundSize: cols * 100 + "% " + rows * 100 + "%",
            backgroundPosition:
              ((crown.cell % cols) * 100) / (cols - 1) +
              "% " +
              (Math.floor(crown.cell / cols) * 100) / (rows - 1) +
              "%",
          }}
        />
      )}
      {face ? (
        <span
          className="avatar-face w-full"
          role="img"
          aria-label={label ?? face.name}
          style={face.style}
        />
      ) : (
        <span className="face-blank" role="img" aria-label={label ?? "No picture chosen"}>
          <User className="size-1/2" />
        </span>
      )}
    </span>
  );
}
