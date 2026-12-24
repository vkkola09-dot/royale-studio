import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Edition, GameArt, Host, useTheme } from "@/themes";
import type { GameId } from "@/lib/lobby-map";
import type { useLibrary } from "@/modules/library/shelf";
import { core } from "@/modules/library/packages";

function Water({ still }: { still: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!,
      ctx = canvas.getContext("2d");
    if (!ctx || still) return;
    let frame = 0,
      last = 0,
      t = 0,
      x = 0,
      y = 0,
      px = -100,
      py = -100;
    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const rotated = r.width < r.height;
      px = 960 * (rotated ? (e.clientY - r.top) / r.height : (e.clientX - r.left) / r.width);
      py = 540 * (rotated ? 1 - (e.clientX - r.left) / r.width : (e.clientY - r.top) / r.height);
    };
    function tick(now: number) {
      frame = requestAnimationFrame(tick);
      if (now - last < 32) return;
      t += Math.min(60, now - last) * 0.001;
      last = now;
      const c = ctx!;
      c.clearRect(0, 0, 960, 540);
      x += (px - x) * 0.12;
      y += (py - y) * 0.12;
      for (let i = 0; i < 58; i++) {
        const a = (i * 117 + t * (9 + (i % 17))) % 515,
          b = (i * 157 + Math.sin(t * 0.8 + i) * 20 + 960) % 960;
        const r = 1 + (i % 7) ** 2 * 0.19;
        const dx = b - x,
          dy = 515 - a - y,
          k = Math.max(0, 1 - Math.hypot(dx, dy) / 110);
        c.save();
        c.translate(b + dx * k, 515 - a + dy * k);
        c.globalAlpha = 0.36 * Math.min(1, a / 45, (515 - a) / 65);
        c.strokeStyle = "#b4efff";
        c.beginPath();
        c.arc(0, 0, r, 0, Math.PI * 2);
        c.stroke();
        c.fillStyle = "#fff";
        c.beginPath();
        c.arc(-r * 0.34, -r * 0.45, r * 0.22, 0, Math.PI * 2);
        c.fill();
        c.restore();
      }
      // Two schools follow gently offset currents, turning away from the pointer.
      for (let i = 0; i < 14; i++) {
        const dir = i < 7 ? 1 : -1;
        const u = ((t * 34 + (i % 7) * 26 + Math.sin(i * 6.8 + t) * 8) % 1280) - 150;
        const fx = dir > 0 ? u : 960 - u,
          fy = (dir > 0 ? 410 : 110) + Math.sin(t * 0.65 + i * 9) * 16 + Math.sin(u * 0.014) * 17;
        const near = Math.max(0, 1 - Math.hypot(fx - x, fy - y) / 130);
        c.save();
        c.translate(fx, fy + near * (fy > y ? 34 : -34));
        c.rotate(Math.sin(t + i) * 0.14);
        const size = 0.44 + (i % 3) * 0.14;
        c.scale(size * dir, size);
        c.globalAlpha = 0.38;
        c.fillStyle = i % 3 ? "#aee8ff" : "#ffd68a";
        c.beginPath();
        c.moveTo(15, 0);
        c.quadraticCurveTo(4, -9, -9, 0);
        c.quadraticCurveTo(4, 9, 15, 0);
        c.moveTo(-8, 0);
        c.lineTo(-16, -5 + Math.sin(t * 6 + i) * 2);
        c.lineTo(-16, 5);
        c.fill();
        c.restore();
      }
    }
    window.addEventListener("pointermove", move);
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
    };
  }, [still]);
  return <canvas className="water" ref={ref} width={960} height={540} aria-hidden />;
}
type State = ReturnType<typeof useLibrary>;
export function Current({
  s,
  open,
  paused,
}: {
  s: State;
  open: (id: GameId) => void;
  paused: boolean;
}) {
  const { theme } = useTheme();
  const [still, freeze] = useState(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    try {
      return reduced || localStorage.getItem("lounge-pause") === "yes";
    } catch {
      return reduced;
    }
  });
  const { titles, select } = s,
    n = titles.length;
  const index = Math.max(
    0,
    titles.findIndex((g) => g.id === s.active),
  );
  const step = (d: number) => {
    if (n) select(titles[(index + d + n) % n]!.id);
  };
  const start = useRef<number | null>(null),
    swiped = useRef(false);
  const point = (e: React.PointerEvent) =>
    window.matchMedia("(orientation: portrait) and (max-width:900px)").matches
      ? e.clientY
      : e.clientX;
  const active = titles[index];
  return (
    <div className="current" data-still={still || paused}>
      <Water still={still || paused} />
      <Host />
      <div className="signature">
        <small>ROYALE STUDIO</small>
        <h1>{theme.name} Lounge</h1>
      </div>
      <section
        className="drift"
        aria-label="Game carousel"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            e.preventDefault();
            step(e.key === "ArrowRight" ? 1 : -1);
            e.currentTarget.focus();
          }
        }}
        onPointerDown={(e) => {
          if (e.target instanceof Element) e.target.setPointerCapture(e.pointerId);
          start.current = point(e);
          swiped.current = false;
        }}
        onPointerCancel={() => (start.current = null)}
        onPointerUp={(e) => {
          if (start.current !== null && Math.abs(point(e) - start.current) > 28) {
            swiped.current = true;
            step(point(e) < start.current ? 1 : -1);
          }
          start.current = null;
        }}
        onClickCapture={(e) => {
          if (swiped.current && e.detail) {
            e.stopPropagation();
            swiped.current = false;
          }
        }}
      >
        {titles.map((game, i) => {
          let pos = (i - index + n) % n;
          if (pos > n / 2) pos -= n;
          if (Math.abs(pos) > 2) return null;
          const pack = "html" in game,
            locked = !pack && game.locked;
          const offset = n === 2 ? pos * 23 - 11.5 : pos * 21.4;
          const lane = Math.abs(pos);
          return (
            <div
              key={game.id}
              aria-hidden={lane > 1}
              className="lane"
              style={
                {
                  "--x": offset + "em",
                  "--turn": pos * 7 + "deg",
                  "--depth": 1 - lane * 0.18,
                  "--rise": lane * 2 + "em",
                  "--lag": -(i % 5) * 1.27 + "s",
                  opacity: lane > 1 ? 0 : 1,
                  pointerEvents: lane > 1 ? "none" : "auto",
                  zIndex: 4 - lane,
                } as CSSProperties
              }
            >
              <button
                className="float-title"
                tabIndex={lane > 1 ? -1 : 0}
                data-focus={pos === 0}
                data-id={game.id}
                aria-label={game.name}
                onClick={() => {
                  select(game.id);
                  if (pack) s.show(game);
                  else open(game.id);
                }}
              >
                <small>
                  {pack
                    ? "EXPANSION"
                    : core.some((g) => g.id === game.id)
                      ? "CORE SERIES"
                      : "UPCOMING"}
                </small>
                {pack ? <Edition index={game.icon} /> : <GameArt id={game.id} />}
                <b>{game.name}</b>
                <span className="tagline">{game.blurb}</span>
                <span className="action">
                  {pack ? "Launch" : locked ? "Locked" : "View rooms"} <span>›</span>
                </span>
              </button>
            </div>
          );
        })}
        {!n && (
          <button className="empty" onClick={() => s.show("library")}>
            Choose games in Library
          </button>
        )}
      </section>
      <div className="scrub">
        <button aria-label="Previous game" disabled={n < 2} onClick={() => step(-1)}>
          ‹
        </button>
        <span aria-live="polite" aria-label={active?.name}>
          {String(n ? index + 1 : 0).padStart(2, "0")} <i /> {String(n).padStart(2, "0")}
        </span>
        <button aria-label="Next game" disabled={n < 2} onClick={() => step(1)}>
          ›
        </button>
      </div>
      <button
        className="still"
        aria-label={still ? "Resume motion" : "Pause motion"}
        onClick={() => {
          freeze(!still);
          try {
            localStorage.setItem("lounge-pause", still ? "no" : "yes");
          } catch {}
        }}
      >
        {still ? "▷" : "Ⅱ"}
      </button>
    </div>
  );
}
