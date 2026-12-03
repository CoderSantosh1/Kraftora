"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

import { banner } from "@/lib/data";

const slides = banner.slides;
const DURATION = banner.slideDuration;

export default function Hero() {
  const [active, setActive] = useState(0);
  // Auto-change image + title every DURATION ms (never pauses)
  useEffect(() => {
    const t = setInterval(() => setActive((i) => (i + 1) % slides.length), DURATION);
    return () => clearInterval(t);
  }, []);

  const s = slides[active];

  return (
    <section id="home" className="relative overflow-clip bg-forest-950">
      <div className="relative h-[100svh] min-h-[560px]">
        {/* Background slides */}
        {slides.map((sl, i) => (
          <div key={sl.id} className={`absolute inset-0 transition-opacity duration-[1400ms] ease-out ${i === active ? "z-10 opacity-100" : "z-0 opacity-0"}`} aria-hidden={i !== active}>
            <Image
              src={sl.image}
              alt=""
              fill
              priority={i === 0}
              sizes="100vw"
              className={`object-cover ${sl.imagePosition} ${i === active ? "animate-kenburns" : ""}`}
            />
          </div>
        ))}


        {/* Title only */}
        <div className="relative z-30 mx-auto flex justify-center h-full max-w-7xl items-center px-6 lg:px-10">
          <h1 key={active} className="text-center [text-shadow:0_2px_6px_rgba(0,0,0,.55),0_6px_30px_rgba(0,0,0,.45)] font-serif text-[40px] leading-[1.08] font-semibold sm:text-[60px] lg:text-[72px]">
            <span className="block overflow-hidden">
              <span className="block animate-slide-up text-white">{s.titleLine}</span>
            </span>
            <span className="block overflow-hidden">
              <span className="block animate-slide-up" style={{ animationDelay: "180ms" }}>
                <span className="text-kraft-400">{s.titleHighlight}</span> <span className="text-white">{s.titleSuffix}</span>
              </span>
            </span>
            <span className="mx-auto mt-6 block h-1 w-24 animate-grow-x rounded-full bg-kraft-400" style={{ animationDelay: "450ms" }} />
          </h1>
        </div>

      </div>

      {/* Marquee */}
      <div className="relative overflow-clip border-y border-kraft-400/15 bg-forest-950 py-4">
        <div className="flex w-max animate-marquee gap-12 whitespace-nowrap text-kraft-300/80">
          {Array.from({ length: 2 }).flatMap((_, k) =>
            banner.marquee.map((t) => (
              <span key={t + k} className="flex items-center gap-12 font-serif text-xl">{t}<span className="text-kraft-500">✦</span></span>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
