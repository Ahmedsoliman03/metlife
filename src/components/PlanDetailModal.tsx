"use client";

import React from "react";
import Link from "next/link";
import { AnimatePresence, m } from "framer-motion";
import { CheckCircle2, ExternalLink, ShieldCheck, X } from "lucide-react";
import { useAppContext } from "@/components/Providers";

export function PlanDetailModal() {
  const { locale, selectedPlan, setSelectedPlan } = useAppContext();

  const officialUrl = selectedPlan
    ? `https://www.metlife.eg${
        locale === "ar" ? selectedPlan.officialPathAr : selectedPlan.officialPathEn
      }`
    : "";

  return (
    <AnimatePresence>
      {selectedPlan && (
        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedPlan(null)}
          className="fixed inset-0 z-[65] flex items-center justify-center bg-ink/60 p-4 backdrop-blur-sm"
        >
          <m.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 300, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-border bg-white shadow-2xl"
          >
            <div className="metlife-gradient-bar h-1.5 w-full" />
            <div className="p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-metlife-blue/10 px-3 py-1 text-xs font-bold text-metlife-deep">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    {selectedPlan.currency.join(" / ")} · {selectedPlan.minTermYears}–
                    {selectedPlan.maxTermYears}{" "}
                    {locale === "ar" ? "سنوات" : "Years"}
                  </span>
                  <h3 className="mt-3 text-2xl font-bold text-ink">
                    {selectedPlan.title[locale]}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-metlife-blue">
                    {selectedPlan.subtitle[locale]}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedPlan(null)}
                  className="rounded-full bg-surface p-2 text-ink/60 transition-colors hover:bg-surface-alt hover:text-ink"
                  aria-label="Close modal"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-ink/75">
                {selectedPlan.description[locale]}
              </p>

              <div className="mt-5 rounded-2xl bg-surface p-4">
                <p className="text-xs font-bold tracking-wider text-ink/50 uppercase">
                  {locale === "ar" ? "أبرز المزايا" : "Key Plan Highlights"}
                </p>
                <ul className="mt-3 space-y-2.5">
                  {selectedPlan.highlights[locale].map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2.5 text-sm font-medium text-ink"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-metlife-green" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 rounded-xl border border-metlife-teal/25 bg-metlife-teal/5 px-4 py-3 text-xs font-medium text-ink/80">
                <strong className="text-metlife-deep">
                  {locale === "ar" ? "مثالي لـ: " : "Ideal for: "}
                </strong>
                {selectedPlan.idealFor[locale]}
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/#lets-connect"
                  onClick={() => setSelectedPlan(null)}
                  className="inline-flex w-full items-center justify-center rounded-xl bg-metlife-blue px-5 py-3 text-sm font-bold text-white shadow-sm transition-all hover:bg-metlife-deep sm:w-auto sm:flex-1"
                >
                  {locale === "ar" ? "اطلب استشارة مجانية" : "Request Adviser Callback"}
                </Link>
                <a
                  href={officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-border bg-white px-4 py-3 text-xs font-bold text-ink/80 transition-colors hover:border-metlife-blue hover:text-metlife-blue sm:w-auto"
                >
                  <span>{locale === "ar" ? "الصفحة الرسمية" : "Official Page"}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
