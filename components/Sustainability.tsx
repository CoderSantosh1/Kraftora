import Image from "next/image";
import SectionHeading from "./SectionHeading";

import { sustainability } from "@/data";

const { stats, pillars, feature } = sustainability;

export default function Sustainability() {
  return (
    <section id="sustainability" className="relative overflow-hidden bg-forest-900 py-18">
      <div data-parallax="0.3" className="absolute -right-40 top-20 h-96 w-96 rounded-full bg-forest-600/30 blur-3xl" />
      <div data-parallax="-0.2" className="absolute -left-40 bottom-20 h-80 w-80 rounded-full bg-kraft-500/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading eyebrow={sustainability.eyebrow} title={sustainability.titlePrefix} accent={sustainability.titleHighlight} text={sustainability.text} />

        <div className="mb-16 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.id} className="reveal zoom rounded-2xl border border-kraft-400/15 bg-forest-800/60 p-7 text-center transition-colors hover:border-kraft-400/40" style={{ transitionDelay: `${i * 100}ms` }}>
              <div className="font-serif text-4xl font-semibold text-kraft-400 sm:text-5xl"><span data-count={s.value} data-suffix={s.suffix}>0</span></div>
              <div className="mt-2 text-kraft-100/70">{s.label}</div>
            </div>
          ))}
        </div>

       
      </div>
    </section>
  );
}
