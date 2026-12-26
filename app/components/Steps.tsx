"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const steps = [
  ["۱", "اطلاعاتت را وارد کن", "هر خطا همان لحظه با راه اصلاحش نشان داده می‌شود."],
  ["۲", "عکس و مدارک را بررسی کن", "اندازه و فرمت فایل‌ها پیش از ارسال کنترل می‌شود."],
  ["۳", "پرونده‌ات را تأیید کن", "قبل از ثبت رسمی، همه چیز را یک بار مرور می‌کنی."],
];

export default function Steps() {
  const box = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.matchMedia(box).add("(prefers-reduced-motion: no-preference)", () => {
      const fall = gsap.timeline({
        scrollTrigger: { trigger: box.current, start: "top top", end: "+=220%", pin: true, scrub: 1 },
      });
      gsap.utils.toArray<HTMLElement>(".card", box.current).forEach((card, i) => {
        fall.from(card, {
          y: () => -window.innerHeight * 1.2, rotation: i % 2 ? 35 : -35, rotationX: 70,
          transformPerspective: 900, opacity: 0, duration: 1, ease: "bounce.out",
        }, i * 0.75);
      });
      fall.from(".stamp", { scale: 4, opacity: 0, rotation: 30, duration: 0.5, ease: "power4.in" })
        .to(".card", { y: 14, duration: 0.08, yoyo: true, repeat: 1 }) // impact
        .to({}, { duration: 0.5 });
    });
  }, { scope: box });

  return (
    <section id="steps" ref={box} className="flex min-h-screen flex-col items-center justify-center gap-8 px-5 pt-20">
      <h2 className="text-center text-2xl font-black sm:text-5xl">سه مرحله تا آماده شدن پرونده</h2>
      <div className="grid w-full max-w-6xl gap-3 md:grid-cols-3 md:gap-7">
        {steps.map(([num, title, text], i) => (
          <article key={num} className={`card glass relative overflow-hidden rounded-3xl p-5 md:min-h-80 md:p-8 ${i === 1 ? "md:translate-y-8" : ""}`}>
            <span aria-hidden className="absolute -left-3 -top-8 text-[8rem] font-black text-white/5 md:text-[13rem]">{num}</span>
            <span className="grid h-11 w-11 place-items-center rounded-full border border-[#E2B84C]/60 text-xl font-black text-[#FFE7A0] md:h-16 md:w-16 md:text-3xl">{num}</span>
            <h3 className="mt-3 text-lg font-extrabold md:mt-10 md:text-2xl">{title}</h3>
            <p className="mt-2 text-sm leading-7 text-white/70 md:text-base">{text}</p>
          </article>
        ))}
      </div>
      <p className="stamp mt-4 -rotate-6 rounded-xl border-4 border-double border-[#E2B84C] px-8 py-3 text-xl font-black text-[#FFE7A0] md:mt-12 md:text-3xl">پرونده آماده است ★</p>
    </section>
  );
}
