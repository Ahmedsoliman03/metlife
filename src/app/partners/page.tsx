"use client";

import React from "react";
import { Building2, Handshake, Landmark, UserCheck, Users } from "lucide-react";
import { useAppContext } from "@/components/Providers";
import { METLIFE_ASSETS } from "@/lib/assets";
import { ResilientImage } from "@/components/ResilientImage";
import { LetsConnectSection } from "@/components/LetsConnectSection";

const PARTNER_PILLARS = [
  {
    id: "banks",
    icon: Landmark,
    title: { en: "Bank Partnerships (Bancassurance)", ar: "شراكات التأمين البنكي" },
    desc: {
      en: "Integrated protection, savings, and credit-life programs distributed seamlessly through leading Egyptian banks.",
      ar: "برامج حماية وادخار وتأمين ائتماني متكاملة تُقدَّم بالتعاون مع كبرى البنوك العاملة في مصر.",
    },
  },
  {
    id: "agents",
    icon: UserCheck,
    title: { en: "Exclusive Personal Advisers (Agents)", ar: "وسطاء التأمين الحصريون" },
    desc: {
      en: "Rigorous training and digital advisory tools empowering licensed MetLife agents to guide Egyptian families.",
      ar: "تدريب متخصص وأدوات استشارية رقمية لتمكين مستشاري ميت لايف المعتمدين في كافة المحافظات.",
    },
  },
  {
    id: "brokers",
    icon: Users,
    title: { en: "Independent Brokers", ar: "وسطاء التأمين الحر" },
    desc: {
      en: "Dedicated underwriting, fast quoting, and corporate medical/life support for Egypt's brokerage partners.",
      ar: "دعم اكتتاب مخصص وتسعير سريع وخدمة عملاء متكاملة لشركائنا من وسطاء التأمين الحر.",
    },
  },
  {
    id: "employers",
    icon: Building2,
    title: { en: "Corporate Employers", ar: "أصحاب الأعمال والشركات" },
    desc: {
      en: "Co-designed employee benefits, pensions, and digital healthcare via OneShield for high-performing organizations.",
      ar: "تصميم مشترك لبرامج مزايا الموظفين والمعاشات التقاعدية والخدمات الصحية عبر تطبيق OneShield.",
    },
  },
];

export default function PartnersPage() {
  const { locale } = useAppContext();

  return (
    <>
      <section className="relative overflow-hidden bg-ink py-16 text-white sm:py-20">
        <div className="absolute inset-0 opacity-30">
          <ResilientImage
            src={METLIFE_ASSETS.hero.partners}
            alt="MetLife Egypt Partners"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-metlife-green/20 px-3 py-1 text-xs font-bold text-metlife-green">
            <Handshake className="h-4 w-4" />
            {locale === "ar" ? "الشراكات والمستشارون" : "PARTNERS & ADVISERS"}
          </span>
          <h1 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold sm:text-5xl">
            {locale === "ar"
              ? "العلاقات المبنية على الثقة تُمكِّن من تقديم خدمة استثنائية"
              : "Trusted Relationships Empower Excellent Service"}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/80">
            {locale === "ar"
              ? "نعمل جنباً إلى جنب مع البنوك والوسطاء وأصحاب الأعمال لتوسيع نطاق الأمان المالي في مصر."
              : "Partnering with banks, exclusive agents, independent brokers, and employers across Egypt."}
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:px-8">
          {PARTNER_PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                id={item.id}
                className="rounded-3xl border border-border bg-white p-7 shadow-xs transition-all hover:border-metlife-blue/50 hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-metlife-blue/10 text-metlife-blue">
                  <Icon className="h-6 w-6" />
                </div>
                <h2 className="mt-4 text-xl font-bold text-ink">
                  {item.title[locale]}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">
                  {item.desc[locale]}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <LetsConnectSection />
    </>
  );
}
