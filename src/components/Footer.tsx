"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, Globe2, PhoneCall } from "lucide-react";
import { useAppContext } from "@/components/Providers";
import { tLocale } from "@/data/dictionary";
import { METLIFE_ASSETS } from "@/lib/assets";

const GLOBAL_REGIONS = [
  {
    region: { en: "Middle East & Africa", ar: "الشرق الأوسط وأفريقيا" },
    countries: [
      { name: "Egypt (metlife.eg)", url: "https://www.metlife.eg/" },
      { name: "UAE / Gulf", url: "https://www.metlife-gulf.com/" },
      { name: "Jordan", url: "https://www.metlife.jo/" },
      { name: "Lebanon", url: "https://www.metlife.com.lb/" },
    ],
  },
  {
    region: { en: "Americas", ar: "الأمريكتين" },
    countries: [
      { name: "United States", url: "https://www.metlife.com/" },
      { name: "Mexico", url: "https://www.metlife.com.mx/" },
      { name: "Chile", url: "https://www.metlife.cl/" },
      { name: "Brazil", url: "https://www.metlife.com.br/" },
    ],
  },
  {
    region: { en: "Europe & Asia", ar: "أوروبا وآسيا" },
    countries: [
      { name: "United Kingdom", url: "https://www.metlife.co.uk/" },
      { name: "Turkey", url: "https://www.metlife.com.tr/" },
      { name: "Japan", url: "https://www.metlife.co.jp/" },
      { name: "South Korea", url: "https://www.metlife.co.kr/" },
    ],
  },
];

export function Footer() {
  const { locale } = useAppContext();
  const t = tLocale(locale);
  const [countryOpen, setCountryOpen] = useState(false);

  return (
    <footer className="border-t border-border bg-surface text-ink">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Top Logo & Hotlines */}
        <div className="flex flex-col justify-between gap-6 border-b border-border pb-10 sm:flex-row sm:items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={METLIFE_ASSETS.logoLocal}
            alt={t.brandName}
            className="h-9 w-auto self-start"
          />
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="tel:19798"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-white px-4 py-2 text-xs font-bold text-ink shadow-2xs transition-colors hover:border-metlife-blue"
            >
              <PhoneCall className="h-4 w-4 text-metlife-blue" />
              <span>{t.hotlineIndividuals}</span>
            </a>
            <a
              href="tel:19097"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-white px-4 py-2 text-xs font-bold text-ink shadow-2xs transition-colors hover:border-metlife-teal"
            >
              <PhoneCall className="h-4 w-4 text-metlife-teal" />
              <span>{t.hotlineCorporate}</span>
            </a>
          </div>
        </div>

        {/* 4-Column Link Grid */}
        <div className="grid grid-cols-2 gap-8 py-10 md:grid-cols-4">
          <div>
            <h4 className="text-xs font-extrabold tracking-wider text-metlife-deep uppercase">
              {locale === "ar" ? "تأمينات للأفراد" : "Individuals"}
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-ink/75">
              <li>
                <Link href="/individuals?category=life" className="hover:text-metlife-blue">
                  {locale === "ar" ? "التأمين على الحياة" : "Life Insurance"}
                </Link>
              </li>
              <li>
                <Link href="/individuals?category=savings" className="hover:text-metlife-blue">
                  {locale === "ar" ? "الادخار والاستثمار" : "Savings & Investments"}
                </Link>
              </li>
              <li>
                <Link href="/individuals?category=accident-health" className="hover:text-metlife-blue">
                  {locale === "ar"
                    ? "الحوادث الشخصية والرعاية الصحية"
                    : "Accident & Health Insurance"}
                </Link>
              </li>
              <li>
                <Link href="/#fund-performance" className="hover:text-metlife-blue">
                  {locale === "ar" ? "أداء الصناديق" : "Unit-Linked Funds"}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-extrabold tracking-wider text-metlife-deep uppercase">
              {locale === "ar" ? "برامج للشركات" : "Businesses"}
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-ink/75">
              <li>
                <Link href="/businesses#tailor-made" className="hover:text-metlife-blue">
                  {locale === "ar" ? "مزايا الموظفين" : "Employee Benefits"}
                </Link>
              </li>
              <li>
                <Link href="/businesses#pension" className="hover:text-metlife-blue">
                  {locale === "ar" ? "برنامج المعاش التقاعدي" : "Pension Plans"}
                </Link>
              </li>
              <li>
                <Link href="/businesses#credit-life" className="hover:text-metlife-blue">
                  {locale === "ar" ? "التأمين الائتماني الجماعي" : "Group Credit Life"}
                </Link>
              </li>
              <li>
                <Link href="/businesses#oneshield" className="hover:text-metlife-blue">
                  {locale === "ar" ? "تطبيق OneShield" : "MetLife OneShield App"}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-extrabold tracking-wider text-metlife-deep uppercase">
              {locale === "ar" ? "الشركاء" : "Partners"}
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-ink/75">
              <li>
                <Link href="/partners#banks" className="hover:text-metlife-blue">
                  {locale === "ar" ? "شراكات التأمين البنكي" : "Bank Partnerships"}
                </Link>
              </li>
              <li>
                <Link href="/partners#agents" className="hover:text-metlife-blue">
                  {locale === "ar" ? "وسطاء تأمين حصري" : "Agents"}
                </Link>
              </li>
              <li>
                <Link href="/partners#brokers" className="hover:text-metlife-blue">
                  {locale === "ar" ? "وسطاء تأمين حر" : "Brokers"}
                </Link>
              </li>
              <li>
                <Link href="/partners#employers" className="hover:text-metlife-blue">
                  {locale === "ar" ? "أصحاب الأعمال" : "Employers"}
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-2 border-t border-border pt-6 md:col-span-1 md:border-t-0 md:border-s md:ps-6 md:pt-0">
            <h4 className="text-xs font-extrabold tracking-wider text-metlife-deep uppercase">
              {locale === "ar" ? "خدمات سريعة" : "Quick Services"}
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs font-bold tracking-wide text-ink/80 uppercase">
              <li>
                <Link href="/help?tab=claims" className="hover:text-metlife-blue">
                  {locale === "ar" ? "تقديم مطالبة" : "MAKE A CLAIM"}
                </Link>
              </li>
              <li>
                <Link href="/help?tab=providers" className="hover:text-metlife-blue">
                  {locale === "ar" ? "الشبكة الطبية" : "MEDICAL PROVIDERS"}
                </Link>
              </li>
              <li>
                <Link href="/who-we-are" className="hover:text-metlife-blue">
                  {locale === "ar" ? "من نحن والفروع" : "ABOUT US & OFFICES"}
                </Link>
              </li>
              <li>
                <a
                  href={METLIFE_ASSETS.portalLoginUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-metlife-blue"
                >
                  MY METLIFE
                </a>
              </li>
              <li>
                <Link href="/help?tab=faqs" className="hover:text-metlife-blue">
                  {locale === "ar" ? "الأسئلة الشائعة" : "FAQS"}
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Lower White Legal & Country Band */}
      <div className="border-t border-border bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            {/* Social Links */}
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold text-ink/70">
              <a
                href={METLIFE_ASSETS.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-border px-3 py-1.5 transition-colors hover:border-metlife-blue hover:text-metlife-blue"
              >
                Facebook
              </a>
              <a
                href={METLIFE_ASSETS.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-border px-3 py-1.5 transition-colors hover:border-metlife-blue hover:text-metlife-blue"
              >
                Instagram
              </a>
              <a
                href={METLIFE_ASSETS.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-border px-3 py-1.5 transition-colors hover:border-metlife-blue hover:text-metlife-blue"
              >
                LinkedIn
              </a>
              <a
                href={METLIFE_ASSETS.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-border px-3 py-1.5 transition-colors hover:border-metlife-blue hover:text-metlife-blue"
              >
                YouTube
              </a>
            </div>

            {/* Country Selector */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setCountryOpen((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2 text-xs font-bold text-ink transition-colors hover:border-metlife-blue"
              >
                <Globe2 className="h-4 w-4 text-metlife-blue" />
                <span>{locale === "ar" ? "مصر (Egypt)" : "Egypt"}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${
                    countryOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {countryOpen && (
                <div className="absolute start-0 bottom-12 z-30 w-[min(20rem,calc(100vw-2rem))] rounded-2xl border border-border bg-white p-4 shadow-2xl sm:start-auto sm:end-0">
                  <div className="grid grid-cols-1 gap-3">
                    {GLOBAL_REGIONS.map((grp) => (
                      <div key={grp.region.en}>
                        <p className="text-[11px] font-extrabold text-metlife-deep uppercase">
                          {grp.region[locale]}
                        </p>
                        <div className="mt-1 flex flex-wrap gap-1.5">
                          {grp.countries.map((c) => (
                            <a
                              key={c.name}
                              href={c.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="rounded-md bg-surface px-2 py-1 text-xs text-ink/80 hover:bg-metlife-blue/10 hover:text-metlife-blue"
                            >
                              {c.name}
                            </a>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-4 text-xs font-semibold text-ink/60">
            {t.footer.legalLinks.map((lnk) =>
              lnk.href === "PDF_ARTICLES" ? (
                <a
                  key={lnk.label}
                  href={METLIFE_ASSETS.pdfs.articlesAmendments}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-metlife-blue"
                >
                  {lnk.label}
                </a>
              ) : (
                <Link key={lnk.label} href={lnk.href} className="hover:text-metlife-blue">
                  {lnk.label}
                </Link>
              )
            )}
          </div>

          <p className="mt-4 text-xs leading-relaxed text-ink/60">
            {t.footer.regulatory}
          </p>
          <p className="mt-2 text-xs font-semibold text-ink/75">{t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
