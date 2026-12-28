"use client";

import React, { useState } from "react";
import { Building, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { useAppContext } from "@/components/Providers";
import { EGYPT_BRANCHES } from "@/data/catalog";
import { METLIFE_ASSETS } from "@/lib/assets";
import { ResilientImage } from "@/components/ResilientImage";
import { LetsConnectSection } from "@/components/LetsConnectSection";

export default function WhoWeArePage() {
  const { locale } = useAppContext();
  const [region, setRegion] = useState<string>("all");

  const branches =
    region === "all"
      ? EGYPT_BRANCHES
      : EGYPT_BRANCHES.filter((b) => b.region === region);

  return (
    <>
      {/* Hero / About */}
      <section id="about" className="metlife-dark-gradient py-16 text-white sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-metlife-green">
              <ShieldCheck className="h-4 w-4" />
              {locale === "ar" ? "من نحن · منذ 1997 في مصر" : "WHO WE ARE · IN EGYPT SINCE 1997"}
            </span>
            <h1 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold sm:text-5xl">
              {locale === "ar"
                ? "أكثر من 150 عاماً عالمياً و270 ألف عميل في مصر"
                : "150+ Years Globally. Protecting 270,000+ Customers in Egypt."}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/80">
              {locale === "ar"
                ? "تأسست متلايف لتأمينات الحياة في مصر عام 1997 كأول شركة عالمية تحصل على ترخيص تأمين حياة من الهيئة العامة للرقابة المالية (ترخيص رقم 10)، وتقدم حلول الحماية والادخار والتأمين الطبي عبر 11 فرعاً."
                : "Established in Egypt in 1997 as the first multinational life insurer licensed by the Financial Regulatory Authority (License No. 10), MetLife Egypt serves individuals, families, and enterprises across 11 branches nationwide."}
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-white/20 shadow-2xl">
              <ResilientImage
                src={METLIFE_ASSETS.cards.globalExperience}
                alt="MetLife Global Experience"
                className="h-64 w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Branches & Customer Support */}
      <section id="offices" className="bg-surface py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="metlife-gradient-bar h-1 w-16 rounded-full" />
              <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold text-ink">
                {locale === "ar"
                  ? "اعثر على فروعنا في مصر (11 فرعاً)"
                  : "Find Our Offices Across Egypt (11 Branches)"}
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { id: "all", en: "All (11)", ar: "الكل (11)" },
                { id: "cairo", en: "Greater Cairo", ar: "القاهرة الكبرى" },
                { id: "alexandria", en: "Alexandria", ar: "الإسكندرية" },
                { id: "delta", en: "Delta", ar: "الدلتا" },
                { id: "upper-egypt", en: "Upper Egypt", ar: "الصعيد" },
              ].map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setRegion(r.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold ${
                    region === r.id
                      ? "bg-metlife-blue text-white"
                      : "border border-border bg-white text-ink/75"
                  }`}
                >
                  {locale === "ar" ? r.ar : r.en}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {branches.map((b) => (
              <div
                key={b.id}
                className="flex flex-col justify-between rounded-2xl border border-border bg-white p-5 shadow-2xs"
              >
                <div>
                  <div className="flex items-center gap-2 text-metlife-blue">
                    <Building className="h-4 w-4" />
                    <h3 className="text-base font-bold text-ink">{b.name[locale]}</h3>
                  </div>
                  <p className="mt-2.5 flex items-start gap-2 text-xs leading-relaxed text-ink/70">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-metlife-teal" />
                    <span>{b.address[locale]}</span>
                  </p>
                  {b.hours && (
                    <p className="mt-1.5 text-[11px] font-semibold text-ink/55">
                      {b.hours[locale]}
                    </p>
                  )}
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-border/60 pt-3 text-xs font-bold text-metlife-deep">
                  <a
                    href={`tel:${b.phone.replace(/[^+\d]/g, "")}`}
                    className="inline-flex items-center gap-1.5 hover:text-metlife-blue"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span dir="ltr">{b.phone}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Dedicated Support Channels & Quick Anchors */}
          <div id="leadership" className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="min-w-0 rounded-2xl border border-border bg-white p-6">
              <p className="text-xs font-extrabold text-metlife-blue uppercase">
                {locale === "ar" ? "دعم العملاء الأفراد" : "Individual Customer Support"}
              </p>
              <p className="mt-2 text-2xl font-bold text-ink">19798</p>
              <p className="mt-1 text-xs text-ink/65">
                {locale === "ar" ? "الأحد–الخميس · 8:30 ص – 4:30 م" : "Sun–Thu · 08:30 AM – 04:30 PM"}
              </p>
              <p className="mt-3 flex items-center gap-1.5 text-xs font-semibold break-all text-metlife-deep">
                <Mail className="h-3.5 w-3.5 shrink-0" /> ClientSupport-Egypt@metlife.com
              </p>
            </div>

            <div className="min-w-0 rounded-2xl border border-border bg-white p-6">
              <p className="text-xs font-extrabold text-metlife-teal uppercase">
                {locale === "ar" ? "التأمين الطبي للشركات 24/7" : "Corporate Medical 24/7"}
              </p>
              <p className="mt-2 text-2xl font-bold text-ink">19097</p>
              <p className="mt-1 text-xs text-ink/65">
                {locale === "ar" ? "متاح طوال اليوم 24/7" : "Available 24 hours / 7 days"}
              </p>
              <p className="mt-3 flex items-center gap-1.5 text-xs font-semibold break-all text-metlife-deep">
                <Mail className="h-3.5 w-3.5 shrink-0" /> EgyptCustomerServices@metlife.com
              </p>
            </div>

            <div className="min-w-0 rounded-2xl border border-border bg-white p-6">
              <p className="text-xs font-extrabold text-metlife-deep uppercase">
                {locale === "ar" ? "الموافقات الطبية المسبقة" : "Medical Prior Approval"}
              </p>
              <p className="mt-2 text-base font-bold break-all text-ink">
                Approval.Requests@metlife.com
              </p>
              <p className="mt-1 text-xs text-ink/65">
                {locale === "ar" ? "فاكس: 0225170608 - 0227545228" : "Fax: 0225170608 - 0227545228"}
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div id="stories" className="min-w-0 rounded-2xl border border-border bg-white p-6">
              <span className="text-xs font-extrabold tracking-wider text-metlife-blue uppercase">
                {locale === "ar" ? "قصص تشبه قصتك" : "STORIES LIKE YOURS"}
              </span>
              <h3 className="mt-2 text-lg font-bold text-ink">
                {locale === "ar"
                  ? "أكثر من 270,000 عميل يثقون في ميت لايف مصر"
                  : "Over 270,000 Customers Protected Since 1997"}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-ink/70">
                {locale === "ar"
                  ? "من تأمين تعليم الأبناء إلى خطط التقاعد والمزايا الطبية للشركات، نرافق عملاءنا في كل خطوة."
                  : "From children's education milestones to corporate medical security, we stand behind families and teams across Egypt."}
              </p>
            </div>

            <div id="careers" className="min-w-0 rounded-2xl border border-border bg-white p-6">
              <span className="text-xs font-extrabold tracking-wider text-metlife-teal uppercase">
                {locale === "ar" ? "الوظائف في ميت لايف" : "CAREERS AT METLIFE EGYPT"}
              </span>
              <h3 className="mt-2 text-lg font-bold text-ink">
                {locale === "ar"
                  ? "انضم إلى فريق الخبراء والمستشارين"
                  : "Build Your Career With a 150-Year Global Leader"}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-ink/70">
                {locale === "ar"
                  ? "ابحث عن الفرص المتاحة في المبيعات الاستشارية، الاكتتاب، العمليات، والتحول الرقمي عبر فروعنا الـ 11."
                  : "Explore opportunities across financial advisory, underwriting, operations, and digital transformation across our 11 branches."}
              </p>
            </div>
          </div>
        </div>
      </section>

      <LetsConnectSection />
    </>
  );
}
