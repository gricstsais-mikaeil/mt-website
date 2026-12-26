"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Plane() {
  const plane = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      const el = plane.current!;
      const place = (p: number) => ({
        x: (window.innerWidth - 130) * (1 - p) + 10,
        y: window.innerHeight * (0.45 + 0.3 * Math.sin(p * Math.PI * 4)),
        rotation: -20 * Math.cos(p * Math.PI * 4),
      });
      gsap.set(el, { ...place(0), autoAlpha: 0 });
      const toX = gsap.quickTo(el, "x", { duration: 0.6 });
      const toY = gsap.quickTo(el, "y", { duration: 0.6 });
      const toR = gsap.quickTo(el, "rotation", { duration: 0.6 });
      const move = (self: ScrollTrigger) => {
        const next = place(self.progress);
        toX(next.x); toY(next.y); toR(next.rotation);
        gsap.to(el, {
          autoAlpha: self.progress > 0.02 ? 1 : 0, // hidden on the first screen
          scaleX: self.direction === 1 ? 1 : -1, duration: 0.3, overwrite: "auto",
        });
      };
      ScrollTrigger.create({ start: 0, end: "max", onUpdate: move, onRefresh: move });
    });
  });

  return (
    <div ref={plane} aria-hidden className="pointer-events-none invisible fixed left-0 top-0 z-30 h-28 w-28">
      {[38, 62].map((top) => (
        <span key={top} style={{ top: `${top}%` }} className="absolute left-[70%] h-[3px] w-56 rounded-full bg-gradient-to-r from-white/70 to-transparent" />
      ))}
      <svg viewBox="0 0 100 100" className="relative h-full w-full drop-shadow-[0_8px_14px_rgba(226,184,76,0.55)]">
        <defs>
          <linearGradient id="body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" /><stop offset="0.5" stopColor="#dfe6f3" /><stop offset="1" stopColor="#8f9bb5" />
          </linearGradient>
        </defs>
        <g fill="#E2B84C"><rect x="43" y="27" width="14" height="6" rx="3" /><rect x="43" y="67" width="14" height="6" rx="3" /></g>
        <path fill="url(#body)" d="M4 50C4 46 10 45 18 45H40L58 12H65L56 45H80L90 32H96L91 48C98 49 98 51 91 52L96 68H90L80 55H56L65 88H58L40 55H18C10 55 4 54 4 50Z" />
      </svg>
    </div>
  );
}
