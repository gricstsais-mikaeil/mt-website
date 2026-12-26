"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export default function Nav() {
  const bar = useRef<HTMLSpanElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.current!.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3">
      <nav className={`mx-auto flex max-w-7xl items-center justify-between rounded-full px-4 py-2 transition-all duration-500 ${scrolled ? "glass" : "border border-transparent"}`}>
        <a href="#top" className="flex items-center gap-3">
        <Image
  src="/mt-logo.svg"
  alt="MT"
  width={56}
  height={56}
  className="h-12 w-12 sm:h-14 sm:w-14"
/>
          <span className="leading-tight">
            <b className="block text-lg">ام‌تی</b>
            <span className="text-xs text-[#E2B84C]">دقت، تا آخرین حرف</span>
          </span>
        </a>
        <a href="#steps" className="btn glass px-5 py-2 text-sm">مراحل ثبت‌نام</a>
      </nav>
      <span ref={bar} className="absolute inset-x-0 top-0 h-0.5 origin-right scale-x-0 bg-[#E2B84C]" />
    </header>
  );
}
