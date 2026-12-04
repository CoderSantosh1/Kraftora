import Image from "next/image";
import { footer, header, productsSection } from "@/data";
import type { SocialIcon } from "@/data/kraftora";

const iconPaths: Record<SocialIcon, string> = {
  facebook: "M14 8h3V4h-3a4 4 0 0 0-4 4v2H8v4h2v8h4v-8h3l1-4h-4V8z",
  instagram: "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm5.5-1.5h.01",
  linkedin: "M4 9h4v12H4zM6 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm6 6h4v2c.6-1.1 2-2.2 4-2.2 3.5 0 4 2.3 4 5.2V21h-4v-5.5c0-1.3 0-3-1.8-3s-2.2 1.4-2.2 2.9V21h-4z",
};

export default function Footer() {
  return (
    <footer className="relative bg-forest-950 pt-20 text-kraft-100/75">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 pb-14 sm:gap-12 lg:grid-cols-4">
          <div className="col-span-2 sm:col-span-1">
            <a href="#home" className="flex items-center gap-3">
              <Image src={footer.logo} alt="" width={48} height={48} />
              <span className="font-serif text-2xl font-semibold text-kraft-100">{footer.brandName}</span>
            </a>
            <p className="mt-5">{footer.about}</p>
            <div className="mt-6 flex gap-3">
              {footer.socials.map((s) => (
                <a key={s.id} href={s.href} aria-label={s.name} className="flex h-10 w-10 items-center justify-center rounded-full border border-kraft-400/30 text-kraft-300 transition-all duration-300 hover:-translate-y-1 hover:bg-kraft-400 hover:text-forest-950">
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><path d={iconPaths[s.icon]} /></svg>
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="mb-5 font-serif text-xl text-white">{footer.quickLinksTitle}</h4>
            <ul className="space-y-3">{header.navItems.map((l) => <li key={l.id}><a href={l.href} className="transition hover:pl-1 hover:text-kraft-400">{l.label}</a></li>)}</ul>
          </div>
          <div>
            <h4 className="mb-5 font-serif text-xl text-white">{footer.productsTitle}</h4>
            <ul className="space-y-3">{productsSection.products.map((p) => <li key={p.id}><a href={footer.productsHref} className="transition hover:pl-1 hover:text-kraft-400">{p.title}</a></li>)}</ul>
          </div>
          <div className="col-span-2 text-center sm:col-span-1 sm:text-left">
            <h4 className="mb-5 font-serif text-xl text-white">{footer.contactTitle}</h4>
            <ul className="space-y-3">
              {footer.contact.map((c) => (
                <li key={c.id}>
                  {c.href ? <a href={c.href} className="transition hover:text-kraft-400">{c.value}</a> : c.value}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-kraft-400/10 py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 text-sm sm:flex-row lg:px-10">
          <p className="text-center sm:text-left">© {new Date().getFullYear()} {footer.copyright} {footer.poweredBy.prefix} <a href={footer.poweredBy.href} className="hover:text-kraft-400">{footer.poweredBy.label}</a></p>
          <div className="flex gap-6">{footer.legalLinks.map((l) => <a key={l.id} href={l.href} className="hover:text-kraft-400">{l.label}</a>)}</div>
        </div>
      </div>
    </footer>
  );
}
