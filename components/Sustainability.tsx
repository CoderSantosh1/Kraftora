import Image from "next/image";
import SectionHeading from "./SectionHeading";

import { sustainability } from "@/lib/data";

const { stats, pillars, feature } = sustainability;

export default function Sustainability() {
  return (
    <section id="sustainability" className="relative overflow-hidden bg-forest-900 py-24">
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

        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="grid gap-5 sm:grid-cols-2">
            {pillars.map((p, i) => (
              <div key={p.id} className="reveal from-left group overflow-hidden rounded-2xl bg-kraft-50 text-forest-900 transition-transform duration-500 hover:-translate-y-1" style={{ transitionDelay: `${i * 120}ms` }}>
                <div className="relative h-28 overflow-hidden">
                  <Image src={p.image} alt="" fill sizes="(min-width:640px) 25vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute bottom-3 left-4 flex h-11 w-11 items-center justify-center rounded-xl bg-forest-700 text-xl text-kraft-200 shadow-lg transition-transform duration-500 group-hover:rotate-12">{p.icon}</div>
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-xl font-semibold">{p.title}</h3>
                  <p className="mt-1 text-sm text-forest-700/75">{p.text}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="reveal clip relative h-[520px] overflow-hidden rounded-3xl">
            <div data-parallax="0.15" className="absolute -inset-y-20 inset-x-0">
              <Image src={feature.image.src} alt={feature.image.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/20 to-transparent" />
            <div className="absolute bottom-0 p-8">
              <p className="font-serif text-2xl text-white">&ldquo;{feature.quote}&rdquo;</p>
              <p className="mt-2 text-kraft-300">{feature.author}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
