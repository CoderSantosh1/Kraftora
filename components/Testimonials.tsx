import Image from "next/image";
import SectionHeading from "./SectionHeading";

import { testimonial } from "@/lib/data";

const reviews = testimonial.testimonials;

export default function Testimonials() {
  return (
    <section className="bg-forest-900 py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading eyebrow={testimonial.eyebrow} title={testimonial.titlePrefix} accent={testimonial.titleHighlight} />
        <div className="grid gap-8 md:grid-cols-3">
          {reviews.map((r, i) => (
            <figure key={r.id} className="reveal rotate group overflow-hidden rounded-2xl border border-kraft-400/10 bg-forest-800 transition-all duration-500 hover:-translate-y-2 hover:border-kraft-400/40" style={{ transitionDelay: `${i * 150}ms` }}>
              <div className="relative h-44 overflow-hidden">
                <Image src={r.image} alt="" fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-800 to-transparent" />
              </div>
              <blockquote className="px-7 pt-2 text-lg text-kraft-100/85">
                <span className="font-serif text-5xl leading-none text-kraft-400">&ldquo;</span>{r.text}
              </blockquote>
              <figcaption className="px-7 pb-7 pt-5">
                <div className="text-kraft-400" aria-label={`${r.rating} out of 5 stars`}>{"★".repeat(r.rating)}</div>
                <div className="mt-1 font-serif text-lg text-white">{r.name}</div>
                <div className="text-sm text-kraft-100/60">{r.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
