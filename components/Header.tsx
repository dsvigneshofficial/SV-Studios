"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, X } from "lucide-react";
import { navItems, site } from "@/lib/site";
import Button from "@/components/ui/Button";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState<string>("home");
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["home", "about", "services", "packages", "gallery", "testimonials", "contact"];
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-transparent bg-sv-white/95 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1320px] items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="/"
          aria-label="SV Studios home"
          className="flex shrink-0 items-center"
        >
          <Image
            src="/brand/sv-studios-logo.png"
            alt="SV Studios logo"
            width={2000}
            height={976}
            priority
            loading="eager"
            className="h-11 w-auto sm:h-14"
          />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 xl:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-[15px] font-semibold tracking-wide transition-colors ${
                active === item.href.split("#")[1]
                  ? "text-sv-orange"
                  : "text-sv-charcoal hover:text-sv-orange"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button
            bookingTrigger
            bookingLabel="header"
            size="md"
            className="hidden sm:inline-flex"
          >
            Book Now
          </Button>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-sv-charcoal/15 text-sv-charcoal transition-colors hover:border-sv-orange hover:text-sv-orange xl:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0.1 : 0.25 }}
            className="fixed inset-0 z-[60] flex flex-col bg-sv-cream lg:hidden"
          >
            <div className="mx-auto flex h-[72px] w-full max-w-[1320px] items-center justify-between px-5 sm:px-8">
              <Image
                src="/brand/sv-studios-logo.png"
                alt="SV Studios logo"
                width={2000}
                height={976}
                className="h-9 w-auto"
              />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-sv-charcoal/15 text-sv-charcoal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center px-8">
              <ul className="space-y-2">
                {navItems.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={reduce ? { opacity: 1 } : { opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: reduce ? 0 : 0.06 * i, duration: 0.4 }}
                  >
                    <a
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="group flex items-center gap-4 py-3"
                    >
                      <span className="text-[11px] font-bold text-sv-orange">
                        0{i + 1}
                      </span>
                      <span className="font-display text-3xl text-sv-charcoal transition-colors group-hover:text-sv-orange">
                        {item.label}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <div className="space-y-4 px-8 pb-12">
              <Button
                bookingTrigger
                bookingLabel="mobile_menu"
                size="lg"
                className="w-full"
              >
                Book Now
              </Button>
              <p className="text-center text-xs tracking-wide text-sv-muted">
                {site.locationShort} · {site.phoneDisplay}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}