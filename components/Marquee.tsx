import { banner } from "@/data";

/** Scrolling product strip shown below the hero (separate from the hero section). */
export default function Marquee() {
  return (
    <div className="relative overflow-clip border-y border-kraft-400/15 bg-forest-950 py-4">
      {/* 4 identical copies; each item carries its own right padding (no flex gap),
          so the two halves are exactly equal and translateX(-50%) loops without a jump */}
      <div className="flex w-max animate-marquee whitespace-nowrap text-kraft-300/80">
        {Array.from({ length: 4 }).flatMap((_, k) =>
          banner.marquee.map((t) => (
            <span key={t + k} aria-hidden={k > 0} className="flex items-center gap-12 pr-12 font-serif text-xl">
              {t}
              <span className="text-kraft-500">✦</span>
            </span>
          ))
        )}
      </div>
    </div>
  );
}
