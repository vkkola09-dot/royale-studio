import { impact } from "./impact";
import { useEffect, useRef, useState } from "react";

import "./magic.css";

export type Cast = { index: number; target: number; angry: boolean; time: number };
const hues = [
  "#ff4988",
  "#7eefff",
  "#ffba64",
  "#ff315d",
  "#ffda53",
  "#54ffbd",
  "#cefaff",
  "#ffd438",
  "#ff974c",
  "#de70ff",
  "#38ceff",
  "#b791ff",
];
const motifs = ["♥", "❄", "∿", "❀", "◯", "✦", "❄", "★", "✧", "✹", "◆", "♛"];

// Work in the table's own coordinates, including when the phone stage rotates.
function center(node: HTMLElement, root: HTMLElement) {
  let x = node.offsetWidth / 2,
    y = node.offsetHeight / 2;
  for (
    let el: HTMLElement | null = node;
    el && el !== root;
    el = el.offsetParent as HTMLElement | null
  ) {
    x += el.offsetLeft;
    y += el.offsetTop;
  }
  return { x, y };
}
export function Magic({ cast }: { cast: Cast }) {
  const ref = useRef<HTMLDivElement>(null);
  const [layout, refresh] = useState(0);
  useEffect(() => {
    const resize = () => refresh((n) => n + 1);
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);
  useEffect(() => {
    const layer = ref.current!,
      root = layer.parentElement!,
      canvas = layer.querySelector("canvas")!,
      sprite = layer.querySelector("span")!;
    const source = root.querySelector<HTMLElement>("[data-player='3'] .face-frame");
    const dest = root.querySelector<HTMLElement>("[data-player='" + cast.target + "'] .face-frame");
    const ctx = canvas.getContext("2d");
    if (!source || !dest || !ctx) return;
    const { angry } = cast;
    const index = [9, 4, 10, 11, 4, 6, 7, 8, 3, 9, 10, 5][cast.index - 12] ?? cast.index;
    const hue = angry ? "#ff4a21" : hues[index]!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduced ? 0 : angry ? 560 : 1130 + (index % 4) * 140;
    const size = dest.offsetWidth;
    const width = layer.clientWidth,
      height = layer.clientHeight;
    const ratio = Math.min(devicePixelRatio, 2);
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.scale(ratio, ratio);
    const a = center(source, root),
      b = center(dest, root);
    const point = (t: number) => ({
      x:
        a.x +
        (b.x - a.x) * t -
        Math.sin(t * Math.PI) * (b.y - a.y) * (angry ? 0.09 : 0.34) -
        layer.offsetLeft,
      y:
        a.y +
        (b.y - a.y) * t -
        Math.sin(t * Math.PI) * size * (angry ? 0.32 : 0.85 + 0.12 * (index % 4)) +
        Math.sin(t * Math.PI * 4) * size * (index === 8 || index === 9 ? 0.24 : 0) -
        layer.offsetTop,
    });
    const end = point(1);
    const sparks = Array.from({ length: 16 }, (_, i) => ({
      theta: i * 2.4,
      r: 0.48 + Math.random() * 0.83,
      life: 0.42 + Math.random() * 0.57,
    }));
    let frame = 0;
    const start = performance.now();
    sprite.style.width = size * 0.86 + "px";
    function glow(x: number, y: number, r: number, color: string, alpha: number) {
      const gradient = ctx!.createRadialGradient(x, y, 0, x, y, r);
      gradient.addColorStop(0, color);
      gradient.addColorStop(1, color + "00");
      ctx!.globalAlpha = alpha;
      ctx!.fillStyle = gradient;
      ctx!.fillRect(x - r, y - r, 2 * r, 2 * r);
    }
    function draw(now: number) {
      const elapsed = now - start,
        t = duration ? Math.min(1, elapsed / duration) : 1;
      const p = point(t);
      ctx!.clearRect(0, 0, width, height);
      ctx!.globalCompositeOperation = "lighter";
      if (t < 1) {
        for (let i = 1; i < 44; i++) {
          const u = t - i * 0.008;
          if (u < 0) break;
          const q = point(u),
            fade = 1 - i / 44;
          const wave = Math.sin(u * 18 + elapsed * 0.008) * size * 0.14;
          glow(q.x, q.y, size * 0.26, hue, fade * 0.26);
          for (const side of [-1, 1]) {
            glow(
              q.x + wave * side,
              q.y + Math.cos(u * 14) * size * 0.12 * side,
              size * 0.044,
              side === 1 ? hue : "#fffac4",
              fade,
            );
          }
        }
        glow(p.x, p.y, size * 0.85, hue, 0.72);
        sprite.style.transform =
          "translate(" +
          p.x +
          "px," +
          p.y +
          "px) translate(-50%,-50%) rotate(" +
          (angry ? t * 680 : Math.sin(t * 6) * 15) +
          "deg) scale(" +
          (0.55 + Math.sin(t * Math.PI) * 0.74) +
          ")";
      } else {
        const u = reduced ? 1 : Math.min(1, (elapsed - duration) / 1900);
        sprite.style.transform =
          "translate(" +
          end.x +
          "px," +
          end.y +
          "px) translate(-50%,-50%) translate(40%," +
          (angry ? 50 : -59) +
          "%) scale(.64)";
        if (!reduced) {
          glow(end.x, end.y, size * 1.45, hue, 0.85 * Math.pow(1 - u, 4));
          ctx!.save();
          ctx!.translate(end.x, end.y);
          ctx!.scale(size, size);
          impact(ctx!, index, u, angry, hues[index]!);
          ctx!.restore();
          sparks.forEach(({ theta, r, life }, i) => {
            const v = u / life;
            if (v >= 1) return;
            const radius = size * (0.42 + r * (1 - (1 - v) ** 3));
            const angle = theta + (angry ? 0 : v * 0.85);
            const x = end.x + Math.cos(angle) * radius,
              y = end.y + Math.sin(angle) * radius + size * (angry ? v * v : -v * 0.52);
            const color = i % 3 ? hue : "#ffefaa";
            glow(x, y, size * 0.105, color, 1 - v);
            ctx!.globalAlpha = 1 - v;
            ctx!.fillStyle = color;
            if (i % 4 === 0) {
              ctx!.font = "bold " + size * 0.26 + "px Georgia";
              ctx!.textAlign = "center";
              ctx!.fillText(
                angry ? (i % 8 ? "✴" : i % 12 ? "ϟ" : motifs[index]!) : motifs[index]!,
                x,
                y,
              );
            } else {
              ctx!.fillRect(x, y, size * 0.036, size * 0.036);
            }
          });
        }
        if (u >= 1) return;
      }
      frame = requestAnimationFrame(draw);
    }
    const hit = dest.animate(
      reduced
        ? [{}]
        : angry
          ? [
              { transform: "none" },
              { transform: "translateX(-18%) rotate(-14deg) scale(.85)" },
              { transform: "translateX(17%) rotate(12deg)" },
              { transform: "translateX(-10%)" },
              { transform: "none" },
            ]
          : [{ transform: "none" }, { transform: "scale(1.28)" }, { transform: "scale(1)" }],
      { duration: angry ? 460 : 900, delay: duration },
    );
    const light = dest.animate(
      [
        { boxShadow: "0 0 0 transparent" },
        { boxShadow: "0 0 1.2em .65em " + hue, filter: "brightness(1.55)" },
        { boxShadow: "0 0 .8em .25em " + hue },
      ],
      { duration: reduced ? 1 : 1500, delay: duration, fill: "forwards" },
    );
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      hit.cancel();
      light.cancel();
    };
  }, [cast, layout]);
  return (
    <div className="magic-flight" ref={ref} aria-hidden>
      <canvas />
      <span
        className={cast.index >= 12 ? "treasure edition" : "treasure"}
        style={{
          backgroundPosition:
            ((cast.index % 4) * 100) / 3 +
            "% " +
            (Math.floor((cast.index % 12) / 4) * 100) / 3 +
            "%",
        }}
      />
    </div>
  );
}
