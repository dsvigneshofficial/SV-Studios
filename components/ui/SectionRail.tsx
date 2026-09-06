"use client";

import { useEffect, useState } from "react";

const railSections = [
  { id: "home", no: "01", label: "HOME" },
  { id: "about", no: "02", label: "ABOUT" },
  { id: "services", no: "03", label: "SERVICES" },
  { id: "packages", no: "04", label: "PACKAGES" },
  { id: "gallery", no: "05", label: "GALLERY" },
  { id: "testimonials", no: "06", label: "TESTIMONIALS" },
  { id: "contact", no: "07", label: "CONTACT" },
  { id: "footer", no: "09", label: "FOOTER" },
] as const;

export default function SectionRail() {
  const [active, setActive] = useState<string>("home");

  useEffect(() => {
    const visible = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.set(entry.target.id, entry.intersectionRatio);
          else visible.delete(entry.target.id);
        }
        let best = "";
        let bestRatio = -1;
        for (const [id, ratio] of visible) {
          if (ratio > bestRatio) {
            best = id;
            bestRatio = ratio;
          }
        }
        if (best) setActive(best);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.1, 0.4, 0.8] },
    );

    for (const s of railSections) {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, []);

  return (
    <nav
      aria-label="Section navigation"
      className="fixed left-6 top-1/2 z-40 hidden -translate-y-1/2 lg:block"
    >
      <ul className="space-y-3">
        {railSections.map((s) => {
          const isActive = active === s.id;
          return (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className="group flex items-center gap-3"
                aria-current={isActive ? "true" : undefined}
              >
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-full border text-[10px] font-semibold tracking-wide transition-all duration-300 ${
                    isActive
                      ? "border-sv-orange bg-sv-orange text-white"
                      : "border-sv-charcoal/20 bg-transparent text-sv-muted group-hover:border-sv-orange group-hover:text-sv-orange"
                  }`}
                >
                  {s.no}
                </span>
                <span
                  className={`text-[10px] font-semibold tracking-[0.2em] transition-all duration-300 ${
                    isActive
                      ? "text-sv-orange opacity-100"
                      : "text-sv-muted opacity-0 group-hover:opacity-100"
                  }`}
                >
                  {s.label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}