"use client";

import React, { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  GraduationCap,
  HeartPulse,
  Shield,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { useAppContext } from "@/components/Providers";
import { tLocale } from "@/data/dictionary";
import { INSURANCE_PLANS } from "@/data/catalog";

const INTENT_ICONS = {
  "protect-family": Shield,
  "grow-wealth": TrendingUp,
  "educate-children": GraduationCap,
  "health-critical": HeartPulse,
  "employee-benefits": Briefcase,
} as const;

export function NeedMatcher() {
  const { locale, dir, setSelectedPlan } = useAppContext();
  const t = tLocale(locale);
  const [selectedIntentId, setSelectedIntentId] = useState<string>(
    t.sortingHat.intents[0].id
  );

  const activeIntent =
    t.sortingHat.intents.find((i) => i.id === selectedIntentId) ||
    t.sortingHat.intents[0];

  const matchingPlans = INSURANCE_PLANS.filter((p) =>
    (activeIntent.planIds as readonly string[]).includes(p.id)
  );
  const ArrowIcon = dir === "rtl" ? ArrowLeft : ArrowRight;

  return (
    <section className="relative z-10 -mt-6 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-border bg-white shadow-xl">
        <div className="metlife-gradient-bar h-1.5 w-full" />

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Guidance Header */}
          <div className="metlife-dark-gradient flex min-w-0 flex-col justify-between p-6 text-white sm:p-9 lg:col-span-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold tracking-wider text-metlife-green uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                {t.sortingHat.eyebrow}
              </span>
              <h2 className="mt-4 font-[family-name:var(--font-display)] text-2xl leading-snug font-bold sm:text-3xl">
                {t.sortingHat.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/75">
                {t.sortingHat.subtitle}
              </p>
            </div>

            <div className="mt-8 rounded-2xl border border-white/15 bg-white/10 p-4 text-xs text-white/85">
              {locale === "ar"
                ? "تم ترشيح البرامج بناءً على منتجات ميت لايف مصر المعتمدة للأفراد والشركات."
                : "Recommendations map directly to MetLife Egypt's live individual and corporate product portfolio."}
            </div>
          </div>

          {/* Right Interactive Selector + Matched Plans */}
          <div className="min-w-0 p-5 sm:p-8 lg:col-span-8">
            <div className="flex flex-wrap gap-2.5">
              {t.sortingHat.intents.map((intent) => {
                const Icon =
                  INTENT_ICONS[intent.id as keyof typeof INTENT_ICONS] || Shield;
                const active = intent.id === activeIntent.id;
                return (
                  <button
                    key={intent.id}
                    type="button"
                    onClick={() => setSelectedIntentId(intent.id)}
                    className={`relative flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-start transition-all ${
                      active
                        ? "border-metlife-blue bg-metlife-blue/5 text-ink shadow-sm"
                        : "border-border bg-surface/70 text-ink/75 hover:border-metlife-blue/40 hover:bg-white"
                    }`}
                  >
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                        active
                          ? "bg-metlife-blue text-white"
                          : "bg-white text-metlife-deep"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold sm:text-sm">{intent.label}</p>
                      <p className="text-[11px] text-ink/55">{intent.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Matched Plans Grid */}
            <AnimatePresence mode="wait">
              <m.div
                key={activeIntent.id + locale}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="mt-6 grid gap-4 sm:grid-cols-2"
              >
                {matchingPlans.map((plan) => (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => setSelectedPlan(plan)}
                    className="group flex flex-col justify-between rounded-2xl border border-border bg-surface/50 p-4 text-start transition-all hover:-translate-y-0.5 hover:border-metlife-blue hover:bg-white hover:shadow-md"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full bg-metlife-blue/10 px-2.5 py-0.5 text-[11px] font-bold text-metlife-deep">
                          {plan.currency.join(" / ")}
                        </span>
                        <ArrowIcon className="h-4 w-4 text-ink/35 transition-transform group-hover:text-metlife-blue" />
                      </div>
                      <h3 className="mt-2.5 text-base font-bold text-ink group-hover:text-metlife-blue">
                        {plan.title[locale]}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-ink/65">
                        {plan.subtitle[locale]}
                      </p>
                    </div>
                    <p className="mt-3 text-[11px] font-bold text-metlife-teal">
                      {locale === "ar" ? "عرض التفاصيل والمزايا ←" : "View highlights & terms →"}
                    </p>
                  </button>
                ))}
              </m.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
