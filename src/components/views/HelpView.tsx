"use client";

import React, { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ChevronDown, HelpCircle, LifeBuoy } from "lucide-react";
import { useAppContext } from "@/components/Providers";
import { FAQS_LIST } from "@/data/catalog";
import { SelfServiceHub, type SelfServiceTab } from "@/components/SelfServiceHub";
import { LetsConnectSection } from "@/components/LetsConnectSection";

const VALID_TABS: SelfServiceTab[] = [
  "providers",
  "claims",
  "approval",
  "payments",
  "forms",
];

function HelpContent() {
  const { locale } = useAppContext();
  const searchParams = useSearchParams();
  const rawTab = searchParams.get("tab") as SelfServiceTab | null;
  const initialTab: SelfServiceTab =
    rawTab && VALID_TABS.includes(rawTab) ? rawTab : "providers";

  const [faqCat, setFaqCat] = useState<string>("all");
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS_LIST[0].id);

  const visibleFaqs =
    faqCat === "all"
      ? FAQS_LIST
      : FAQS_LIST.filter((f) => f.category === faqCat);

  return (
    <>
      <section className="metlife-dark-gradient py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-metlife-green">
            <LifeBuoy className="h-4 w-4" />
            {locale === "ar" ? "كيف يمكننا مساعدتك" : "HOW WE CAN HELP YOU"}
          </span>
          <h1 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold sm:text-5xl">
            {locale === "ar"
              ? "بوابة الخدمة الذاتية والدعم الفوري"
              : "Self-Service, Claims & Medical Network"}
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-white/80 sm:text-base">
            {locale === "ar"
              ? "الشبكة الطبية المعتمدة، متابعة المطالبات، الموافقات المسبقة، طرق الدفع، مكتبة النماذج، والأسئلة الشائعة."
              : "Everything you need in one place: medical providers, claims tracker, prior medical approvals, payment methods, 33 PDF forms, and FAQs."}
          </p>
        </div>
      </section>

      <SelfServiceHub key={initialTab} initialTab={initialTab} />

      {/* FAQs Accordion Section */}
      <section id="faqs" className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-extrabold tracking-widest text-metlife-blue uppercase">
            <HelpCircle className="h-4 w-4" />
            <span>{locale === "ar" ? "الأسئلة الشائعة" : "FREQUENTLY ASKED QUESTIONS"}</span>
          </div>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold text-ink">
            {locale === "ar" ? "إجابات سريعة على استفساراتك" : "What’s on Your Mind?"}
          </h2>

          <div className="mt-6 flex flex-wrap gap-2">
            {[
              { id: "all", en: "All Topics", ar: "كل الأسئلة" },
              { id: "about", en: "About MetLife", ar: "عن ميت لايف" },
              { id: "life", en: "Life Insurance", ar: "تأمين الحياة" },
              { id: "health", en: "Accident & Health", ar: "الحوادث والصحة" },
              { id: "employer", en: "Through Employer", ar: "تأمين الشركات" },
            ].map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setFaqCat(c.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold ${
                  faqCat === c.id
                    ? "bg-metlife-blue text-white"
                    : "bg-surface text-ink/75 hover:bg-surface-alt"
                }`}
              >
                {locale === "ar" ? c.ar : c.en}
              </button>
            ))}
          </div>

          <div className="mt-6 space-y-3">
            {visibleFaqs.map((item) => {
              const open = openFaqId === item.id;
              return (
                <div
                  key={item.id}
                  className="overflow-hidden rounded-2xl border border-border bg-white"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(open ? null : item.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-start text-sm font-bold text-ink hover:bg-surface/50"
                  >
                    <span>{item.question[locale]}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-metlife-blue transition-transform ${
                        open ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {open && (
                    <div className="border-t border-border/60 bg-surface/40 px-5 py-4 text-sm leading-relaxed text-ink/75">
                      {item.answer[locale]}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <LetsConnectSection />
    </>
  );
}

export default function HelpPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-sm">Loading...</div>}>
      <HelpContent />
    </Suspense>
  );
}
