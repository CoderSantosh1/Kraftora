"use client";
import { useEffect, useState } from "react";

export default function ScrollExtras() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-[70] h-1 origin-left bg-gradient-to-r from-kraft-500 via-kraft-300 to-kraft-500" style={{ transform: `scaleX(${progress})` }} />
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        // Some browser extensions inject a `translate` style on floating corner buttons before hydration
        suppressHydrationWarning
        className={`fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-kraft-400 text-forest-950 shadow-xl transition-all duration-500 hover:-translate-y-1 hover:bg-kraft-300 ${progress > 0.08 ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}
      >
        <svg className="absolute inset-0 h-12 w-12 -rotate-90" viewBox="0 0 48 48"><circle cx="24" cy="24" r="22" fill="none" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2" /><circle cx="24" cy="24" r="22" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray={138.2} strokeDashoffset={138.2 * (1 - progress)} /></svg>
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
      </button>
    </>
  );
}
