"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const lines = [
  "سفر تو به آمریکا",
  "از اینجا شروع می‌شود",
];

const goldText =
  "bg-gradient-to-b from-[#FFF4CC] via-[#E2B84C] to-[#AA7B28] bg-clip-text text-transparent drop-shadow-[0_5px_24px_rgba(226,184,76,0.15)]";

export default function HeroTitle() {
  const box = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia(box);

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const timeline = gsap.timeline({
          defaults: {
            ease: "power3.out",
          },
        });

        timeline
          .from(".hero-kicker", {
            y: 14,
            opacity: 0,
            duration: 0.7,
          })
          .from(
            ".hero-word",
            {
              y: 38,
              opacity: 0,
              filter: "blur(5px)",
              stagger: 0.09,
              duration: 0.85,
            },
            "-=0.25"
          )
          .from(
            ".hero-divider",
            {
              scaleX: 0,
              opacity: 0,
              duration: 0.8,
              transformOrigin: "center",
              ease: "power2.inOut",
            },
            "-=0.3"
          );
      });

      return () => media.revert();
    },
    { scope: box }
  );

  return (
    <div ref={box} className="relative mx-auto w-full max-w-3xl">

      {/* Brand identity */}
      <div className="hero-kicker mb-6 flex items-center justify-center gap-3 lg:justify-start">
        <span className="h-px w-8 bg-gradient-to-l from-[#E2B84C] to-transparent" />

        <span className="text-xs font-medium text-[#E8D3A0] sm:text-sm">
          MT · دقت، تا آخرین حرف
        </span>

        <span className="h-1.5 w-1.5 rotate-45 border border-[#E2B84C]/80" />
      </div>

      {/* Main heading */}
      <h1
        dir="rtl"
        className="text-balance text-4xl font-black leading-[1.5] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl"
      >
        {lines.map((line, lineIndex) => (
          <span key={lineIndex} className="block">
            {line.split(" ").map((word, wordIndex) => (
              <span
                key={`${lineIndex}-${wordIndex}`}
                className={`hero-word inline-block px-1 py-0.5 ${
                  lineIndex === 1 ? goldText : "text-white"
                }`}
              >
                {word}
              </span>
            ))}
          </span>
        ))}
      </h1>

      {/* Signature divider */}
      <div
        aria-hidden="true"
        className="hero-divider mt-7 flex max-w-xs items-center justify-center gap-3 lg:mr-0 lg:justify-start"
      >
        <span className="h-px flex-1 bg-gradient-to-l from-[#E2B84C]/80 to-transparent" />

        <span className="h-2 w-2 rotate-45 border border-[#E2B84C]/80 shadow-[0_0_12px_rgba(226,184,76,0.25)]" />

        <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#E2B84C]/40" />
      </div>

    </div>
  );
}