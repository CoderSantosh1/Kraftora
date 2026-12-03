"use client";
import { useEffect } from "react";

/**
 * Scroll animation engine:
 *  - .reveal (+ from-left / from-right / zoom / flip / blur / rotate / clip / clip-up) → animates in when visible
 *  - .stagger → its direct children animate in one after another
 *  - [data-parallax="0.2"] → moves at a different speed while scrolling
 *  - [data-count="2500"] (+ data-suffix) → counts up when visible
 * A MutationObserver picks up elements added later (hot reload, client renders),
 * so nothing stays hidden.
 */
export default function RevealObserver() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          el.classList.add("is-visible");
          if (el.dataset.count && !el.dataset.counted) countUp(el);
          io.unobserve(el);
        }),
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );

    let layers: HTMLElement[] = [];

    const scan = () => {
      document.querySelectorAll<HTMLElement>(".stagger:not([data-staggered])").forEach((parent) => {
        parent.dataset.staggered = "1";
        Array.from(parent.children).forEach((child, i) => {
          (child as HTMLElement).classList.add("reveal");
          (child as HTMLElement).style.transitionDelay = `${i * 110}ms`;
        });
      });
      // observe() is idempotent per observer, so re-scanning is safe
      document.querySelectorAll<HTMLElement>(".reveal:not(.is-visible), [data-count]:not([data-counted])").forEach((el) => io.observe(el));
      layers = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    };

    // Parallax
    let ticking = false;
    const update = () => {
      const vh = window.innerHeight;
      layers.forEach((el) => {
        const r = el.parentElement!.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        const speed = parseFloat(el.dataset.parallax || "0.2");
        const offset = (r.top + r.height / 2 - vh / 2) * -speed;
        el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
      });
      ticking = false;
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };

    scan();
    const mo = new MutationObserver(() => scan());
    mo.observe(document.body, { childList: true, subtree: true });
    if (!reduce) { update(); window.addEventListener("scroll", onScroll, { passive: true }); }

    return () => { io.disconnect(); mo.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, []);
  return null;
}

function countUp(el: HTMLElement) {
  el.dataset.counted = "1";
  const target = parseFloat(el.dataset.count!);
  const suffix = el.dataset.suffix ?? "";
  const dur = 1800;
  const start = performance.now();
  const step = (now: number) => {
    const p = Math.min(Math.max((now - start) / dur, 0), 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = `${Math.round(target * eased).toLocaleString()}${suffix}`;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
