import { useEffect, useRef, useState } from "react";
import { EMAIL, GITHUB_PROFILE, LINKEDIN_PROFILE, navItems, prefersReducedMotion } from "./site.js";

/* ── Icons ── */
export const GitHubIcon = ({ className = "h-5 w-5" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.165 6.839 9.49.5.09.682-.217.682-.482 0-.237-.009-.867-.013-1.702-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.295 2.747-1.026 2.747-1.026.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.741 0 .267.18.578.688.48C19.138 20.161 22 16.416 22 12c0-5.523-4.477-10-10-10z" />
  </svg>
);

export const LinkedInIcon = ({ className = "h-5 w-5" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

export const MailIcon = ({ className = "h-5 w-5" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ArrowIcon = ({ className = "h-4 w-4" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M7 17 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* ── Navigation ── */
export function SiteHeader({ activeLabel }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const progressRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${p})`;
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="sticky top-0 z-40 transition-colors duration-300"
      style={{
        background: scrolled || menuOpen ? "rgba(5,7,13,0.78)" : "transparent",
        backdropFilter: scrolled || menuOpen ? "blur(16px)" : "none",
        WebkitBackdropFilter: scrolled || menuOpen ? "blur(16px)" : "none",
        borderBottom: `1px solid ${scrolled ? "rgba(148,163,184,0.12)" : "transparent"}`,
      }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="/" className="group flex items-center gap-3" aria-label="Ganesh Adhikari, home">
          <span className="grid h-9 w-9 place-items-center rounded-xl font-display text-sm font-bold text-[#04111a]"
            style={{ background: "linear-gradient(135deg,#67e8f9,#a78bfa)" }}>
            GA
          </span>
          <span className="font-display text-lg font-semibold tracking-tight text-ink">
            Ganesh<span className="text-slate"> Adhikari</span>
          </span>
        </a>

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <a key={item.label} href={item.href} data-nav={item.id}
              className={`nav-link ${item.label === activeLabel ? "is-active" : ""}`}>
              {item.label}
            </a>
          ))}
          <a href={GITHUB_PROFILE} target="_blank" rel="noreferrer" className="github-btn ml-3" aria-label="GitHub profile">
            <GitHubIcon className="h-4 w-4" /> GitHub
          </a>
        </nav>

        <button
          className="github-btn lg:hidden"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "close" : "menu"}
        </button>
      </div>

      {menuOpen && (
        <nav className="border-t border-white/5 px-6 pb-5 pt-2 lg:hidden" aria-label="Mobile navigation">
          <div className="flex flex-col">
            {navItems.map((item) => (
              <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)}
                className={`rounded-lg px-3 py-3 text-base font-medium ${item.label === activeLabel ? "text-teal" : "text-ink/85"}`}>
                {item.label}
              </a>
            ))}
            <a href={GITHUB_PROFILE} target="_blank" rel="noreferrer"
              className="mt-1 inline-flex items-center gap-2 rounded-lg px-3 py-3 text-base font-medium text-ink/85">
              <GitHubIcon className="h-4 w-4" /> GitHub
            </a>
          </div>
        </nav>
      )}
      <div ref={progressRef} className="scroll-progress" style={{ transform: "scaleX(0)" }} aria-hidden="true" />
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-white/5">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-slate md:flex-row">
        <p className="mono text-xs">© {new Date().getFullYear()} Ganesh Adhikari · built with React + Vite</p>
        <div className="flex items-center gap-5">
          <a className="inline-flex items-center gap-1.5 hover:text-teal" href={LINKEDIN_PROFILE} target="_blank" rel="noreferrer">
            <LinkedInIcon className="h-4 w-4" /> LinkedIn
          </a>
          <a className="inline-flex items-center gap-1.5 hover:text-teal" href={GITHUB_PROFILE} target="_blank" rel="noreferrer">
            <GitHubIcon className="h-4 w-4" /> GitHub
          </a>
          <a className="inline-flex items-center gap-1.5 hover:text-teal" href={`mailto:${EMAIL}`}>
            <MailIcon className="h-4 w-4" /> Email
          </a>
        </div>
      </div>
    </footer>
  );
}

/* ── Effects ── */

// Adds .is-visible once the element scrolls into view.
export function Reveal({ as = "div", delay = 0, className = "", children, ...rest }) {
  const Tag = as;
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      el.classList.add("is-visible");
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ "--delay": `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  );
}

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" })}
      className={`back-to-top ${show ? "flex" : "hidden"}`} aria-label="Back to top">
      ↑
    </button>
  );
}
