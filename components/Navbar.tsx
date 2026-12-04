"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { brand, header } from "@/data";

const navLinks = header.navItems;

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const y = window.scrollY + 120;
      let current = "home";
      for (const { id } of navLinks) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) current = id;
      }
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = navLinks[navLinks.length - 1].id;
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    // Unlock page scroll first — smooth scrolling is cancelled while body has overflow:hidden (menu open)
    document.body.style.overflow = "";
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    history.replaceState(null, "", `#${id}`);
  };

  return (
    <>
    <header className={`fixed inset-x-0 top-0 z-[60] transition-all duration-500 ${scrolled ? "bg-forest-950/90 py-3 shadow-lg shadow-black/20 backdrop-blur-md" : "bg-forest-900 py-5"}`}>
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
        <a href="#home" onClick={go("home")} className="group flex items-center gap-3 animate-fade-in" aria-label={brand.logo.alt}>
          <Image src={brand.logo.src} alt="" width={52} height={52} priority className="transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110" />
          <span className="font-serif text-xl font-semibold tracking-wide text-kraft-100">{brand.name}</span>
        </a>

        <ul className="hidden items-center gap-9 lg:flex">
          {navLinks.map((l, i) => (
            <li key={l.id} className="animate-fade-up" style={{ animationDelay: `${i * 80}ms` }}>
              <a href={`#${l.id}`} onClick={go(l.id)}
                className={`relative text-[17px] transition-colors duration-300 after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:bg-kraft-400 after:transition-all after:duration-300 ${active === l.id ? "text-kraft-400 after:w-full" : "text-kraft-50 after:w-0 hover:text-kraft-300 hover:after:w-full"}`}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <button onClick={() => setOpen(!open)} className="relative z-50 flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-md lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu">
          <span className={`h-0.5 w-6 bg-kraft-100 transition-all duration-300 ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`h-0.5 w-6 bg-kraft-100 transition-all duration-300 ${open ? "opacity-0" : ""}`} />
          <span className={`h-0.5 w-6 bg-kraft-100 transition-all duration-300 ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </nav>
    </header>

    {/* Mobile menu — rendered OUTSIDE <header>: the header's backdrop-blur would otherwise
        trap this fixed overlay inside the header bar instead of covering the screen */}
    <div id="mobile-menu" className={`fixed inset-0 z-[55] bg-forest-950 transition-all duration-500 lg:hidden ${open ? "visible opacity-100" : "invisible opacity-0"}`} aria-hidden={!open}>
      <ul className="flex h-full flex-col items-center justify-center gap-7 px-6">
        {navLinks.map((l, i) => (
          <li key={l.id} className={`transition-all duration-500 ${open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`} style={{ transitionDelay: open ? `${100 + i * 60}ms` : "0ms" }}>
            <a href={`#${l.id}`} onClick={go(l.id)} tabIndex={open ? 0 : -1} className={`block px-4 py-1 font-serif text-3xl transition-colors hover:text-kraft-300 ${active === l.id ? "text-kraft-400" : "text-kraft-50"}`}>{l.label}</a>
          </li>
        ))}
      </ul>
    </div>
    </>
  );
}
