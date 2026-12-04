"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import SectionHeading from "./SectionHeading";

import { gallery } from "@/data";

const items = gallery.images;

export default function Gallery() {
  const [idx, setIdx] = useState<number | null>(null);

  useEffect(() => {
    if (idx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIdx(null);
      if (e.key === "ArrowRight") setIdx((i) => (i! + 1) % items.length);
      if (e.key === "ArrowLeft") setIdx((i) => (i! - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [idx]);

  return (
    <section id="gallery" className="bg-kraft-50 py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading light eyebrow={gallery.eyebrow} title={gallery.titlePrefix} accent={gallery.titleHighlight} text={gallery.text} />
        <div className="grid grid-flow-dense auto-rows-[280px] grid-cols-1 gap-5 sm:auto-rows-[260px] sm:grid-cols-2 lg:auto-rows-[320px] lg:grid-cols-4">
          {items.map((it, i) => (
            <button key={it.id} onClick={() => setIdx(i)} className={`reveal zoom shine group relative overflow-hidden rounded-2xl ${it.layout}`} style={{ transitionDelay: `${(i % 4) * 90}ms` }} aria-label={`Open ${it.alt}`}>
              <Image src={it.photo} alt={it.alt} fill sizes="(min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-forest-950/80 to-transparent p-5 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <span className="translate-y-4 font-serif text-lg text-white transition-transform duration-500 group-hover:translate-y-0">{it.alt}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {idx !== null && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-forest-950/95 p-6 animate-fade-in" onClick={() => setIdx(null)} role="dialog" aria-modal="true">
          <button className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-forest-900/80 text-3xl text-kraft-100 hover:text-kraft-400 sm:right-6 sm:top-6" aria-label="Close">×</button>
          {/* Fixed-size frame + fill/object-contain: every photo is scaled up to the largest size that fits,
              so small source images no longer show tiny */}
          <div key={idx} className="relative h-[70vh] w-full animate-zoom-in sm:h-[85vh] sm:w-[calc(100%-8rem)]" onClick={(e) => e.stopPropagation()}>
            <Image src={items[idx].photo} alt={items[idx].alt} fill sizes="100vw" quality={90} className="rounded-xl object-contain" />
          </div>
          {/* Arrows come after the image and sit on top (z-10) so they are never hidden behind it on small screens */}
          <button onClick={(e) => { e.stopPropagation(); setIdx((idx - 1 + items.length) % items.length); }} className="absolute bottom-8 left-1/2 z-10 flex h-12 w-12 -translate-x-[calc(100%+0.5rem)] items-center justify-center rounded-full bg-forest-900/80 text-4xl leading-none text-kraft-100 hover:text-kraft-400 sm:bottom-auto sm:left-4 sm:top-1/2 sm:-translate-x-0 sm:-translate-y-1/2" aria-label="Previous">‹</button>
          <button onClick={(e) => { e.stopPropagation(); setIdx((idx + 1) % items.length); }} className="absolute bottom-8 left-1/2 z-10 flex h-12 w-12 translate-x-2 items-center justify-center rounded-full bg-forest-900/80 text-4xl leading-none text-kraft-100 hover:text-kraft-400 sm:bottom-auto sm:left-auto sm:right-4 sm:top-1/2 sm:translate-x-0 sm:-translate-y-1/2" aria-label="Next">›</button>
        </div>
      )}
    </section>
  );
}
