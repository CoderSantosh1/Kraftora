"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import SectionHeading from "./SectionHeading";

import { gallery } from "@/lib/data";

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
        <div className="grid grid-flow-dense auto-rows-[200px] grid-cols-1 gap-5 sm:grid-cols-4">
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
          <button className="absolute right-6 top-6 text-4xl text-kraft-100 hover:text-kraft-400" aria-label="Close">×</button>
          <button onClick={(e) => { e.stopPropagation(); setIdx((idx - 1 + items.length) % items.length); }} className="absolute left-4 text-5xl text-kraft-100 hover:text-kraft-400" aria-label="Previous">‹</button>
          <Image src={items[idx].photo} alt={items[idx].alt} width={items[idx].width} height={items[idx].height} className="max-h-[85vh] w-auto rounded-xl object-contain animate-zoom-in" onClick={(e) => e.stopPropagation()} />
          <button onClick={(e) => { e.stopPropagation(); setIdx((idx + 1) % items.length); }} className="absolute right-4 text-5xl text-kraft-100 hover:text-kraft-400" aria-label="Next">›</button>
        </div>
      )}
    </section>
  );
}
