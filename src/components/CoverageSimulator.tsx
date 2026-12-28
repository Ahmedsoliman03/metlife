"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { m } from "framer-motion";
import { Calculator, ShieldCheck, TrendingUp } from "lucide-react";
import { useAppContext } from "@/components/Providers";
import { FUND_STRATEGIES } from "@/data/catalog";

export function CoverageSimulator() {
  const { locale } = useAppContext();
  const [currency, setCurrency] = useState<"EGP" | "USD">("EGP");
  const [monthlyAmount, setMonthlyAmount] = useState(3500);
  const [years, setYears] = useState(15);
  const [age, setAge] = useState(32);
  const [strategyId, setStrategyId] = useState<string>("balanced");

  const activeStrategy =
    FUND_STRATEGIES.find((s) => s.id === strategyId) || FUND_STRATEGIES[1];

  const effectiveMonthly = currency === "USD" ? Math.round(monthlyAmount / 35) : monthlyAmount;

  const projection = useMemo(() => {
    const annualRate =
      currency === "USD"
        ? Math.max(activeStrategy.annualReturnEstimate * 0.35, 5.2) / 100
        : activeStrategy.annualReturnEstimate / 100;
    const monthlyRate = annualRate / 12;

    const points: { year: number; contributed: number; projected: number }[] = [];
    let balance = 0;
    let totalContributed = 0;

    for (let y = 1; y <= years; y++) {
      for (let mth = 0; mth < 12; mth++) {
        balance = (balance + effectiveMonthly) * (1 + monthlyRate * 0.9);
        totalContributed += effectiveMonthly;
      }
      points.push({
        year: y,
        contributed: Math.round(totalContributed),
        projected: Math.round(balance),
      });
    }

    const finalProjected = points[points.length - 1]?.projected || 0;
    const finalContributed = points[points.length - 1]?.contributed || 0;
    const lifeCover = Math.round(
      effectiveMonthly * 12 * Math.max(10, 65 - age) * 0.6
    );

    return {
      points,
      finalProjected,
      finalContributed,
      estimatedGain: Math.max(0, finalProjected - finalContributed),
      lifeCover,
    };
  }, [effectiveMonthly, years, age, activeStrategy.annualReturnEstimate, currency]);

  // SVG Chart Path Coordinates
  const maxVal = Math.max(projection.finalProjected, 1);
  const width = 560;
  const height = 220;
  const padX = 16;
  const padY = 18;

  const projectedPoints = projection.points
    .map((pt, idx) => {
      const x =
        padX +
        (idx / Math.max(projection.points.length - 1, 1)) * (width - padX * 2);
      const y = height - padY - (pt.projected / maxVal) * (height - padY * 2);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  const contributedPoints = projection.points
    .map((pt, idx) => {
      const x =
        padX +
        (idx / Math.max(projection.points.length - 1, 1)) * (width - padX * 2);
      const y = height - padY - (pt.contributed / maxVal) * (height - padY * 2);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  const areaPath =
    projection.points.length > 0
      ? `M ${padX},${height - padY} L ${projectedPoints} L ${width - padX},${height - padY} Z`
      : "";

  const formatMoney = (val: number) =>
    `${val.toLocaleString("en-US")} ${currency}`;

  return (
    <section id="simulator" className="bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-metlife-blue/10 px-3 py-1 text-xs font-bold text-metlife-deep">
              <Calculator className="h-3.5 w-3.5" />
              {locale === "ar"
                ? "محاكي الحماية والادخار الذكي"
                : "INTERACTIVE PROTECTION & WEALTH SIMULATOR"}
            </span>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold text-ink sm:text-4xl">
              {locale === "ar"
                ? "خطط لمستقبلك بالأرقام اللحظية"
                : "See Your Protection & Growth in Real Time"}
            </h2>
          </div>

          {/* Currency Switcher */}
          <div className="inline-flex self-start rounded-xl border border-border bg-white p-1">
            {(["EGP", "USD"] as const).map((cur) => (
              <button
                key={cur}
                type="button"
                onClick={() => setCurrency(cur)}
                className={`rounded-lg px-4 py-1.5 text-xs font-bold transition-colors ${
                  currency === cur
                    ? "bg-metlife-blue text-white"
                    : "text-ink/70 hover:text-ink"
                }`}
              >
                {cur}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Controls Column */}
          <div className="min-w-0 space-y-6 rounded-3xl border border-border bg-white p-5 shadow-sm sm:p-8 lg:col-span-5">
            {/* Monthly Contribution Slider */}
            <div>
              <div className="flex items-center justify-between text-sm font-bold">
                <span className="text-ink/80">
                  {locale === "ar" ? "المساهمة الشهرية" : "Monthly Contribution"}
                </span>
                <span className="text-metlife-blue">
                  {formatMoney(effectiveMonthly)}
                </span>
              </div>
              <input
                type="range"
                min={1000}
                max={25000}
                step={500}
                value={monthlyAmount}
                onChange={(e) => setMonthlyAmount(Number(e.target.value))}
                className="mt-3 h-2 w-full cursor-pointer accent-metlife-blue"
              />
              <div className="mt-1 flex justify-between text-[11px] text-ink/45">
                <span>{currency === "USD" ? "30 USD" : "1,000 EGP"}</span>
                <span>{currency === "USD" ? "715 USD" : "25,000 EGP"}</span>
              </div>
            </div>

            {/* Horizon Slider */}
            <div>
              <div className="flex items-center justify-between text-sm font-bold">
                <span className="text-ink/80">
                  {locale === "ar" ? "مدة الوثيقة" : "Policy Horizon"}
                </span>
                <span className="text-metlife-blue">
                  {years} {locale === "ar" ? "سنة" : "Years"}
                </span>
              </div>
              <input
                type="range"
                min={5}
                max={30}
                step={1}
                value={years}
                onChange={(e) => setYears(Number(e.target.value))}
                className="mt-3 h-2 w-full cursor-pointer accent-metlife-blue"
              />
            </div>

            {/* Age Slider */}
            <div>
              <div className="flex items-center justify-between text-sm font-bold">
                <span className="text-ink/80">
                  {locale === "ar" ? "العمر الحالي" : "Your Current Age"}
                </span>
                <span className="text-metlife-blue">
                  {age} {locale === "ar" ? "سنة" : "yrs"}
                </span>
              </div>
              <input
                type="range"
                min={21}
                max={58}
                step={1}
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
                className="mt-3 h-2 w-full cursor-pointer accent-metlife-blue"
              />
            </div>

            {/* Investment Strategy Selector */}
            <div>
              <p className="text-sm font-bold text-ink/80">
                {locale === "ar"
                  ? "استراتيجية صندوق الاستثمار (Indexa / IWB)"
                  : "Unit-Linked Strategy (Indexa / IWB)"}
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {FUND_STRATEGIES.map((s) => {
                  const active = s.id === strategyId;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setStrategyId(s.id)}
                      className={`rounded-xl border px-3 py-2 text-xs font-bold transition-all ${
                        active
                          ? "border-metlife-blue bg-metlife-blue text-white shadow-xs"
                          : "border-border bg-surface text-ink/75 hover:border-metlife-blue/40"
                      }`}
                    >
                      {s.name[locale]}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Live Results & SVG Chart Column */}
          <div className="flex min-w-0 flex-col justify-between rounded-3xl border border-border bg-white p-5 shadow-sm sm:p-8 lg:col-span-7">
            <div>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl bg-surface p-4">
                  <p className="text-xs font-semibold text-ink/60">
                    {locale === "ar" ? "القيمة التقديرية عند الاستحقاق" : "Projected Value"}
                  </p>
                  <m.p
                    key={projection.finalProjected}
                    initial={{ opacity: 0.6, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-1 font-[family-name:var(--font-display)] text-xl font-bold text-metlife-deep sm:text-2xl"
                  >
                    {formatMoney(projection.finalProjected)}
                  </m.p>
                </div>

                <div className="rounded-2xl bg-surface p-4">
                  <p className="text-xs font-semibold text-ink/60">
                    {locale === "ar" ? "العائد التراكمي التقديري" : "Estimated Growth"}
                  </p>
                  <p className="mt-1 flex items-center gap-1 font-[family-name:var(--font-display)] text-xl font-bold text-metlife-teal sm:text-2xl">
                    <TrendingUp className="h-4 w-4" />
                    {formatMoney(projection.estimatedGain)}
                  </p>
                </div>

                <div className="rounded-2xl border border-metlife-green/35 bg-metlife-green/10 p-4">
                  <p className="text-xs font-semibold text-ink/70">
                    {locale === "ar" ? "حماية الحياة التقديرية" : "Illustrative Life Cover"}
                  </p>
                  <p className="mt-1 flex items-center gap-1 font-[family-name:var(--font-display)] text-xl font-bold text-ink sm:text-2xl">
                    <ShieldCheck className="h-4 w-4 text-metlife-blue" />
                    {formatMoney(projection.lifeCover)}
                  </p>
                </div>
              </div>

              {/* Clean Responsive SVG Growth Chart */}
              <div className="mt-6 rounded-2xl border border-border/80 bg-surface/40 p-4">
                <svg
                  viewBox={`0 0 ${width} ${height}`}
                  className="h-52 w-full overflow-visible"
                  role="img"
                  aria-label="Projected growth chart"
                >
                  <defs>
                    <linearGradient id="sim-area" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#007abc" stopOpacity="0.28" />
                      <stop offset="100%" stopColor="#a4ce4e" stopOpacity="0.02" />
                    </linearGradient>
                  </defs>
                  {/* Baseline */}
                  <line
                    x1={padX}
                    y1={height - padY}
                    x2={width - padX}
                    y2={height - padY}
                    stroke="#d9e2ec"
                    strokeWidth="1.5"
                  />
                  {/* Projected Fill */}
                  <path d={areaPath} fill="url(#sim-area)" />
                  {/* Contributed Line (dashed) */}
                  <polyline
                    fill="none"
                    stroke="#94a3b8"
                    strokeWidth="2"
                    strokeDasharray="5 5"
                    points={contributedPoints}
                  />
                  {/* Projected Value Line */}
                  <polyline
                    fill="none"
                    stroke="#007abc"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={projectedPoints}
                  />
                </svg>

                <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-ink/60">
                  <div className="flex items-center gap-4">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-metlife-deep">
                      <span className="h-2.5 w-2.5 rounded-full bg-metlife-blue" />
                      {locale === "ar" ? "القيمة المتوقعة" : "Projected Value"}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-semibold text-ink/60">
                      <span className="h-0.5 w-4 border-t-2 border-dashed border-slate-400" />
                      {locale === "ar" ? "إجمالي الأقساط" : "Total Paid"}
                    </span>
                  </div>
                  <span>
                    {locale === "ar"
                      ? "*أرقام تقديرية إرشادية تخضع لشروط الوثيقة الرسمية."
                      : "*Illustrative projection subject to official policy terms."}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
              <p className="text-xs font-medium text-ink/65">
                {locale === "ar"
                  ? `الاستراتيجية المختارة: ${activeStrategy.name.ar}`
                  : `Selected Strategy: ${activeStrategy.name.en}`}
              </p>
              <Link
                href="/#lets-connect"
                className="inline-flex items-center justify-center rounded-xl bg-metlife-blue px-5 py-2.5 text-xs font-bold text-white shadow-sm transition-all hover:bg-metlife-deep"
              >
                {locale === "ar"
                  ? "احصل على عرض سعر رسمي لهذه الخطة"
                  : "Get Official Quote for This Plan"}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
