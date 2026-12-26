"use client";
import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import photos from "./photos.json";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Destinations() {
  const box = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.matchMedia(box).add("(prefers-reduced-motion: no-preference)", () => {
      const slides = gsap.utils.toArray<HTMLElement>(".slide", box.current);
      const show = gsap.timeline({
        scrollTrigger: { trigger: box.current, start: "top top", end: () => `+=${slides.length * 100}%`, pin: true, scrub: 1 },
      });
      slides.forEach((slide, i) => {
        const at = i * 1.5;
        // the first photo opens out of an airplane window, the others sweep in
        show.fromTo(slide,
          { clipPath: i ? "inset(0% 0% 0% 100% round 0rem)" : "inset(16% 36% 16% 36% round 14rem)" },
          { clipPath: "inset(0% 0% 0% 0% round 0rem)", duration: 1, ease: "power2.inOut" }, at)
          .fromTo(slide.querySelector("img"), { scale: 1.35 }, { scale: 1, duration: 1.5, ease: "none" }, at)
          .from(slide.querySelectorAll(".text"), { y: 90, opacity: 0, stagger: 0.12, duration: 0.5 }, at + 0.55);
      });
      show.to({}, { duration: 0.6 });
    });
  }, { scope: box });

  return (
    <section ref={box} aria-label="دیدنی‌های آمریکا" className="relative overflow-hidden motion-safe:h-screen">
      {photos.map((photo, i) => (
        <figure key={photo.src} className="slide relative h-screen motion-safe:absolute motion-safe:inset-0">
          <Image
  src={photo.src}
  alt={photo.name}
  fill
  sizes="100vw"
  className="object-cover"
/>
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#040B22] via-[#040B22]/10 to-[#040B22]/30" />
          <figcaption className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-6 p-6 pb-14 md:p-16">
            <div>
              <p className="text glass inline-block rounded-full px-5 py-2 text-sm text-[#FFE7A0] md:text-lg">★ {photo.state}</p>
              <h2 className="text mt-4 text-5xl font-black leading-snug drop-shadow-2xl md:text-8xl">{photo.name}</h2>
              <p className="text mt-2 text-white/80 md:text-xl">رویای آمریکایی، یک قدم نزدیک‌تر</p>
            </div>
            <span className="text text-6xl font-black text-white/25 md:text-9xl">{(i + 1).toLocaleString("fa-IR")}</span>
          </figcaption>
          <a href={photo.link} target="_blank" rel="noreferrer" dir="ltr" className="absolute bottom-3 left-4 text-[10px] text-white/60">
            Photo: {photo.credit}
          </a>
        </figure>
      ))}
    </section>
  );
}
