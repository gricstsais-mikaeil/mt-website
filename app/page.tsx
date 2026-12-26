import Image from "next/image";
import HeroTitle from "./components/HeroTitle";
import Globe from "./components/Globe";
import Plane from "./components/Plane";
import Steps from "./components/Steps";
import FlagCloth from "./components/FlagCloth";
import Stars from "./components/Stars";
import Nav from "./components/Nav";
import Destinations from "./components/Destinations";

export default function Home() {
  return (
    <main id="top" className="min-h-screen overflow-x-clip bg-[#040B22] text-white">
      <Stars />
      <Nav />
      <Plane />
      <section className="relative flex min-h-screen items-center pb-16 pt-28">
        <FlagCloth />
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_45%,rgba(4,11,34,0.93)_20%,rgba(4,11,34,0.3)_80%)]" />
        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-8 px-6 lg:grid-cols-2">
          <div className="text-center lg:text-right">
            <HeroTitle />
            <p className="mt-6 text-lg leading-9 text-white/80">فرم لاتاری گرین کارت را دقیق، مرحله‌به‌مرحله و با دقت آماده کن.</p>
            <a href="#steps" className="btn glass mt-9 px-10 py-4 font-extrabold text-[#FFE7A0]">مراحل ثبت‌نام را ببین</a>
          </div>
          <Globe />
        </div>
      </section>
      <div className="relative z-10">
        <Destinations />
        <Steps />
        <footer className="mt-24 border-t border-white/10 px-6 py-14 text-center">
        <Image
  src="/mt-logo.svg"
  alt="MT"
  width={96}
  height={96}
  className="mx-auto h-24 w-24"
/>
          <p className="mt-5 text-sm leading-7 text-white/55">Mikaeil Talebi</p>
        </footer>
      </div>
    </main>
  );
}
