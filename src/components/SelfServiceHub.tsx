"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import {
  CheckCircle2,
  ClipboardCheck,
  Clock,
  CreditCard,
  FileDown,
  FileText,
  Hospital,
  Loader2,
  MapPin,
  Phone,
  Search,
  ShieldAlert,
  Stethoscope,
} from "lucide-react";
import { useAppContext } from "@/components/Providers";
import {
  EGYPT_GOVERNORATES,
  INSURANCE_FORMS,
  MEDICAL_CATEGORIES,
  PAYMENT_CHANNELS,
  VERIFIED_MEDICAL_PROVIDERS,
} from "@/data/catalog";
import { METLIFE_ASSETS } from "@/lib/assets";
import { fetchMedicalProviders } from "@/lib/metlife-api";
import type { MedicalProvider } from "@/types/metlife";
import { CustomSelect } from "@/components/CustomSelect";

export type SelfServiceTab =
  | "providers"
  | "claims"
  | "approval"
  | "payments"
  | "forms";

const SAMPLE_CLAIMS: Record<
  string,
  {
    step: number;
    type: { en: string; ar: string };
    updated: { en: string; ar: string };
    note: { en: string; ar: string };
  }
> = {
  "CLM-88421": {
    step: 3,
    type: { en: "Medical Cash Claim — Outpatient", ar: "مطالبة طبية نقدية — عيادات خارجية" },
    updated: { en: "Updated 2 hours ago", ar: "تم التحديث منذ ساعتين" },
    note: {
      en: "Medical officer verified prescription & stamped pharmacy invoice.",
      ar: "راجع الفريق الطبي الروشتة وفاتورة الصيدلية المختومة بنجاح.",
    },
  },
  "CLM-50912": {
    step: 4,
    type: { en: "In-Patient Hospitalization Claim", ar: "مطالبة إقامة بالمستشفى" },
    updated: { en: "Settled & Dispatched", ar: "تمت التسوية والصرف" },
    note: {
      en: "Payout approved. Transfer initiated to registered bank account.",
      ar: "تمت الموافقة على الصرف وجاري التحويل للحساب البنكي المسجل.",
    },
  },
  "CLM-31204": {
    step: 2,
    type: { en: "Dental & Optical Claim", ar: "مطالبة أسنان وبصريات" },
    updated: { en: "Document Verification", ar: "مراجعة المستندات" },
    note: {
      en: "Original stamped invoice under verification by Claims Desk.",
      ar: "جاري مراجعة أصل الفاتورة المختومة من قسم المطالبات.",
    },
  },
};

export function SelfServiceHub({
  initialTab = "providers",
}: {
  initialTab?: SelfServiceTab;
}) {
  const { locale } = useAppContext();
  const [tab, setTab] = useState<SelfServiceTab>(initialTab);

  // Medical Provider Finder State
  const [category, setCategory] = useState<string>("عيادات متلايف");
  const [governorate, setGovernorate] = useState<string>("");
  const [providerQuery, setProviderQuery] = useState<string>("");
  const [providers, setProviders] = useState<MedicalProvider[]>(() =>
    VERIFIED_MEDICAL_PROVIDERS.filter((p) => p.category === "عيادات متلايف")
  );
  const [providerSource, setProviderSource] = useState<"live" | "cached">("cached");
  const [loadingProviders, setLoadingProviders] = useState<boolean>(false);

  // Claims Tracker State
  const [claimIdInput, setClaimIdInput] = useState("CLM-88421");
  const [claimsGuideTab, setClaimsGuideTab] = useState<"medical" | "life">("medical");

  // Forms Search State
  const [formGroup, setFormGroup] = useState<"all" | "pos" | "claims">("all");
  const [formQuery, setFormQuery] = useState("");

  useEffect(() => {
    if (tab !== "providers") return;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setLoadingProviders(true);
      try {
        const res = await fetchMedicalProviders(
          { category, governorate, q: providerQuery },
          controller.signal
        );
        setProviders(res.providers);
        setProviderSource(res.source);
      } catch {
        // aborted
      } finally {
        setLoadingProviders(false);
      }
    }, 180);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [tab, category, governorate, providerQuery]);

  const filteredForms = useMemo(() => {
    const q = formQuery.trim().toLowerCase();
    return INSURANCE_FORMS.filter((f) => {
      const grpOk = formGroup === "all" || f.group === formGroup;
      const qOk =
        !q ||
        f.title.en.toLowerCase().includes(q) ||
        f.title.ar.toLowerCase().includes(q);
      return grpOk && qOk;
    });
  }, [formGroup, formQuery]);

  const activeClaim =
    SAMPLE_CLAIMS[claimIdInput.toUpperCase()] || SAMPLE_CLAIMS["CLM-88421"];

  const tabs: {
    id: SelfServiceTab;
    icon: React.ComponentType<{ className?: string }>;
    en: string;
    ar: string;
  }[] = [
    { id: "providers", icon: Hospital, en: "Medical Network", ar: "الشبكة الطبية" },
    { id: "claims", icon: ClipboardCheck, en: "Claims & Tracker", ar: "المطالبات والتتبع" },
    { id: "approval", icon: Stethoscope, en: "Medical Approval", ar: "الموافقة الطبية" },
    { id: "payments", icon: CreditCard, en: "Payment Methods", ar: "طرق الدفع" },
    { id: "forms", icon: FileText, en: "Forms Library (33)", ar: "مكتبة النماذج (33)" },
  ];

  const claimStages = [
    { en: "Submitted", ar: "تم التقديم" },
    { en: "Document Verification", ar: "مراجعة المستندات" },
    { en: "Medical / Adjuster Review", ar: "المراجعة الطبية / الفنية" },
    { en: "Payout Approved", ar: "الموافقة على الصرف" },
  ];

  return (
    <section id="self-service" className="bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="metlife-gradient-bar h-1 w-16 rounded-full" />
            <p className="mt-3 text-xs font-extrabold tracking-widest text-metlife-blue uppercase">
              {locale === "ar" ? "كل ما تحتاجه في مكان واحد" : "USEFUL TOOLS & SELF-SERVICE"}
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold text-ink sm:text-4xl">
              {locale === "ar"
                ? "مركز الخدمات الرقمية والمطالبات"
                : "Digital Service & Claims Command Center"}
            </h2>
          </div>
          <p className="max-w-md text-sm text-ink/65">
            {locale === "ar"
              ? "ابحث في شبكة ميت لايف الطبية، تتبع مطالبتك، راجع شروط الموافقة المسبقة، أو حمّل جميع النماذج الرسمية."
              : "Search MetLife Egypt's 3,227+ medical providers, track claims visually, check prior approval rules, and download all 33 official forms."}
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {tabs.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`relative inline-flex items-center gap-2 rounded-2xl px-4 py-3 text-xs font-bold transition-colors sm:text-sm ${
                  active
                    ? "text-white"
                    : "border border-border bg-white text-ink/80 hover:border-metlife-blue/50"
                }`}
              >
                {active && (
                  <m.span
                    layoutId="self-service-tab-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-2xl bg-metlife-blue shadow-sm"
                  />
                )}
                <Icon className="relative z-10 h-4 w-4" />
                <span className="relative z-10">{locale === "ar" ? item.ar : item.en}</span>
              </button>
            );
          })}
        </div>

        {/* Panel Body */}
        <div className="mt-6 rounded-3xl border border-border bg-white p-4 shadow-sm sm:p-8">
          <AnimatePresence mode="wait">
            {/* 1. MEDICAL PROVIDER FINDER */}
            {tab === "providers" && (
              <m.div
                key="providers"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
                  <div>
                    <h3 className="text-xl font-bold text-ink">
                      {locale === "ar"
                        ? "دليل مقدمي الخدمات الطبية المعتمدين"
                        : "Approved Medical Provider Directory"}
                    </h3>
                    <p className="mt-1 text-xs text-ink/60">
                      {locale === "ar"
                        ? "تصفية حسب الفئة (9 فئات) والمحافظة (20 محافظة) · متصل بنظام FetchContacts"
                        : "Filter across 9 clinical categories & Egyptian governorates · Connected to FetchContacts adapter"}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <a
                      href={METLIFE_ASSETS.pdfs.medicalProvidersEn}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface px-3 py-2 text-xs font-bold text-ink hover:border-metlife-blue"
                    >
                      <FileDown className="h-3.5 w-3.5 text-metlife-blue" />
                      <span>EN Network PDF</span>
                    </a>
                    <a
                      href={METLIFE_ASSETS.pdfs.medicalProvidersAr}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface px-3 py-2 text-xs font-bold text-ink hover:border-metlife-blue"
                    >
                      <FileDown className="h-3.5 w-3.5 text-metlife-teal" />
                      <span>دليل الشبكة (عربي PDF)</span>
                    </a>
                  </div>
                </div>

                {/* Category Chips */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {MEDICAL_CATEGORIES.map((cat) => {
                    const active = category === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setCategory(cat.id)}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                          active
                            ? "bg-ink text-white"
                            : "border border-border bg-surface text-ink/75 hover:border-metlife-blue"
                        }`}
                      >
                        <span>{locale === "ar" ? cat.ar : cat.en}</span>
                        <span
                          className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                            active ? "bg-white/20 text-white" : "bg-white text-ink/60"
                          }`}
                        >
                          {cat.count}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Search & Governorate Filter Bar */}
                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-12">
                  <div className="relative min-w-0 sm:col-span-7">
                    <Search className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-ink/40" />
                    <input
                      type="text"
                      value={providerQuery}
                      onChange={(e) => setProviderQuery(e.target.value)}
                      placeholder={
                        locale === "ar"
                          ? "ابحث بالاسم أو المنطقة (مثال: المعادي، دار الفؤاد، ألفا)..."
                          : "Search by clinic, hospital, district (e.g. المعادي, دار الفؤاد)..."
                      }
                      className="w-full rounded-xl border border-border bg-surface py-2.5 ps-10 pe-4 text-sm text-ink focus:border-metlife-blue focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div className="min-w-0 sm:col-span-5">
                    <CustomSelect
                      value={governorate}
                      onChange={setGovernorate}
                      icon={<MapPin className="h-4 w-4" />}
                      ariaLabel={
                        locale === "ar" ? "اختر المحافظة" : "Select Governorate"
                      }
                      options={[
                        {
                          value: "",
                          label:
                            locale === "ar"
                              ? "كل المحافظات"
                              : "All Governorates",
                        },
                        ...EGYPT_GOVERNORATES.map((gov) => ({
                          value: gov,
                          label: gov,
                        })),
                      ]}
                    />
                  </div>
                </div>

                {/* Status Bar */}
                <div className="mt-4 flex items-center justify-between text-xs text-ink/55">
                  <span>
                    {loadingProviders ? (
                      <span className="inline-flex items-center gap-1.5 text-metlife-blue">
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        {locale === "ar" ? "جاري البحث..." : "Loading providers..."}
                      </span>
                    ) : locale === "ar" ? (
                      `عرض ${providers.length} نتيجة مطابقة`
                    ) : (
                      `Showing ${providers.length} matching providers`
                    )}
                  </span>
                  <span className="rounded-full bg-surface px-2.5 py-0.5 text-[11px] font-bold text-metlife-deep">
                    {providerSource === "live"
                      ? "Live FetchContacts API"
                      : locale === "ar"
                        ? "بيانات معتمدة من ميت لايف"
                        : "Verified MetLife Snapshot"}
                  </span>
                </div>

                {/* Provider Cards */}
                <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {providers.map((p) => (
                    <div
                      key={p.id}
                      className="flex flex-col justify-between rounded-2xl border border-border bg-surface/50 p-4 transition-colors hover:border-metlife-blue/40 hover:bg-white"
                    >
                      <div>
                        <span className="inline-block rounded-md bg-metlife-blue/10 px-2 py-0.5 text-[10px] font-bold text-metlife-deep">
                          {p.address2 || p.governorate}
                        </span>
                        <h4 className="mt-2 text-sm font-bold text-ink">{p.name}</h4>
                        <p className="mt-1 flex items-start gap-1.5 text-xs text-ink/65">
                          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-metlife-teal" />
                          <span>{p.designation}</span>
                        </p>
                      </div>
                      <a
                        href={`tel:${p.phoneNumber.replace(/[^+\d]/g, "")}`}
                        className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-metlife-blue hover:underline"
                      >
                        <Phone className="h-3.5 w-3.5" />
                        <span dir="ltr">{p.phoneNumber}</span>
                      </a>
                    </div>
                  ))}
                  {!loadingProviders && providers.length === 0 && (
                    <div className="col-span-full rounded-2xl border border-dashed border-border py-10 text-center text-sm text-ink/60">
                      {locale === "ar"
                        ? "لا توجد نتائج مطابقة لهذا الفلتر حالياً — جرّب تغيير المحافظة أو تحميل ملف PDF الكامل أعلاه."
                        : "No cached sample matches that filter — try another governorate or download the full 3,227-provider PDF above."}
                    </div>
                  )}
                </div>
              </m.div>
            )}

            {/* 2. CLAIMS JOURNEY & TRACKER */}
            {tab === "claims" && (
              <m.div
                key="claims"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-8"
              >
                {/* Interactive Pizza Tracker */}
                <div className="rounded-2xl border border-metlife-blue/20 bg-surface p-5 sm:p-6">
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                      <span className="text-[11px] font-extrabold tracking-wider text-metlife-blue uppercase">
                        {locale === "ar" ? "متتبع حالة المطالبة التفاعلي" : "LIVE CLAIMS STATUS TRACKER"}
                      </span>
                      <h3 className="mt-1 text-lg font-bold text-ink">
                        {activeClaim.type[locale]}
                      </h3>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {(["CLM-88421", "CLM-50912", "CLM-31204"] as const).map((id) => (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setClaimIdInput(id)}
                          className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                            claimIdInput === id
                              ? "bg-metlife-blue text-white"
                              : "bg-white text-ink/70 hover:text-ink"
                          }`}
                        >
                          {id}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 4-Step Linear Progress */}
                  <div className="mt-6 grid gap-3 sm:grid-cols-4">
                    {claimStages.map((st, idx) => {
                      const stepNum = idx + 1;
                      const done = stepNum <= activeClaim.step;
                      return (
                        <div
                          key={st.en}
                          className={`rounded-xl border p-3.5 transition-all ${
                            done
                              ? "border-metlife-blue/40 bg-white shadow-2xs"
                              : "border-border/70 bg-white/40 opacity-60"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span
                              className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                                done
                                  ? "bg-metlife-green text-ink"
                                  : "bg-surface-alt text-ink/50"
                              }`}
                            >
                              {done ? "✓" : stepNum}
                            </span>
                            <span className="text-[10px] font-bold text-ink/45">
                              0{stepNum}
                            </span>
                          </div>
                          <p className="mt-2.5 text-xs font-bold text-ink">
                            {st[locale]}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  <p className="mt-4 flex items-center gap-2 text-xs font-medium text-ink/75">
                    <Clock className="h-4 w-4 text-metlife-teal" />
                    <strong>{activeClaim.updated[locale]}:</strong>{" "}
                    {activeClaim.note[locale]}
                  </p>
                </div>

                {/* Medical Cash vs Life Claims Switcher */}
                <div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setClaimsGuideTab("medical")}
                      className={`rounded-xl px-4 py-2 text-xs font-bold ${
                        claimsGuideTab === "medical"
                          ? "bg-ink text-white"
                          : "bg-surface text-ink/75"
                      }`}
                    >
                      {locale === "ar" ? "مطالبات التأمين الطبي النقدي" : "Medical Cash Claims"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setClaimsGuideTab("life")}
                      className={`rounded-xl px-4 py-2 text-xs font-bold ${
                        claimsGuideTab === "life"
                          ? "bg-ink text-white"
                          : "bg-surface text-ink/75"
                      }`}
                    >
                      {locale === "ar" ? "مطالبات تأمين الحياة" : "Life Claims (4 Steps)"}
                    </button>
                  </div>

                  {claimsGuideTab === "medical" ? (
                    <div className="mt-5 grid gap-3 sm:grid-cols-3">
                      {[
                        {
                          title: { en: "Doctor Visit", ar: "كشف الطبيب" },
                          desc: {
                            en: "Stamped prescription with diagnosis + official detailed fee receipt (with tax & commercial ID).",
                            ar: "روشتة مختومة موضح بها التشخيص + إيصال رسمي مختوم بقيمة الكشف (سجل تجاري وبطاقة ضريبية).",
                          },
                        },
                        {
                          title: { en: "Medication & Labs", ar: "الأدوية والتحاليل والأشعة" },
                          desc: {
                            en: "Copy of prescription + itemized pharmacy/lab invoice showing quantities and test results.",
                            ar: "صورة الروشتة + فاتورة صيدلية أو معمل مفصلة ومختومة مع نتائج الفحوصات.",
                          },
                        },
                        {
                          title: { en: "In-Patient, Dental & Maternity", ar: "المستشفيات والأسنان والولادة" },
                          desc: {
                            en: "Detailed stamped hospital invoice, discharge summary, and prior approval copy where required.",
                            ar: "فاتورة المستشفى المفصلة والمختومة، تقرير الخروج الطبي، وصورة الموافقة المسبقة.",
                          },
                        },
                      ].map((item) => (
                        <div
                          key={item.title.en}
                          className="rounded-2xl border border-border bg-surface/50 p-4"
                        >
                          <h4 className="text-sm font-bold text-ink">
                            {item.title[locale]}
                          </h4>
                          <p className="mt-2 text-xs leading-relaxed text-ink/70">
                            {item.desc[locale]}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                      {[
                        {
                          n: "01",
                          en: "Submit originals to MetLife Head Office (75 Road 90, 6th Floor, New Cairo) or call +202 2 461 9020.",
                          ar: "تقديم أصول المستندات للمقر الرئيسي (75 شارع التسعين، الدور 6، القاهرة الجديدة) أو الاتصال على +202 2 461 9020.",
                        },
                        {
                          n: "02",
                          en: "Send claim documents within 90 days of incident in Arabic or English (translated if foreign).",
                          ar: "إرسال المستندات خلال 90 يوماً من الحادث باللغة العربية أو الإنجليزية (أو مترجمة رسمياً).",
                        },
                        {
                          n: "03",
                          en: "In specific cases, a follow-up medical assessment may be scheduled to complete review.",
                          ar: "في بعض الحالات قد يُطلب فحص طبي استكمالي قبل صرف التعويض.",
                        },
                        {
                          n: "04",
                          en: "After payout, return the signed claim receipt within 15 calendar days per regulatory rules.",
                          ar: "بعد الصرف يجب إعادة إيصال استلام التعويض موقعاً خلال 15 يوماً طبقاً للوائح الرقابية.",
                        },
                      ].map((step) => (
                        <div
                          key={step.n}
                          className="rounded-2xl border border-border bg-surface/50 p-4"
                        >
                          <span className="text-xs font-extrabold text-metlife-blue">
                            {step.n}
                          </span>
                          <p className="mt-2 text-xs leading-relaxed text-ink/75">
                            {locale === "ar" ? step.ar : step.en}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </m.div>
            )}

            {/* 3. PRIOR MEDICAL APPROVAL */}
            {tab === "approval" && (
              <m.div
                key="approval"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="grid gap-6 lg:grid-cols-12"
              >
                <div className="space-y-4 lg:col-span-7">
                  <div className="inline-flex items-center gap-2 rounded-full bg-metlife-green/20 px-3 py-1 text-xs font-bold text-ink">
                    <ShieldAlert className="h-3.5 w-3.5 text-metlife-deep" />
                    <span>
                      {locale === "ar"
                        ? "حالات الطوارئ لا تحتاج موافقة مسبقة"
                        : "Emergencies do NOT require prior approval"}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-ink">
                    {locale === "ar"
                      ? "الحالات التي تتطلب موافقة طبية مسبقة"
                      : "When Prior Medical Approval Is Required"}
                  </h3>
                  <ul className="grid gap-2.5 sm:grid-cols-2">
                    {[
                      { en: "Physiotherapy sessions", ar: "جلسات العلاج الطبيعي" },
                      { en: "Out-patient surgeries", ar: "جراحات اليوم الواحد" },
                      { en: "Non-emergency hospital admissions", ar: "دخول المستشفى غير الطارئ" },
                      { en: "Advanced cardiovascular tests", ar: "فحوصات القلب المتقدمة" },
                      { en: "Medication > 1,000 EGP / Rx", ar: "الأدوية فوق 1000 جم للروشتة" },
                      { en: "MRI / CT with contrast & nuclear", ar: "أشعة الرنين والمقطعية بالصبغة" },
                      { en: "Hormonal, viral & tumor lab markers", ar: "التحاليل الهرمونية والفيروسية والأورام" },
                    ].map((req) => (
                      <li
                        key={req.en}
                        className="flex items-center gap-2 rounded-xl border border-border bg-surface/60 px-3.5 py-2.5 text-xs font-semibold text-ink"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-metlife-teal" />
                        <span>{req[locale]}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="metlife-dark-gradient flex flex-col justify-between rounded-2xl p-6 text-white lg:col-span-5">
                  <div>
                    <p className="text-xs font-bold tracking-wider text-metlife-green uppercase">
                      {locale === "ar" ? "قنوات تقديم الطلب 24/7" : "24/7 APPROVAL DESK"}
                    </p>
                    <h4 className="mt-2 text-lg font-bold">
                      {locale === "ar"
                        ? "رد خلال 2 إلى 3 ساعات"
                        : "2–3 Hour Turnaround"}
                    </h4>
                    <div className="mt-4 space-y-2.5 text-xs text-white/85">
                      <p>
                        <strong>Email:</strong> approval.requests@metlife.com
                      </p>
                      <p>
                        <strong>24/7 Hotline:</strong> 19097
                      </p>
                      <p>
                        <strong>Fax:</strong> (+202) 279 29 166 / 279 29 174
                      </p>
                      <p className="pt-2 text-metlife-green">
                        {locale === "ar"
                          ? "*الموافقة صالحة لمدة 7 أيام لدى مقدم الخدمة المحدد."
                          : "*Approved requests are valid for 7 days at the designated provider."}
                      </p>
                    </div>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-2">
                    <a
                      href={METLIFE_ASSETS.apps.eServicesIos}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-xl bg-white px-4 py-2 text-xs font-bold text-ink"
                    >
                      e-Services iOS
                    </a>
                    <a
                      href={METLIFE_ASSETS.apps.eServicesAndroid}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-xl border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold text-white"
                    >
                      e-Services Android
                    </a>
                  </div>
                </div>
              </m.div>
            )}

            {/* 4. PAYMENT METHODS */}
            {tab === "payments" && (
              <m.div
                key="payments"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <div className="mb-6 rounded-2xl border border-metlife-blue/25 bg-metlife-blue/5 p-4 text-xs leading-relaxed text-ink/80">
                  <strong>
                    {locale === "ar"
                      ? "تنويه قانون الدفع غير النقدي (رقم 18 لسنة 2019): "
                      : "Law No. 18 of 2019 Notice: "}
                  </strong>
                  {locale === "ar"
                    ? "الحد الأقصى للسداد النقدي لأقساط التأمين هو 500 جنيه مصري أو ما يعادلها بالعملات الأجنبية، وتوفر ميت لايف 7 قنوات سداد إلكترونية وبنكية مرنة."
                    : "Maximum allowable cash payment for insurance premiums is 500 EGP (or foreign equivalent). Choose any of our 7 flexible digital and banking channels below."}
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {PAYMENT_CHANNELS.map((ch) => (
                    <div
                      key={ch.id}
                      className="flex flex-col justify-between rounded-2xl border border-border bg-surface/50 p-5"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-extrabold text-metlife-blue">
                            {ch.number}
                          </span>
                          <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold text-metlife-deep">
                            {ch.badge[locale]}
                          </span>
                        </div>
                        <h4 className="mt-2.5 text-sm font-bold text-ink">
                          {ch.title[locale]}
                        </h4>
                        <p className="mt-2 text-xs leading-relaxed text-ink/70">
                          {ch.description[locale]}
                        </p>
                      </div>
                      {ch.actionUrl && (
                        <a
                          href={ch.actionUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-metlife-blue hover:underline"
                        >
                          <span>
                            {locale === "ar" ? "فتح الرابط / تحميل PDF ↗" : "Open Link / PDF ↗"}
                          </span>
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </m.div>
            )}

            {/* 5. FORMS LIBRARY (ALL 33 OFFICIAL PDFs) */}
            {tab === "forms" && (
              <m.div
                key="forms"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div className="flex flex-wrap gap-2">
                    {[
                      { id: "all", en: "All Forms (33)", ar: "كل النماذج (33)" },
                      { id: "pos", en: "POS Policy Forms (16)", ar: "نماذج خدمة الوثائق (16)" },
                      { id: "claims", en: "Claims Forms (17)", ar: "نماذج المطالبات (17)" },
                    ].map((g) => (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => setFormGroup(g.id as "all" | "pos" | "claims")}
                        className={`rounded-xl px-3.5 py-2 text-xs font-bold ${
                          formGroup === g.id
                            ? "bg-ink text-white"
                            : "bg-surface text-ink/75 hover:bg-surface-alt"
                        }`}
                      >
                        {locale === "ar" ? g.ar : g.en}
                      </button>
                    ))}
                  </div>

                  <div className="relative w-full sm:w-72">
                    <Search className="pointer-events-none absolute top-1/2 start-3 h-4 w-4 -translate-y-1/2 text-ink/40" />
                    <input
                      type="text"
                      value={formQuery}
                      onChange={(e) => setFormQuery(e.target.value)}
                      placeholder={
                        locale === "ar" ? "ابحث باسم النموذج..." : "Filter forms by name..."
                      }
                      className="w-full rounded-xl border border-border bg-surface py-2 ps-9 pe-3 text-xs text-ink focus:border-metlife-blue focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredForms.map((f) => (
                    <a
                      key={f.id}
                      href={f.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex w-full min-w-0 items-center justify-between gap-3 rounded-xl border border-border bg-surface/40 p-3.5 transition-all hover:border-metlife-blue hover:bg-white"
                    >
                      <div className="min-w-0 flex-1">
                        <span className="inline-block rounded bg-metlife-blue/10 px-1.5 py-0.5 text-[10px] font-bold text-metlife-deep uppercase">
                          {f.group} · {f.language}
                        </span>
                        <p className="mt-1 truncate text-xs font-bold text-ink group-hover:text-metlife-blue">
                          {f.title[locale]}
                        </p>
                      </div>
                      <FileDown className="h-4 w-4 shrink-0 text-ink/40 group-hover:text-metlife-blue" />
                    </a>
                  ))}
                </div>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
