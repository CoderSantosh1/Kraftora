export default function SectionHeading({ eyebrow, title, accent, text, light = false }: { eyebrow: string; title: string; accent: string; text?: string; light?: boolean }) {
  return (
    <div className="reveal mx-auto mb-14 max-w-2xl text-center">
      <p className={`mb-3 text-sm font-medium uppercase tracking-[0.25em] ${light ? "text-kraft-600" : "text-kraft-400"}`}>{eyebrow}</p>
      <h2 className={`font-serif text-4xl font-semibold sm:text-[48px] ${light ? "text-forest-900" : "text-white"}`}>
        {title} <span className={light ? "text-kraft-600" : "text-kraft-400"}>{accent}</span>
      </h2>
      {text && <p className={`mt-4 text-lg ${light ? "text-forest-700/80" : "text-kraft-100/70"}`}>{text}</p>}
    </div>
  );
}
