/** Draw in avatar radii, centered on the receiving player's portrait. */
export function impact(
  c: CanvasRenderingContext2D,
  id: number,
  t: number,
  angry: boolean,
  hue: string,
) {
  const tau = Math.PI * 2,
    pulse = Math.sin(Math.PI * t),
    spread = 1 - (1 - t) ** 3;
  const line = (points: number[][], fill = false) => {
    c.beginPath();
    for (const [x, y] of points) c.lineTo(x!, y!);
    if (fill) c.fill();
    else c.stroke();
  };
  const ring = (x: number, y: number, w: number, h = w) => {
    c.beginPath();
    c.ellipse(x, y, w, h, 0, 0, tau);
    c.stroke();
  };
  const radial = (n: number, fn: (i: number) => void) => {
    for (let i = 0; i < n; i++) {
      c.save();
      c.rotate((tau * i) / n);
      fn(i);
      c.restore();
    }
  };
  c.globalAlpha = Math.min(1, t * 18, (1 - t) * 3);
  c.shadowBlur = 6;
  c.shadowColor = hue;
  c.strokeStyle = hue;
  c.fillStyle = hue;
  c.lineWidth = 0.026;
  if (angry) {
    c.save();
    c.strokeStyle = "#ff6d2b";
    c.rotate(t * 0.4);
    c.globalAlpha *= Math.max(0, 1 - t * 2);
    radial(9, () =>
      line([
        [0.43, 0],
        [0.71, 0.12],
        [0.8, -0.04],
        [1.45 * spread + 0.4, 0.15],
      ]),
    );
    c.restore();
  }
  switch (id) {
    case 0: // heartbeat and ascending hearts
      for (let i = 0; i < 3; i++) {
        const k = (t * 2 + i / 3) % 1;
        c.save();
        c.translate((i - 1) * 0.68, -0.19 - k);
        c.scale(0.13 + k * 0.2, 0.13 + k * 0.2);
        c.beginPath();
        c.moveTo(0, 0.5);
        c.bezierCurveTo(-1.35, -0.35, -0.44, -1, 0, -0.4);
        c.bezierCurveTo(0.44, -1, 1.35, -0.35, 0, 0.5);
        c.fill();
        c.restore();
      }
      ring(0, 0, 0.52 + 0.13 * Math.abs(Math.sin(t * 10)));
      break;
    case 1: // branching ice
      c.rotate(t * 0.45);
      radial(6, () => {
        const r = 0.5 + 0.78 * spread;
        line([
          [0.46, 0],
          [r, 0],
        ]);
        for (let j = 1; j <= 3; j++) {
          const x = 0.45 + ((r - 0.45) * j) / 4;
          line([
            [x + 0.16, -0.17],
            [x, 0],
            [x + 0.16, 0.17],
          ]);
        }
      });
      break;
    case 2: // curling steam
      for (let i = -1; i < 2; i++)
        line(
          Array.from({ length: 32 }, (_, j) => [
            i * 0.26 + 0.1 * Math.sin(j * 0.23 + t * 9 + i),
            -0.32 - j * 0.036 * spread,
          ]),
        );
      ring(0, 0.42, 0.66, 0.15);
      break;
    case 3: // unfurling petals
      c.rotate(t * 0.8);
      radial(12, (i) => {
        c.rotate(Math.sin(t * 5) * 0.12);
        c.beginPath();
        c.ellipse(0.52 + 0.19 * spread, 0, 0.35 * spread, 0.117, 0, 0, tau);
        if (i % 2) c.stroke();
        else c.fill();
      });
      break;
    case 4: // rippling sound
      for (let i = 0; i < 4; i++) {
        let v = (i / 4 + t * 1.5) % 1;
        c.save();
        c.globalAlpha *= 1 - v;
        c.lineWidth = 0.06 * (1 - v);
        ring(0, 0, 0.52 + v * 1.3);
        c.restore();
      }
      break;
    case 5: // confetti shower
      for (let i = 0; i < 56; i++) {
        c.save();
        c.translate(
          Math.sin(i * 46) * 1.24 * spread,
          (-1.4 + Math.cos(i * 13) * 0.5) * spread + 2.9 * t * t,
        );
        c.rotate(i + t * 14);
        c.fillStyle = ["#f473ab", "#ffe65f", "#77eede"][i % 3]!;
        c.fillRect(0, 0, 0.05, 0.145);
        c.restore();
      }
      break;
    case 6: // snow globe
      ring(0, 0, 0.83);
      for (let i = 0; i < 60; i++) {
        const x = 0.76 * Math.sin(i * 48 + t),
          y = ((t + i * 0.381) % 1) * 1.6 - 0.8;
        if (x * x + y * y < 0.66) {
          c.beginPath();
          c.arc(x, y, 0.014 + (i % 3) * 0.011, 0, tau);
          c.fill();
        }
      }
      break;
    case 7: // victory laurels
      for (const side of [-1, 1]) {
        c.save();
        c.scale(side, 1);
        for (let i = 0; i < 10 * spread; i++) {
          c.rotate(-0.24);
          c.beginPath();
          c.ellipse(0, 0.69, 0.15, 0.056, 0.61, 0, tau);
          c.fill();
        }
        c.restore();
      }
      break;
    case 8: // branching antlers
      for (const side of [-1, 1]) {
        c.save();
        c.scale(side * spread, spread);
        line([
          [0.26, -0.36],
          [0.66, -0.58],
          [0.8, -0.98],
          [0.75, -1.32],
        ]);
        line([
          [0.64, -0.56],
          [1, -0.64],
          [1.2, -0.94],
        ]);
        line([
          [0.78, -0.93],
          [0.49, -1.09],
          [0.45, -1.35],
        ]);
        c.restore();
      }
      break;
    case 9: // three separate fireworks
      for (let i = 0; i < 3; i++) {
        const v = Math.max(0, t * 1.65 - i * 0.31);
        if (!v || v >= 1) continue;
        c.save();
        c.translate((i - 1) * 0.9, i === 1 ? -1 : -0.54);
        c.strokeStyle = ["#ff5575", "#ffe864", "#46eaff"][i]!;
        c.globalAlpha *= 1 - v;
        radial(18, () =>
          line([
            [v * 0.55, 0],
            [Math.sqrt(v) * 0.86, 0],
          ]),
        );
        c.restore();
      }
      break;
    case 10: // prismatic shards
      c.rotate(t * 2);
      radial(9, (i) => {
        const x = 0.62 + pulse * (i % 2 ? 0.68 : 0.35);
        line(
          [
            [x - 0.22, 0],
            [x, -0.075],
            [x + 0.26, 0],
            [x, 0.075],
            [x - 0.22, 0],
          ],
          !!(i % 2),
        );
      });
      break;
    case 11: // coronation
      c.translate(0, -0.45 - 0.72 * (1 - spread));
      line(
        [
          [-0.48, 0],
          [-0.58, -0.48],
          [-0.26, -0.21],
          [0, -0.63],
          [0.26, -0.21],
          [0.58, -0.48],
          [0.48, 0],
          [-0.48, 0],
        ],
        true,
      );
      c.strokeStyle = "#ffe47e";
      ring(0, 0.04, 0.5, 0.07);
      break;
  }
}
