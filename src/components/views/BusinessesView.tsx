"use client";

import React from "react";
import { ArrowUpRight, Briefcase, Building2, Landmark, ShieldCheck } from "lucide-react";
import { useAppContext } from "@/components/Providers";
import { INSURANCE_PLANS } from "@/data/catalog";
import { METLIFE_ASSETS } from "@/lib/assets";
import { ResilientImage } from "@/components/ResilientImage";
import { LetsConnectSection } from "@/components/LetsConnectSection";

export default function BusinessesPage() {
  const { locale, setSelectedPlan } = useAppContext();
  const businessPlans = INSURANCE_PLANS.filter((p) => p.audience === "businesses");

  return (
    <>
      <section className="relative overflow-hidden bg-ink py-16 text-white sm:py-20">
        <div className="absolute inset-0 opacity-30">
          <ResilientImage
            src={METLIFE_ASSETS.hero.businesses}
            alt="MetLife Egypt Businesses"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-metlife-green/20 px-3 py-1 text-xs font-bold text-metlife-green">
            <Briefcase className="h-4 w-4" />
            {locale === "ar" ? "حلول الشركات" : "CORPORATE & SME SOLUTIONS"}
          </span>
          <h1 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold sm:text-5xl">
            {locale === "ar"
              ? "حلول مصممة خصيصًا لأهم أصول شركتك... موظفيك"
              : "Customized Solutions for the People Behind Your Business"}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/80">
            {locale === "ar"
              ? "من الشركات الصغيرة والمتوسطة إلى الشركات متعددة الجنسيات — مزايا الموظفين الطبية، المعاش التقاعدي، وتأمين الحياة الائتماني."
              : "Employee medical, group life, personal accident, defined-contribution pensions, and group credit life protection across Egypt."}
          </p>
        </div>
      </section>

      {/* Core Corporate Solutions */}
      <section className="py-14">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {businessPlans.map((plan) => (
              <div
                key={plan.id}
                id={plan.slug}
                className="flex flex-col justify-between rounded-3xl border border-border bg-white p-6 shadow-xs"
              >
                <div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-metlife-blue/10 px-3 py-1 text-[11px] font-bold text-metlife-deep">
                    <Building2 className="h-3.5 w-3.5" />
                    {plan.currency.join(" / ")}
                  </span>
                  <h2 className="mt-4 text-xl font-bold text-ink">
                    {plan.title[locale]}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-metlife-blue">
                    {plan.subtitle[locale]}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-ink/70">
                    {plan.description[locale]}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedPlan(plan)}
                  className="mt-6 w-full rounded-xl bg-metlife-blue py-2.5 text-xs font-bold text-white hover:bg-metlife-deep"
                >
                  {locale === "ar" ? "استعراض تفاصيل البرنامج" : "Explore Solution"}
                </button>
              </div>
            ))}
          </div>

          {/* Employee Benefits Sub-Lines + Group Credit Life */}
          <div id="tailor-made" className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-border bg-surface p-7">
              <ShieldCheck className="h-7 w-7 text-metlife-blue" />
              <h3 className="mt-3 text-xl font-bold text-ink">
                {locale === "ar" ? "باقات مزايا الموظفين" : "Employee Benefits Suite"}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ink/80">
                <li id="sme">• {locale === "ar" ? "برامج مصمّمة حسب احتياجاتك (Tailor-Made)" : "Tailor-Made Enterprise Solutions"}</li>
                <li>• {locale === "ar" ? "باقات جاهزة للشركات الصغيرة والمتوسطة (SMEs)" : "SME Pre-Packaged Solutions"}</li>
                <li id="gpa">• {locale === "ar" ? "برامج التأمين الجماعي ضد الحوادث الشخصية" : "Group Personal Accident Plans"}</li>
                <li id="pension">• {locale === "ar" ? "برنامج المعاش التقاعدي الجماعي (Defined Contribution)" : "Pension Defined Contribution Plan"}</li>
              </ul>
            </div>

            <div id="credit-life" className="rounded-3xl border border-border bg-surface p-7">
              <Landmark className="h-7 w-7 text-metlife-teal" />
              <h3 className="mt-3 text-xl font-bold text-ink">
                {locale === "ar" ? "تأمين الحياة الائتماني الجماعي" : "Group Credit Life Insurance"}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ink/80">
                <li>• {locale === "ar" ? "تأمين القروض الاستهلاكية (Consumer Loan Insurance)" : "Consumer Loan Insurance"}</li>
                <li>• {locale === "ar" ? "تأمين بطاقات الائتمان (Credit Card Insurance)" : "Credit Card Insurance"}</li>
                <li>• {locale === "ar" ? "تأمين التمويل العقاري (Mortgage Loan Insurance)" : "Mortgage Loan Insurance"}</li>
              </ul>
            </div>
          </div>

          {/* OneShield + Wellness Banner */}
          <div
            id="oneshield"
            className="metlife-dark-gradient grid grid-cols-1 items-center gap-8 rounded-3xl p-6 text-white sm:p-8 lg:grid-cols-12"
          >
            <div className="min-w-0 lg:col-span-8">
              <span className="text-xs font-bold tracking-wider text-metlife-green uppercase">
                METLIFE ONESHIELD & WELLNESS
              </span>
              <h3 id="wellness" className="mt-2 text-2xl font-bold sm:text-3xl">
                {locale === "ar"
                  ? "تطبيق MetLife OneShield وبرامج العافية للشركات"
                  : "Empower Your Workforce with MetLife OneShield & Wellness"}
              </h3>
              <p className="mt-3 text-sm text-white/80">
                {locale === "ar"
                  ? "وصول فوري للشبكة الطبية، الموافقات، والبطاقة الطبية الرقمية على iOS و Android."
                  : "Instant access to 3,227+ medical providers, digital cards, and prior medical approvals on iOS & Android."}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={METLIFE_ASSETS.apps.oneShieldIos}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-ink"
                >
                  iOS App <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={METLIFE_ASSETS.apps.oneShieldAndroid}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-bold text-white"
                >
                  Android App <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
            <div className="flex justify-center lg:col-span-4">
              <ResilientImage
                src={METLIFE_ASSETS.apps.oneShield}
                alt="MetLife OneShield"
                className="h-44 w-44 rounded-3xl border border-white/20 object-cover shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      <LetsConnectSection />
    </>
  );
}
