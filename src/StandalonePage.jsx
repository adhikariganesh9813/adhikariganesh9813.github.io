import { BackToTop, Reveal, SiteFooter, SiteHeader } from "./shared.jsx";
import { useSpotlight } from "./site.js";

export { GitHubIcon, LinkedInIcon } from "./shared.jsx";

export function StandalonePage({ activeLabel, eyebrow, title, description, emptyLabel, emptyDescription, heroAside, heroContent, children }) {
  useSpotlight();

  return (
    <div className="relative flex min-h-screen flex-col">
      <SiteHeader activeLabel={activeLabel} />

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-20 px-6 pb-24 pt-8 md:pt-14">
        <Reveal as="section" className="panel spotlight rounded-[32px] p-8 md:p-12" aria-label={title}>
          <div className={`grid gap-8 ${heroAside ? "md:grid-cols-[1fr_0.8fr] md:items-center" : ""}`}>
            <div className={heroAside ? "max-w-2xl" : "max-w-5xl"}>
              <p className="section-label">{eyebrow}</p>
              <h1 className="section-title mt-4">
                <span className="gradient-text">{title}</span>
              </h1>
              <p className="section-sub">{description}</p>
              {heroContent}
            </div>
            {(heroAside || emptyLabel || emptyDescription) && (
              <div className="panel-inset rounded-[24px] p-7">
                {heroAside ?? (
                  <>
                    <p className="meta-label text-teal/80">// coming soon</p>
                    <div className="mt-5 rounded-2xl border border-dashed border-white/10 bg-white/[0.02] p-6 text-center">
                      <p className="font-display text-lg font-semibold text-ink">{emptyLabel}</p>
                      <p className="mt-2 text-sm leading-relaxed text-slate">{emptyDescription}</p>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </Reveal>
        {children}
      </main>

      <SiteFooter />
      <BackToTop />
    </div>
  );
}
