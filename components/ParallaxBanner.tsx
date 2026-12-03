import Image from "next/image";
import { cta } from "@/lib/data";

export default function ParallaxBanner() {
  return (
    <section className="relative flex min-h-[520px] items-center overflow-hidden">
      <div data-parallax="0.35" className="absolute -inset-y-40 inset-x-0">
        <Image src={cta.image} alt="" fill sizes="100vw" className="object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-forest-950/95 via-forest-900/80 to-forest-900/30" />
      <div className="relative mx-auto w-full max-w-7xl px-6 py-24 lg:px-10">
        <div className="max-w-xl">
          <p className="reveal from-left mb-3 text-sm uppercase tracking-[0.25em] text-kraft-300">{cta.eyebrow}</p>
          <h2 className="reveal from-left font-serif text-4xl font-semibold leading-tight text-white sm:text-5xl" style={{ transitionDelay: "120ms" }}>
            {cta.titlePrefix} <span className="text-kraft-400">{cta.titleHighlight}</span>
          </h2>
          <p className="reveal from-left mt-5 text-lg text-kraft-100/80" style={{ transitionDelay: "240ms" }}>
            {cta.text}
          </p>
          <a href={cta.button.href} className="reveal from-left mt-8 inline-flex items-center gap-2 rounded-lg bg-kraft-400 px-8 py-4 text-lg font-medium text-forest-950 transition hover:-translate-y-1 hover:bg-kraft-300" style={{ transitionDelay: "360ms" }}>
            {cta.button.label}
          </a>
        </div>
      </div>
    </section>
  );
}
