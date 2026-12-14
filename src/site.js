import { useEffect } from "react";

export const GITHUB_PROFILE = "https://github.com/adhikariganesh9813";
export const LINKEDIN_PROFILE = "https://www.linkedin.com/in/ganesh-adhikari-148918101";
export const EMAIL = "adhikariganesh9813@gmail.com";

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const navItems = [
  { label: "About", href: "/#about", id: "about" },
  { label: "Experience", href: "/#experience", id: "experience" },
  { label: "Research", href: "/#research", id: "research" },
  { label: "Projects", href: "/#projects", id: "projects" },
  { label: "Apps", href: "/myapps.html" },
  { label: "Certifications", href: "/certifications.html" },
  { label: "Contact", href: "/#contact", id: "contact" },
];

// Cursor-follow glow for every .spotlight element (one delegated listener).
export function useSpotlight() {
  useEffect(() => {
    const onMove = (e) => {
      const el = e.target instanceof Element ? e.target.closest(".spotlight") : null;
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
}

