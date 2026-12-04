import Image from "next/image";

import { about } from "@/data";

const { counters, features, collage } = about;

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-kraft-100 py-24 text-forest-900">
      {/* soft decorative shapes */}
      <div data-parallax="0.2" className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-kraft-300/40 blur-3xl" />
      <div data-parallax="-0.15" className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-forest-500/15 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:px-10">
        {/* Image collage */}
        <div className="relative mx-auto h-[480px] w-full max-w-[540px] sm:h-[540px]">
          {/* main arch image */}
          <div className="reveal clip-up absolute left-0 top-0 h-[85%] w-[62%] overflow-hidden rounded-t-full rounded-b-3xl shadow-2xl shadow-forest-900/25">
            <div className="shine group h-full w-full">
              <Image src={collage.mainImage.src} alt={collage.mainImage.alt} fill sizes="(min-width:1024px) 340px, 60vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
            </div>
          </div>
          {/* top-right image */}
          <div className="reveal from-right absolute right-0 top-6 h-[42%] w-[42%] overflow-hidden rounded-3xl border-[6px] border-kraft-100 shadow-xl" style={{ transitionDelay: "200ms" }}>
            <Image src={collage.topImage.src} alt={collage.topImage.alt} fill sizes="230px" className="object-cover transition-transform duration-700 hover:scale-110" />
          </div>
          {/* bottom-right image */}
          <div className="reveal zoom absolute bottom-0 right-4 h-[44%] w-[48%] overflow-hidden rounded-3xl border-[6px] border-kraft-100 shadow-xl" style={{ transitionDelay: "400ms" }}>
            <Image src={collage.bottomImage.src} alt={collage.bottomImage.alt} fill sizes="260px" className="object-cover transition-transform duration-700 hover:scale-110" />
          </div>
          {/* spinning badge */}
          <div className="absolute left-[52%] top-[40%] -translate-x-1/2"><div className="reveal zoom" style={{ transitionDelay: "600ms" }}>
            <div className="relative flex h-32 w-32 items-center justify-center rounded-full bg-forest-800 shadow-xl">
              <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full animate-spin-slow">
                <defs><path id="about-circle" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" /></defs>
                <text fill="#d6b88c" fontSize="11" letterSpacing="3.4" fontWeight="600">
                  <textPath href="#about-circle">{collage.badgeText}</textPath>
                </text>
              </svg>
              <Image src={collage.badgeLogo} alt="" width={40} height={40} />
            </div>
          </div></div>
          {/* floating counter card */}
          <div className="reveal from-left absolute -bottom-4 left-4 rounded-2xl bg-white px-6 py-4 shadow-xl" style={{ transitionDelay: "700ms" }}>
            <div className="animate-float">
              <div className="font-serif text-3xl font-semibold text-kraft-600"><span data-count={collage.statCard.value} data-suffix={collage.statCard.suffix}>0</span></div>
              <div className="text-xs uppercase tracking-widest text-forest-700/70">{collage.statCard.label}</div>
            </div>
          </div>
        </div>

        {/* Text side — kept short */}
        <div>
          <p className="reveal from-right mb-3 inline-block rounded-full bg-forest-800 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-kraft-300">{about.eyebrow}</p>
          <h2 className="reveal from-right font-serif text-4xl font-semibold leading-tight sm:text-5xl" style={{ transitionDelay: "100ms" }}>
            {about.titlePrefix} <span className="text-kraft-600">{about.titleHighlight}</span>
          </h2>
          

          <div className="stagger mt-8 grid grid-cols-3 gap-4">
            {features.map((f) => (
              <div key={f.id} className="group overflow-hidden rounded-2xl bg-white shadow-md transition-transform duration-500 hover:-translate-y-2">
                <div className="relative h-24 overflow-hidden sm:h-28">
                  <Image src={f.image} alt="" fill sizes="160px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <div className="px-3 py-3 text-center font-serif text-sm font-semibold sm:text-base">{f.title}</div>
              </div>
            ))}
          </div>

          <div className="stagger mt-8 flex flex-wrap items-center gap-8">
            {counters.map((c, index) => (
              <div
                key={c.id}
                className={`${index !== 0 ? "border-l-2 border-kraft-500" : ""} pl-4`}
              >
                <div className="font-serif text-3xl font-semibold text-forest-800">
                  <span data-count={c.value} data-suffix={c.suffix}>0</span>
                </div>
                <div className="text-xs uppercase tracking-widest text-forest-700/70">
                  {c.label}
                </div>
              </div>
            ))}

            
          </div>
        </div>
      </div>
    </section>
  );
}
