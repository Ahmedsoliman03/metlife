"use client";

import React from "react";
import Link from "next/link";
import { m } from "framer-motion";
import { ArrowUpRight, HeartHandshake, Smartphone, Sparkles } from "lucide-react";
import { useAppContext } from "@/components/Providers";
import { METLIFE_ASSETS } from "@/lib/assets";
import { ResilientImage } from "@/components/ResilientImage";

export function DigitalEcosystem() {
  const { locale } = useAppContext();

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Individual Policy Management (myMetLife / MetLife MyLife) */}
          <m.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="relative min-w-0 overflow-hidden rounded-3xl border border-border bg-white shadow-sm lg:col-span-7"
          >
            <div className="metlife-gradient-bar h-1.5 w-full" />
            <div className="grid grid-cols-1 items-center sm:grid-cols-12">
              <div className="min-w-0 p-6 sm:col-span-7 sm:p-8">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-metlife-blue/10 px-3 py-1 text-[11px] font-bold text-metlife-deep">
                  <Smartphone className="h-3.5 w-3.5" />
                  {locale === "ar" ? "لعملاء الأفراد" : "INDIVIDUAL POLICY PORTAL"}
                </span>
                <h3 className="mt-4 font-[family-name:var(--font-display)] text-2xl font-bold text-ink">
                  {locale === "ar"
                    ? "إدارة الوثائق لعملاء الأفراد — myMetLife"
                    : "Individual Policy Management — myMetLife"}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/70">
                  {locale === "ar"
                    ? "وثيقة تأمينك ببساطة: وصول آمن إلى كل معلوماتك الأساسية، سداد الأقساط، ومتابعة طلبات الخدمة من تطبيق MetLife MyLife أو بوابة myMetLife."
                    : "Your Policy, Simplified — seamless policy management, faster service requests, and secure 24/7 access via MetLife MyLife app or the myMetLife portal."}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={METLIFE_ASSETS.portalLoginUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-metlife-blue px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-metlife-deep"
                  >
                    <span>{locale === "ar" ? "دخول myMetLife" : "Open myMetLife"}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <Link
                    href="/help?tab=payments"
                    className="inline-flex items-center rounded-xl border border-border bg-surface px-4 py-2.5 text-xs font-bold text-ink hover:border-metlife-blue"
                  >
                    {locale === "ar" ? "طرق الدفع" : "Payment Options"}
                  </Link>
                </div>
              </div>
              <div className="h-56 sm:col-span-5 sm:h-full">
                <ResilientImage
                  src={METLIFE_ASSETS.apps.myMetLife}
                  alt="myMetLife Individual Policy Management"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </m.div>

          {/* MetLife OneShield App (Corporate Employee Benefits) */}
          <m.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.08 }}
            className="metlife-dark-gradient flex min-w-0 flex-col justify-between overflow-hidden rounded-3xl p-6 text-white shadow-sm sm:p-8 lg:col-span-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold text-metlife-green">
                  <Sparkles className="h-3.5 w-3.5" />
                  {locale === "ar" ? "تأمين الشركات الطبي" : "EMPLOYEE BENEFITS APP"}
                </span>
                <h3 className="mt-4 font-[family-name:var(--font-display)] text-2xl font-bold">
                  MetLife OneShield
                </h3>
              </div>
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-white/20 bg-white/10 p-1">
                <ResilientImage
                  src={METLIFE_ASSETS.apps.oneShield}
                  alt="MetLife OneShield App"
                  className="h-full w-full rounded-xl object-cover"
                />
              </div>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-white/80">
              {locale === "ar"
                ? "تطبيق MetLife OneShield لعملاء الوثائق الجماعية بيوصّلك لخدماتك الصحية، الشبكة الطبية، والموافقات بسهولة من موبايلك في أي وقت."
                : "Lets Employee Benefits members easily manage healthcare services, digital medical cards, and claims anytime, anywhere right from their phone."}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={METLIFE_ASSETS.apps.oneShieldIos}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-ink transition-transform hover:-translate-y-0.5"
              >
                <span>{locale === "ar" ? "تحميل للآيفون iOS" : "Download for iOS"}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={METLIFE_ASSETS.apps.oneShieldAndroid}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-bold text-white transition-transform hover:-translate-y-0.5"
              >
                <span>{locale === "ar" ? "تحميل للأندرويد Android" : "Download for Android"}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </m.div>
        </div>

        {/* Wellness & Stories Callout Strip */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <Link
            href="/businesses#wellness"
            className="group relative overflow-hidden rounded-2xl border border-metlife-green/60 bg-white p-6 transition-all hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-extrabold tracking-wider text-metlife-teal uppercase">
                  {locale === "ar" ? "الصحة وجودة الحياة" : "WELLNESS & PREVENTION"}
                </span>
                <h4 className="mt-1.5 text-lg font-bold text-ink group-hover:text-metlife-blue">
                  {locale === "ar"
                    ? "اكتشف مبادرات العافية لحياة أكثر صحة"
                    : "Wellness — Learn more about having a healthier lifestyle"}
                </h4>
              </div>
              <HeartHandshake className="h-8 w-8 shrink-0 text-metlife-green" />
            </div>
          </Link>

          <Link
            href="/who-we-are#stories"
            className="group relative overflow-hidden rounded-2xl border border-border bg-surface p-6 transition-all hover:-translate-y-0.5 hover:border-metlife-blue hover:bg-white hover:shadow-md"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-extrabold tracking-wider text-metlife-blue uppercase">
                  {locale === "ar" ? "قصص عملاء ميت لايف" : "STORIES LIKE YOURS"}
                </span>
                <h4 className="mt-1.5 text-lg font-bold text-ink group-hover:text-metlife-blue">
                  {locale === "ar"
                    ? "أكثر من 270,000 عميل يثقون في ميت لايف مصر منذ 1997"
                    : "Over 270,000 customers protected across 11 Egyptian branches"}
                </h4>
              </div>
              <ArrowUpRight className="h-6 w-6 shrink-0 text-metlife-blue" />
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
