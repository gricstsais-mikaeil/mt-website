"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const lines = ["سفر تو به آمریکا", "از اینجا شروع می‌شود"];
const gold = "bg-gradient-to-b from-[#FFF1B8] via-[#E2B84C] to-[#A9791C] bg-clip-text text-transparent";

export default function HeroTitle() {
  const box = useRef<HTMLHeadingElement>(null);

  useGSAP(() => {
    gsap.matchMedia(box).add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".word", { y: 50, opacity: 0, filter: "blur(12px)", stagger: 0.12, duration: 1, ease: "power3.out" });
    });
  }, { scope: box });

  return (
    <h1 ref={box} className="text-4xl font-black sm:text-6xl">
      {lines.map((line, i) => (
        <span key={line} className="block">
          {line.split(" ").map((word) => (
            <span key={word} className={`word ml-3 inline-block py-2 leading-snug ${i ? gold : "text-white"}`}>{word}</span>
          ))}
        </span>
      ))}
    </h1>
  );
}
