"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, m } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  Pause,
  Play,
  ShieldCheck,
} from "lucide-react";
import { useAppContext } from "@/components/Providers";
import { tLocale } from "@/data/dictionary";
import { METLIFE_ASSETS } from "@/lib/assets";
import { ResilientImage } from "@/components/ResilientImage";

const HERO_IMG_MAP: Record<string, string> = {
  individuals: METLIFE_ASSETS.hero.individuals,
  businesses: METLIFE_ASSETS.hero.businesses,
  partners: METLIFE_ASSETS.hero.partners,
};

export function HeroSection() {
  const { locale, dir } = useAppContext();
  const t = tLocale(locale);
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % t.heroSlides.length);
    }, 6500);
    return () => clearTimeout(id);
  }, [activeIndex, paused, t.heroSlides.length]);

  const handleSelectSlide = (idx: number) => {
    setActiveIndex(idx);
    setPaused(true);
  };

  const slide = t.heroSlides[activeIndex];
  const ArrowIcon = dir === "rtl" ? ArrowLeft : ArrowRight;

  return (
    <section className="relative overflow-hidden bg-ink text-white">
      {/* Background Image Layer with Crossfade */}
      <div className="absolute inset-0">
        <AnimatePresence initial={false}>
          <m.div
            key={slide.id}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <ResilientImage
              src={HERO_IMG_MAP[slide.id]}
              alt={slide.headline}
              className="h-full w-full object-cover object-center"
            />
          </m.div>
        </AnimatePresence>
        {/* High-contrast directional editorial gradient scrim */}
        <div
          className={`absolute inset-0 ${
            dir === "rtl"
              ? "bg-gradient-to-l from-ink/92 via-ink/75 to-ink/25"
              : "bg-gradient-to-r from-ink/92 via-ink/75 to-ink/25"
          }`}
        />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink/90 to-transparent" />
      </div>

      {/* Main Content */}
      <div className="relative mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 lg:px-8 lg:pt-20 lg:pb-20">
        {/* Audience Switcher Pills */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex rounded-full border border-white/15 bg-white/10 p-1 backdrop-blur-md">
            {t.heroSlides.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectSlide(idx)}
                  className={`relative rounded-full px-4 py-1.5 text-xs font-bold tracking-wide transition-colors sm:text-sm ${
                    active ? "text-ink" : "text-white/80 hover:text-white"
                  }`}
                >
                  {active && (
                    <m.span
                      layoutId="hero-audience-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-white shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{item.eyebrow}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white/85 backdrop-blur-md transition-colors hover:bg-white/20"
            aria-label={paused ? "Play slides" : "Pause slides"}
          >
            {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
            <span>
              {activeIndex + 1} / {t.heroSlides.length}
            </span>
          </button>
        </div>

        {/* Asymmetric Headline + Interactive Quick Card */}
        <div className="mt-10 grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <m.div
                key={slide.id + locale}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                <div className="inline-flex items-center gap-2 rounded-full border border-metlife-green/40 bg-metlife-green/15 px-3.5 py-1 text-xs font-bold text-metlife-green backdrop-blur-sm">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>{slide.eyebrow} · MetLife Egypt</span>
                </div>

                <h1 className="mt-5 font-[family-name:var(--font-display)] text-3xl leading-[1.15] font-bold tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
                  {slide.headline}
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
                  {slide.subcopy}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    href={slide.href}
                    className="inline-flex items-center gap-2 rounded-xl bg-metlife-blue px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-metlife-blue/30 transition-all hover:-translate-y-0.5 hover:bg-metlife-bright"
                  >
                    <span>{slide.ctaPrimary}</span>
                    <ArrowIcon className="h-4 w-4" />
                  </Link>

                  <a
                    href="#simulator"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-bold text-white backdrop-blur-md transition-all hover:border-metlife-green hover:bg-white/20"
                  >
                    <Calculator className="h-4 w-4 text-metlife-green" />
                    <span>{slide.ctaSecondary}</span>
                  </a>
                </div>
              </m.div>
            </AnimatePresence>
          </div>

          {/* Right Quick Digital Action Card (MetLife Signature Gradient Accent) */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-xl sm:p-6">
              <div className="metlife-gradient-bar mb-4 h-1 w-20 rounded-full" />
              <p className="text-xs font-bold tracking-wider text-metlife-green uppercase">
                {locale === "ar" ? "خدمات فورية أونلاين" : "Instant Digital Access"}
              </p>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <Link
                  href="/help?tab=providers"
                  className="group rounded-xl border border-white/10 bg-ink/45 p-3.5 transition-all hover:border-metlife-green/60 hover:bg-ink/70"
                >
                  <p className="text-xs font-bold text-white group-hover:text-metlife-green">
                    {locale === "ar" ? "الشبكة الطبية" : "Medical Network"}
                  </p>
                  <p className="mt-1 text-[11px] text-white/65">
                    {locale === "ar" ? "3,227 مقدم خدمة" : "3,227 Providers"}
                  </p>
                </Link>
                <Link
                  href="/help?tab=claims"
                  className="group rounded-xl border border-white/10 bg-ink/45 p-3.5 transition-all hover:border-metlife-green/60 hover:bg-ink/70"
                >
                  <p className="text-xs font-bold text-white group-hover:text-metlife-green">
                    {locale === "ar" ? "تقديم ومتابعة مطالبة" : "Claims & Tracker"}
                  </p>
                  <p className="mt-1 text-[11px] text-white/65">
                    {locale === "ar" ? "طبي وحياة أونلاين" : "Medical & Life"}
                  </p>
                </Link>
                <Link
                  href="/help?tab=payments"
                  className="group rounded-xl border border-white/10 bg-ink/45 p-3.5 transition-all hover:border-metlife-green/60 hover:bg-ink/70"
                >
                  <p className="text-xs font-bold text-white group-hover:text-metlife-green">
                    {locale === "ar" ? "دفع الأقساط" : "Pay Premiums"}
                  </p>
                  <p className="mt-1 text-[11px] text-white/65">
                    {locale === "ar" ? "فوري · بطاقات · بنكي" : "Fawry · Cards · ACH"}
                  </p>
                </Link>
                <Link
                  href="/help?tab=approval"
                  className="group rounded-xl border border-white/10 bg-ink/45 p-3.5 transition-all hover:border-metlife-green/60 hover:bg-ink/70"
                >
                  <p className="text-xs font-bold text-white group-hover:text-metlife-green">
                    {locale === "ar" ? "الموافقات الطبية" : "Medical Approval"}
                  </p>
                  <p className="mt-1 text-[11px] text-white/65">
                    {locale === "ar" ? "رد خلال 2–3 ساعات" : "24/7 · 2–3h Reply"}
                  </p>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Metrics Strip */}
        <div className="mt-12 grid grid-cols-2 gap-4 border-t border-white/15 pt-8 sm:grid-cols-4">
          {t.trustMetrics.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <p className="font-[family-name:var(--font-display)] text-2xl font-bold text-white sm:text-3xl">
                {metric.value}
              </p>
              <p className="text-xs font-medium text-white/70">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
