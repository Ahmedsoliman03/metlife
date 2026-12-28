"use client";

import React, { useState } from "react";
import { m } from "framer-motion";
import { FileDown, PieChart } from "lucide-react";
import { useAppContext } from "@/components/Providers";
import { FUND_STRATEGIES } from "@/data/catalog";

const MONTHS_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTHS_AR = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];

export function FundPerformanceSection() {
  const { locale } = useAppContext();
  const [activeId, setActiveId] = useState<string>("aggressive");

  const fund =
    FUND_STRATEGIES.find((f) => f.id === activeId) || FUND_STRATEGIES[0];

  const minVal = 98;
  const maxVal = 128;
  const w = 520;
  const h = 180;
  const pad = 16;

  const polylinePts = fund.series
    .map((val, i) => {
      const x = pad + (i / (fund.series.length - 1)) * (w - pad * 2);
      const y = h - pad - ((val - minVal) / (maxVal - minVal)) * (h - pad * 2);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  const months = locale === "ar" ? MONTHS_AR : MONTHS_EN;

  return (
    <section id="fund-performance" className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="metlife-gradient-bar h-1 w-16 rounded-full" />
            <p className="mt-3 text-xs font-extrabold tracking-widest text-metlife-blue uppercase">
              {locale === "ar"
                ? "أداء الصناديق المرتبطة بالوحدات"
                : "UNIT-LINKED FUND PERFORMANCE"}
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold text-ink sm:text-4xl">
              {locale === "ar"
                ? "5 استراتيجيات استثمارية وملفات الأداء الرسمية"
                : "5 Investment Strategies & Official Fact Sheets"}
            </h2>
          </div>

          <a
            href={fund.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-xl bg-ink px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-metlife-blue"
          >
            <FileDown className="h-4 w-4 text-metlife-green" />
            <span>
              {locale === "ar"
                ? `تحميل نشرة ${fund.name.ar} (PDF)`
                : `Download ${fund.name.en} Fact Sheet (PDF)`}
            </span>
          </a>
        </div>

        {/* Strategy Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {FUND_STRATEGIES.map((f) => {
            const active = f.id === activeId;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setActiveId(f.id)}
                className={`relative rounded-xl px-4 py-2.5 text-xs font-bold transition-colors sm:text-sm ${
                  active
                    ? "text-white"
                    : "border border-border bg-surface text-ink/75 hover:border-metlife-blue/40"
                }`}
              >
                {active && (
                  <m.span
                    layoutId="fund-strategy-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-metlife-blue"
                  />
                )}
                <span className="relative z-10">{f.name[locale]}</span>
              </button>
            );
          })}
        </div>

        {/* Details Grid */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 rounded-3xl border border-border bg-white p-5 shadow-xs sm:p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-ink">{fund.name[locale]}</h3>
                <p className="mt-1 text-xs font-semibold text-metlife-teal">
                  {fund.riskLevel[locale]}
                </p>
              </div>
              <div className="rounded-2xl bg-surface px-4 py-2 text-end">
                <p className="text-[11px] font-semibold text-ink/55">
                  {locale === "ar" ? "نموذج العائد السنوي" : "Model Annualized Index"}
                </p>
                <p className="font-[family-name:var(--font-display)] text-2xl font-bold text-metlife-blue">
                  +{fund.annualReturnEstimate}%
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-2xl bg-surface/60 p-4">
              <svg viewBox={`0 0 ${w} ${h}`} className="h-44 w-full">
                <polyline
                  fill="none"
                  stroke="#00aca0"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={polylinePts}
                />
                {fund.series.map((val, i) => {
                  const x = pad + (i / (fund.series.length - 1)) * (w - pad * 2);
                  const y =
                    h - pad - ((val - minVal) / (maxVal - minVal)) * (h - pad * 2);
                  return (
                    <circle
                      key={i}
                      cx={x}
                      cy={y}
                      r="3.5"
                      fill="#ffffff"
                      stroke="#007abc"
                      strokeWidth="2"
                    />
                  );
                })}
              </svg>
              <div className="mt-2 grid grid-cols-6 text-center text-[10px] font-semibold text-ink/50 sm:grid-cols-12">
                {months.map((mName) => (
                  <span key={mName}>{mName}</span>
                ))}
              </div>
            </div>

            <p className="mt-4 text-xs text-ink/60">
              {fund.description[locale]}{" "}
              {locale === "ar"
                ? "(للأرقام الدورية الدقيقة يرجى تحميل ملف PDF الرسمي)."
                : "(Download the official PDF fact sheet above for exact audited monthly unit prices.)"}
            </p>
          </div>

          {/* Asset Allocation Breakdown */}
          <div className="flex min-w-0 flex-col justify-between rounded-3xl border border-border bg-surface p-5 sm:p-6 lg:col-span-5">
            <div>
              <div className="flex items-center gap-2 text-sm font-bold text-ink">
                <PieChart className="h-4 w-4 text-metlife-blue" />
                <span>
                  {locale === "ar" ? "توزيع الأصول المستهدف" : "Target Asset Allocation"}
                </span>
              </div>

              <div className="mt-6 space-y-4">
                {fund.allocation.map((item) => (
                  <div key={item.label.en}>
                    <div className="flex justify-between text-xs font-bold text-ink/80">
                      <span>{item.label[locale]}</span>
                      <span>{item.percent}%</span>
                    </div>
                    <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-white">
                      <m.div
                        key={fund.id + item.label.en}
                        initial={{ width: 0 }}
                        animate={{ width: `${item.percent}%` }}
                        transition={{ duration: 0.45, ease: "easeOut" }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* All 5 PDFs quick list */}
            <div className="mt-6 border-t border-border pt-4">
              <p className="text-[11px] font-bold tracking-wider text-ink/50 uppercase">
                {locale === "ar" ? "جميع نشرات الأداء (PDF)" : "All 5 Official Fact Sheets"}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {FUND_STRATEGIES.map((s) => (
                  <a
                    key={s.id}
                    href={s.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-border bg-white px-2.5 py-1 text-[11px] font-bold text-metlife-deep hover:border-metlife-blue"
                  >
                    {s.name[locale]} ↗
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
