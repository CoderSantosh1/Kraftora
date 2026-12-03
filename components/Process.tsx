import Image from "next/image";
import SectionHeading from "./SectionHeading";

import { processSection } from "@/lib/data";

const { steps } = processSection;

export default function Process() {
  return (
    <section className="relative overflow-hidden bg-kraft-50 py-24 text-forest-900">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading light eyebrow={processSection.eyebrow} title={processSection.titlePrefix} accent={processSection.titleHighlight} text={processSection.text} />
        <div className="relative grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="reveal line absolute left-0 right-0 top-[7.5rem] hidden h-0.5 bg-kraft-400/50 lg:block" />
          {steps.map((s, i) => (
            <div key={s.id} className="reveal flip group relative" style={{ transitionDelay: `${i * 150}ms` }}>
              <div className="shine relative h-60 overflow-hidden rounded-2xl shadow-lg shadow-forest-900/10">
                <Image src={s.image} alt={s.title} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
              </div>
              <h3 className="mt-5 font-serif text-2xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-forest-700/75">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
