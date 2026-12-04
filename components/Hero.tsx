"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

import { banner } from "@/data";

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
              quality={90}
              className={`object-cover ${sl.imagePosition} ${i === active ? "animate-kenburns" : ""}`}
            />
          </div>
        ))}


        {/* Title only */}
        <div className="relative z-30 mx-auto flex justify-center h-full max-w-7xl items-center px-6 lg:px-10">
          <h1 key={active} className="text-center font-serif text-[40px] leading-[1.08] font-semibold sm:text-[60px] lg:text-[72px]">
            <span className="block overflow-hidden">
              <span className="block animate-slide-up text-white">{s.titleLine}</span>
            </span>
            <span className="block overflow-hidden">
              <span className="block animate-slide-up" style={{ animationDelay: "180ms" }}>
                <span className="text-red-600">{s.titleHighlight}</span> <span className="text-white">{s.titleSuffix}</span>
              </span>
            </span>
            <span className="mx-auto mt-6 block h-1 w-24 animate-grow-x rounded-full bg-kraft-400" style={{ animationDelay: "450ms" }} />
          </h1>
        </div>

      </div>
    </section>
  );
}
