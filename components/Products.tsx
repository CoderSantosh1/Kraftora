import Image from "next/image";
import { productsSection } from "@/lib/data";
import SectionHeading from "./SectionHeading";

export default function Products() {
  return (
    <section id="products" className="bg-forest-800 py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading eyebrow={productsSection.eyebrow} title={productsSection.titlePrefix} accent={productsSection.titleHighlight} text={productsSection.text} />
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {productsSection.products.map((p, i) => (
            <article key={p.id} className="reveal flip group overflow-hidden rounded-2xl border border-kraft-400/10 bg-forest-900 transition-[border-color,box-shadow] duration-500 hover:border-kraft-400/40 hover:shadow-2xl hover:shadow-black/30" style={{ transitionDelay: `${(i % 4) * 120}ms` }}>
              <div className="shine relative h-56 overflow-hidden">
                <Image src={p.image} alt={p.title} fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-all duration-700 group-hover:scale-110 group-hover:opacity-0" />
                <Image src={p.hoverImage} alt="" fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="scale-110 object-cover opacity-0 transition-all duration-700 group-hover:scale-100 group-hover:opacity-100" />
                <span className="absolute left-4 top-4 rounded-full bg-forest-950/80 px-3 py-1 text-xs font-medium text-kraft-300 backdrop-blur">{p.tag}</span>
              </div>
              <div className="p-6">
                <h3 className="font-serif text-xl font-semibold text-white">{p.title}</h3>
                <p className="mt-2 text-sm text-kraft-100/70">{p.text}</p>
                <a href={productsSection.cta.href} className="mt-4 inline-flex items-center gap-2 font-medium text-kraft-400 transition-all group-hover:gap-3">
                  {productsSection.cta.label} <span aria-hidden>→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
