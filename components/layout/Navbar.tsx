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
    <header className="sticky top-0 z-50 pt-3 sm:pt-4">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <nav
          className={`flex items-center gap-3 rounded-2xl px-3.5 py-2.5 transition-shadow sm:px-4 ${
            scrolled ? "glass shadow-lg" : "glass"
          }`}
        >
          <a href="#top" className="mr-auto" aria-label="Optivweb Kendal">
            <Wordmark />
          </a>

          <div className="hidden items-center gap-0.5 lg:flex">
            {t.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-muted transition-colors hover:bg-white/60 hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </div>

          <LanguageToggle className="hidden sm:flex" />

          <a
            href="#kontak"
            className="hidden items-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-deep sm:inline-flex"
          >
            {t.navCta}
            <Icon name="arrow-right" size={16} />
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Tutup menu" : "Buka menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/80 bg-white/60 text-ink lg:hidden"
          >
            <Icon name={open ? "close" : "menu"} size={20} />
          </button>
        </nav>

        <AnimatePresence>
          {open ? (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="glass mt-2 rounded-2xl p-3 lg:hidden"
            >
              <div className="flex flex-col">
                {t.nav.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-3 py-3 text-sm font-semibold text-muted hover:bg-white/60 hover:text-ink"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
              <div className="mt-2 flex items-center justify-between gap-3 border-t border-line/60 pt-3">
                <LanguageToggle />
                <a
                  href="#kontak"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-bold text-white"
                >
                  {t.navCta}
                  <Icon name="arrow-right" size={16} />
                </a>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}
