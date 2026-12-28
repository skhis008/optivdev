"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLang } from "@/lib/i18n";
import { Wordmark } from "@/components/ui/Monogram";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { Icon } from "@/components/ui/Icon";

export function Navbar() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 px-3 sm:top-[22px]">
      <div className="pointer-events-auto relative mx-auto w-full max-w-[1120px] sm:w-fit">
        <nav
          className={`flex items-center gap-2 rounded-[18px] border border-line bg-white/85 px-3 py-1.5 backdrop-blur-[14px] transition-shadow duration-300 sm:gap-4 sm:pl-[18px] sm:pr-[7px] lg:gap-5 ${
            scrolled ? "shadow-[var(--shadow)]" : "shadow-[var(--shadow-sm)]"
          }`}
        >
          <a href="#top" className="mr-auto sm:mr-0" aria-label="Klinik IT Udinus">
            <Wordmark compact />
          </a>

          <div className="hidden items-center gap-5 lg:flex">
            {t.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap text-[14.5px] font-medium text-ink-2 transition-colors hover:text-brand"
              >
                {item.label}
              </a>
            ))}
          </div>

          <LanguageToggle className="hidden sm:flex" />

          <a
            href="#kontak"
            className="tm-btn tm-btn-dark tm-btn-sm hidden sm:inline-flex"
          >
            {t.navCta}
            <Icon name="arrow-right" size={15} />
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Tutup menu" : "Buka menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] text-ink transition-colors hover:bg-mist lg:hidden"
          >
            <Icon name={open ? "close" : "menu"} size={20} />
          </button>
        </nav>

        <AnimatePresence>
          {open ? (
            <motion.div
              key="nav-menu"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}
              className="absolute inset-x-0 top-[calc(100%+8px)] z-50 grid gap-0.5 rounded-2xl border border-line bg-white p-2 shadow-[var(--shadow)] lg:hidden"
            >
              {t.nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-[10px] px-3.5 py-3 text-[15.5px] font-medium text-ink-2 transition-colors hover:bg-mist hover:text-ink"
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-1.5 grid grid-cols-2 items-center gap-2 border-t border-line-2 pt-2.5">
                <LanguageToggle />
                <a
                  href="#kontak"
                  onClick={() => setOpen(false)}
                  className="tm-btn tm-btn-dark tm-btn-sm"
                >
                  {t.navCta}
                </a>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}
