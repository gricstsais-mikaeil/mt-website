"use client";

import { useEffect, useRef } from "react";

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

export default function SoftLiquidAtmosphere() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (!finePointer.matches || reducedMotion.matches) return;

    let targetX = 50;
    let targetY = 42;
    let currentX = 50;
    let currentY = 42;
    let frame = 0;

    const animate = () => {
      currentX += (targetX - currentX) * 0.075;
      currentY += (targetY - currentY) * 0.075;

      const dx = ((currentX - 50) / 50) * 26;
      const dy = ((currentY - 50) / 50) * 15;

      root.style.setProperty("--mt-pointer-x", `${currentX}%`);
      root.style.setProperty("--mt-pointer-y", `${currentY}%`);
      root.style.setProperty("--mt-wave-x", `${dx}px`);
      root.style.setProperty("--mt-wave-y", `${dy}px`);
      root.style.setProperty("--mt-wave-x-reverse", `${-dx * 0.65}px`);
      root.style.setProperty("--mt-wave-y-reverse", `${-dy * 0.7}px`);

      const distance =
        Math.abs(targetX - currentX) + Math.abs(targetY - currentY);

      if (distance > 0.08) {
        frame = window.requestAnimationFrame(animate);
      } else {
        frame = 0;
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      targetX = clamp((event.clientX / window.innerWidth) * 100, 0, 100);
      targetY = clamp((event.clientY / window.innerHeight) * 100, 0, 100);

      if (!frame) {
        frame = window.requestAnimationFrame(animate);
      }
    };

    const resetPointer = () => {
      targetX = 50;
      targetY = 42;

      if (!frame) {
        frame = window.requestAnimationFrame(animate);
      }
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    window.addEventListener("blur", resetPointer);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("blur", resetPointer);

      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="mt-atmosphere mt-soft-liquid-atmosphere"
      aria-hidden="true"
    >
      <div className="mt-liquid-haze mt-liquid-haze--lilac" />
      <div className="mt-liquid-haze mt-liquid-haze--rose" />
      <div className="mt-liquid-haze mt-liquid-haze--pearl" />

      <svg
        className="mt-liquid-ribbons"
        viewBox="0 0 1600 1000"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="mt-liquid-lavender" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#CBB8DF" stopOpacity=".38" />
            <stop offset=".48" stopColor="#B9A1CF" stopOpacity=".13" />
            <stop offset="1" stopColor="#E7C6D1" stopOpacity=".25" />
          </linearGradient>

          <linearGradient id="mt-liquid-rose" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#E9CBD3" stopOpacity=".08" />
            <stop offset=".5" stopColor="#D3B4D2" stopOpacity=".38" />
            <stop offset="1" stopColor="#E8D6DE" stopOpacity=".08" />
          </linearGradient>

          <linearGradient id="mt-liquid-highlight" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity=".7" />
            <stop offset=".55" stopColor="#BFA9D0" stopOpacity=".4" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity=".12" />
          </linearGradient>
        </defs>

        <g className="mt-liquid-wave mt-liquid-wave--one">
          <path
            d="M-150 560 C120 390 260 440 470 555 C690 680 825 695 1040 560 C1250 425 1450 445 1750 300 L1750 650 C1450 785 1240 740 1030 730 C790 720 680 835 450 735 C220 630 70 680 -150 790Z"
            fill="url(#mt-liquid-lavender)"
          />
          <path
            d="M-100 565 C130 415 280 465 480 575 C690 692 830 705 1045 570 C1260 435 1450 460 1720 325"
            stroke="url(#mt-liquid-highlight)"
            strokeWidth="2"
          />
        </g>

        <g className="mt-liquid-wave mt-liquid-wave--two">
          <path
            d="M-100 720 C180 590 320 610 530 690 C760 780 910 770 1110 655 C1320 535 1490 565 1710 470 L1710 800 C1470 885 1290 840 1090 850 C850 865 690 925 480 850 C250 765 100 840 -100 920Z"
            fill="url(#mt-liquid-rose)"
          />
          <path
            d="M-80 720 C180 600 330 625 535 700 C760 785 915 775 1115 660 C1320 545 1495 575 1700 485"
            stroke="#FFFFFF"
            strokeOpacity=".48"
            strokeWidth="1.5"
          />
        </g>

        <g className="mt-liquid-contours">
          <path d="M-80 500 C180 355 330 395 515 505 S850 670 1085 515 S1460 385 1710 270" />
          <path d="M-80 525 C180 380 330 420 515 530 S850 695 1085 540 S1460 410 1710 295" />
          <path d="M-80 550 C180 405 330 445 515 555 S850 720 1085 565 S1460 435 1710 320" />
          <path d="M-80 745 C170 630 320 650 520 720 S850 830 1080 700 S1450 565 1710 500" />
          <path d="M-80 770 C170 655 320 675 520 745 S850 855 1080 725 S1450 590 1710 525" />
        </g>
      </svg>

      <div className="mt-liquid-cursor-glow" />
      <div className="mt-grain" />
    </div>
  );
}
