import { links } from "@/components/links";

const d = (s: number) => ({ animationDelay: `${s}s` });

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true">
      <path d="M4 12L12 4M6 4h6v6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden px-5 pb-12 pt-14 sm:pt-20">
      {/* Background: red glow and a faint grid */}
      <div className="glow-orb pointer-events-none absolute left-1/2 top-[-180px] h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(229,50,45,0.55),rgba(229,50,45,0)_68%)] blur-2xl" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />

      <div className="relative mx-auto flex w-full max-w-[440px] flex-col items-center text-center">
        {/* Mark with a spinning red ring */}
        <div className="rise relative grid h-24 w-24 place-items-center" style={d(0)}>
          <span className="ring-spin absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,#e5322d,transparent_35%,transparent_65%,#e5322d)]" />
          <span className="absolute inset-[3px] rounded-full bg-night" />
          <span className="relative text-[28px] font-black tracking-[-0.06em]">
            N<span className="text-red">L</span>
          </span>
        </div>

        <h1 className="wordmark mt-7 text-[44px] font-black uppercase leading-none tracking-[-0.04em] sm:text-[52px]" aria-label="Nexlevr">
          {"NEXLEVR".split("").map((ch, i) => (
            <span key={i} aria-hidden="true" style={d(0.15 + i * 0.05)} className={i >= 3 ? "text-red" : undefined}>
              {ch}
            </span>
          ))}
        </h1>

        <p className="rise mt-4 text-lg font-semibold leading-snug" style={d(0.55)}>
          We turn AI into business advantage.
        </p>
        <p className="rise mt-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.25em] text-smoke" style={d(0.65)}>
          <span className="live-dot h-1.5 w-1.5 rounded-full bg-red" />
          Remote-first · Worldwide
        </p>

        <ul className="mt-10 w-full space-y-3">
          {links.map((link, i) => {
            const featured = i === 0;
            return (
              <li key={link.href} className="rise" style={d(0.75 + i * 0.09)}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`link-card group relative flex items-center gap-4 overflow-hidden rounded-2xl border px-4 py-4 text-left transition duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red active:scale-[0.98] ${
                    featured
                      ? "border-red bg-red text-white shadow-[0_18px_40px_-18px_rgba(229,50,45,0.9)] hover:bg-[#f03b35]"
                      : "border-white/10 bg-coal hover:border-red/70 hover:shadow-[0_18px_40px_-24px_rgba(229,50,45,0.8)]"
                  }`}
                >
                  <span
                    className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl transition-colors duration-300 ${
                      featured ? "bg-black/20 text-white" : "bg-red/12 text-red group-hover:bg-red group-hover:text-white"
                    }`}
                  >
                    {link.icon}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[17px] font-bold leading-tight">{link.label}</span>
                    <span className={`block truncate text-[13px] ${featured ? "text-white/80" : "text-smoke"}`}>{link.detail}</span>
                  </span>
                  <span
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:rotate-12 ${
                      featured ? "bg-white text-red" : "bg-white/5 text-white group-hover:bg-red"
                    }`}
                  >
                    <Arrow />
                  </span>
                </a>
              </li>
            );
          })}
        </ul>

        <footer className="rise mt-12 text-[13px] text-smoke" style={d(1.3)}>
          © 2026 Nexlevr. Building what’s next.
        </footer>
      </div>
    </main>
  );
}
