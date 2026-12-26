"use client";

import { useEffect, useRef } from "react";

const W = 950, H = 500; // official 1.9 : 1 proportion

function drawFlag() {
  const flag = document.createElement("canvas");
  flag.width = W;
  flag.height = H;
  const g = flag.getContext("2d")!;
  for (let i = 0; i < 13; i++) {
    g.fillStyle = i % 2 ? "#F7F3E8" : "#B31942";
    g.fillRect(0, (i * H) / 13, W, H / 13 + 1);
  }
  const cw = W * 0.4, ch = (H * 7) / 13;
  g.fillStyle = "#0A3161";
  g.fillRect(0, 0, cw, ch);
  g.fillStyle = "#FFF0C2";
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < (row % 2 ? 5 : 6); col++) {
      const x = (cw / 12) * (1 + 2 * col + (row % 2));
      const y = (ch / 10) * (row + 1);
      g.beginPath();
      for (let p = 0; p < 10; p++) {
        const a = (p * Math.PI) / 5 - Math.PI / 2;
        const r = p % 2 ? 6 : 15.5;
        g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
      }
      g.fill();
    }
  }
  return flag;
}

export default function FlagCloth() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const flag = drawFlag();
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;

    const render = (time: number) => {
      const w = canvas.offsetWidth, h = canvas.offsetHeight;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      ctx.clearRect(0, 0, w, h);
      const amp = h * 0.045, pad = amp * 1.5;
      for (let x = 0; x < w; x += 3) {
        const u = x / w;
        const phase = u * 11 - time * 0.0018;
        const lift = Math.sin(phase) * amp * (0.35 + u);
        ctx.drawImage(flag, u * (W - 6), 0, (4 * W) / w, H, x, lift - pad, 4, h + pad * 2);
        // light and shadow on the folds
        const c = Math.cos(phase);
        ctx.fillStyle = c > 0 ? `rgba(255,235,180,${c * 0.16})` : `rgba(0,0,0,${-c * 0.45})`;
        ctx.fillRect(x, 0, 3, h);
      }
      if (!still) frame = requestAnimationFrame(render);
    };
    frame = requestAnimationFrame(render);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <canvas ref={ref} aria-hidden className="absolute inset-0 h-full w-full opacity-50"
      style={{ maskImage: "linear-gradient(to bottom, black 55%, transparent 98%)" }} />
  );
}
