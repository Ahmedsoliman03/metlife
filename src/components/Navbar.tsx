"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, m } from "framer-motion";
import {
  ChevronDown,
  Globe,
  Menu,
  Phone,
  Search,
  User,
  X,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import { useAppContext } from "@/components/Providers";
import { tLocale } from "@/data/dictionary";
import { METLIFE_ASSETS } from "@/lib/assets";
import { ResilientImage } from "@/components/ResilientImage";

const PROMO_IMAGES: Record<string, string> = {
  "who-we-are": METLIFE_ASSETS.cards.aboutUs,
  individuals: METLIFE_ASSETS.hero.individuals,
  businesses: METLIFE_ASSETS.cards.smeBenefits,
  partners: METLIFE_ASSETS.cards.partners,
  help: METLIFE_ASSETS.cards.findMedical,
};

export function Navbar() {
  const { locale, dir, toggleLocale, setSearchOpen } = useAppContext();
  const t = tLocale(locale);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveMenu(null);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const currentSection = t.nav.find((n) => n.id === activeMenu);
  const DirectionalArrow = dir === "rtl" ? ArrowLeft : ArrowRight;

  return (
    <header ref={navRef} className="sticky top-0 z-50 w-full">
      {/* Top Utility Bar */}
      <div className="bg-ink text-white/90 text-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="tel:19798"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-metlife-green"
            >
              <Phone className="h-3.5 w-3.5 text-metlife-green" />
              <span>{t.hotlineIndividuals}</span>
            </a>
            <span className="hidden text-white/30 sm:inline">|</span>
            <a
              href="tel:19097"
              className="hidden items-center gap-1.5 transition-colors hover:text-metlife-green sm:inline-flex"
            >
              <Phone className="h-3.5 w-3.5 text-metlife-teal" />
              <span>{t.hotlineCorporate}</span>
            </a>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggleLocale}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3 py-0.5 font-medium text-white transition-all hover:border-metlife-green hover:bg-white/10"
              aria-label="Switch language"
            >
              <Globe className="h-3.5 w-3.5 text-metlife-green" />
              <span>{t.languageToggle}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Glass Header */}
      <div
        onMouseLeave={() => setActiveMenu(null)}
        className={`relative border-b transition-all duration-300 ${
          scrolled
            ? "border-border/80 bg-white/95 shadow-md backdrop-blur-md"
            : "border-border/50 bg-white/98"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-18 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link
            href="/"
            onClick={() => setActiveMenu(null)}
            className="flex shrink-0 items-center gap-2 focus:outline-none"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={METLIFE_ASSETS.logoLocal}
              alt={t.brandName}
              className="h-7 w-auto sm:h-9"
            />
          </Link>

          {/* Desktop 5-Pillar Navigation */}
          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label="Main Navigation"
          >
            {t.nav.map((item) => {
              const isOpen = activeMenu === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    setActiveMenu(isOpen ? null : item.id)
                  }
                  onMouseEnter={() => setActiveMenu(item.id)}
                  className={`group relative flex items-center gap-1 rounded-lg px-3 py-2 text-[13px] font-bold tracking-wide transition-colors ${
                    isOpen
                      ? "bg-surface text-metlife-blue"
                      : "text-ink/85 hover:bg-surface hover:text-metlife-blue"
                  }`}
                  aria-expanded={isOpen}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-metlife-blue" : "text-ink/50"
                    }`}
                  />
                  {isOpen && (
                    <m.span
                      layoutId="nav-active-pill"
                      className="metlife-gradient-bar absolute right-3 bottom-0 left-3 h-0.5 rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Utility Actions */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium text-ink/75 transition-all hover:border-metlife-blue hover:text-metlife-blue"
              aria-label="Open search"
            >
              <Search className="h-4 w-4 text-metlife-blue" />
              <span className="hidden xl:inline">
                {locale === "ar" ? "بحث" : "Search"}
              </span>
              <kbd className="hidden rounded bg-white px-1.5 py-0.5 text-[10px] font-semibold text-ink/50 shadow-2xs xl:inline">
                {t.searchShortcut}
              </kbd>
            </button>

            <a
              href={METLIFE_ASSETS.portalLoginUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-lg bg-metlife-blue px-4 py-2 text-xs font-bold tracking-wide text-white shadow-sm transition-all hover:bg-metlife-deep hover:shadow-md sm:inline-flex"
            >
              <User className="h-3.5 w-3.5" />
              <span>{t.loginLabel}</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-ink lg:hidden"
              aria-label="Toggle mobile menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Desktop Mega-Menu Panel (single persistent overlay shell prevents double-stack flash) */}
        <AnimatePresence>
          {currentSection && (
            <m.div
              key="mega-menu-shell"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              className="absolute inset-x-0 top-full z-40 hidden border-t border-border/80 bg-white shadow-2xl lg:block"
            >
              <div className="metlife-gradient-bar h-0.5 w-full" />
              <div
                key={currentSection.id}
                className="mx-auto grid max-w-7xl grid-cols-12 gap-8 px-8 py-8"
              >
                {/* Left Promo Panel */}
                <div className="col-span-4 overflow-hidden rounded-2xl border border-border bg-surface">
                  <div className="relative h-36 w-full overflow-hidden">
                    <ResilientImage
                      src={PROMO_IMAGES[currentSection.id] || METLIFE_ASSETS.hero.individuals}
                      alt={currentSection.promoTitle}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/30 to-transparent" />
                    <span className="absolute bottom-3 left-4 right-4 text-lg font-bold text-white">
                      {currentSection.promoTitle}
                    </span>
                  </div>
                  <div className="p-5">
                    <p className="text-sm leading-relaxed text-ink/75">
                      {currentSection.promoCopy}
                    </p>
                    <Link
                      href={currentSection.promoHref}
                      onClick={() => setActiveMenu(null)}
                      className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-metlife-blue hover:text-metlife-deep"
                    >
                      <span>{currentSection.promoCta}</span>
                      <DirectionalArrow className="h-4 w-4" />
                    </Link>
                  </div>
                </div>

                {/* Right Link Columns */}
                <div className="col-span-8 grid grid-cols-2 gap-8 py-2">
                  {currentSection.columns.map((col, idx) => (
                    <div key={idx} className="space-y-3">
                      {col.heading && (
                        <Link
                          href={col.headingHref || "#"}
                          onClick={() => setActiveMenu(null)}
                          className="inline-block border-b-2 border-metlife-green pb-1 text-xs font-extrabold tracking-wider text-metlife-deep uppercase"
                        >
                          {col.heading}
                        </Link>
                      )}
                      <ul className="space-y-2">
                        {col.items.map((link) => (
                          <li key={link.label}>
                            <Link
                              href={link.href}
                              onClick={() => setActiveMenu(null)}
                              className="group flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-ink/85 transition-all hover:bg-surface hover:text-metlife-blue"
                            >
                              <span>{link.label}</span>
                              <DirectionalArrow className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </m.div>
          )}
        </AnimatePresence>

        {/* Mobile Drawer (overlay anchored below header so closing never shifts scroll height) */}
        <AnimatePresence>
          {mobileOpen && (
            <m.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              className="absolute inset-x-0 top-full z-40 overflow-hidden border-t border-border bg-white shadow-2xl lg:hidden"
            >
              <div className="max-h-[75vh] space-y-4 overflow-y-auto px-4 py-5">
                {t.nav.map((sec) => (
                  <div
                    key={sec.id}
                    className="rounded-xl border border-border/80 bg-surface/60 p-4"
                  >
                    <Link
                      href={sec.promoHref}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between text-sm font-bold text-metlife-deep"
                    >
                      <span>{sec.label}</span>
                      <DirectionalArrow className="h-4 w-4" />
                    </Link>
                    <div className="mt-2.5 grid grid-cols-1 gap-1.5">
                      {sec.columns.flatMap((c) => c.items).slice(0, 6).map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className="rounded-md px-2 py-1 text-xs font-medium text-ink/80 hover:bg-white hover:text-metlife-blue"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
                <a
                  href={METLIFE_ASSETS.portalLoginUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-metlife-blue py-3 text-sm font-bold text-white"
                >
                  <User className="h-4 w-4" />
                  <span>{t.loginLabel} · myMetLife</span>
                </a>
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
