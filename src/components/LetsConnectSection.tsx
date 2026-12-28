"use client";

import React, { useState } from "react";
import { m } from "framer-motion";
import { CheckCircle2, Loader2, Send, ShieldCheck } from "lucide-react";
import { useAppContext } from "@/components/Providers";
import { submitLeadRequest } from "@/lib/metlife-api";
import { CustomSelect } from "@/components/CustomSelect";

export function LetsConnectSection() {
  const { locale } = useAppContext();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [interest, setInterest] = useState("savings");
  const [errors, setErrors] = useState<
    Partial<Record<"firstName" | "lastName" | "email" | "phone", string>>
  >({});
  const [submitting, setSubmitting] = useState(false);
  const [referenceId, setReferenceId] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrors({});
    try {
      const res = await submitLeadRequest({
        firstName,
        lastName,
        email,
        phone,
        interest,
        locale,
      });
      if (!res.ok) {
        setErrors(res.errors || {});
      } else {
        setReferenceId(res.referenceId || "ML-EG-2026");
        setFirstName("");
        setLastName("");
        setEmail("");
        setPhone("");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="lets-connect" className="metlife-dark-gradient py-10 text-white sm:py-16">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Messaging */}
        <div className="min-w-0 lg:col-span-5">
          <div className="metlife-gradient-bar h-1 w-16 rounded-full" />
          <p className="mt-4 text-xs font-extrabold tracking-widest text-metlife-green uppercase">
            {locale === "ar"
              ? "املأ النموذج وسنقوم بالتواصل معك قريبًا"
              : "COMPLETE THE FORM"}
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold sm:text-4xl">
            {locale === "ar" ? "تواصل معنا" : "Let’s Connect"}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-base">
            {locale === "ar"
              ? "نحن هنا لنساعدك على معرفة المزيد عن منتجاتنا وخدماتنا واختيار الخطة الأنسب لك أو لشركتك."
              : "We’d love to help you know more about our products and services and match you with a licensed MetLife Egypt adviser."}
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3 text-xs text-white/85">
            <div className="min-w-0 rounded-xl border border-white/15 bg-white/10 p-3">
              <p className="font-bold text-metlife-green">19798</p>
              <p className="mt-0.5 text-white/70">
                {locale === "ar" ? "خدمة عملاء الأفراد" : "Individual Support"}
              </p>
            </div>
            <div className="min-w-0 rounded-xl border border-white/15 bg-white/10 p-3">
              <p className="font-bold text-metlife-green">19097</p>
              <p className="mt-0.5 text-white/70">
                {locale === "ar" ? "الطبي للشركات 24/7" : "Corporate Medical 24/7"}
              </p>
            </div>
          </div>
        </div>

        {/* Right Interactive Form Card */}
        <div className="min-w-0 lg:col-span-7">
          <div className="w-full rounded-3xl bg-white p-5 text-ink shadow-2xl sm:p-8">
            {referenceId ? (
              <m.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-8 text-center"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-metlife-green/20 text-metlife-deep">
                  <CheckCircle2 className="h-8 w-8 text-metlife-green" />
                </div>
                <h3 className="mt-4 text-xl font-bold text-ink">
                  {locale === "ar"
                    ? "تم استلام طلبك بنجاح!"
                    : "Request Received — We’ll Be in Touch Soon!"}
                </h3>
                <p className="mt-2 text-sm text-ink/70">
                  {locale === "ar"
                    ? "سيتواصل معك مستشار ميت لايف في أقرب وقت. رقم المرجع:"
                    : "A licensed MetLife Egypt adviser will contact you shortly. Reference ID:"}
                </p>
                <p className="mt-3 inline-block rounded-xl bg-surface px-4 py-2 font-mono text-sm font-bold text-metlife-blue">
                  {referenceId}
                </p>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => setReferenceId(null)}
                    className="text-xs font-bold text-metlife-blue hover:underline"
                  >
                    {locale === "ar" ? "إرسال طلب آخر" : "Submit another inquiry"}
                  </button>
                </div>
              </m.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <h3 className="text-lg font-bold text-ink">
                  {locale === "ar"
                    ? "سنتواصل معكم قريبًا!"
                    : "We’ll be in touch with you soon!"}
                </h3>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold text-ink/75">
                      {locale === "ar" ? "الاسم الأول *" : "First Name *"}
                    </label>
                    <input
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      className={`mt-1.5 w-full rounded-xl border bg-surface px-3.5 py-2.5 text-sm focus:bg-white focus:outline-none ${
                        errors.firstName
                          ? "border-red-500"
                          : "border-border focus:border-metlife-blue"
                      }`}
                    />
                    {errors.firstName && (
                      <p className="mt-1 text-xs font-semibold text-red-600">
                        {errors.firstName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-ink/75">
                      {locale === "ar" ? "اسم العائلة *" : "Last Name *"}
                    </label>
                    <input
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      className={`mt-1.5 w-full rounded-xl border bg-surface px-3.5 py-2.5 text-sm focus:bg-white focus:outline-none ${
                        errors.lastName
                          ? "border-red-500"
                          : "border-border focus:border-metlife-blue"
                      }`}
                    />
                    {errors.lastName && (
                      <p className="mt-1 text-xs font-semibold text-red-600">
                        {errors.lastName}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold text-ink/75">
                      {locale === "ar" ? "البريد الإلكتروني *" : "Email ID *"}
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={`mt-1.5 w-full rounded-xl border bg-surface px-3.5 py-2.5 text-sm focus:bg-white focus:outline-none ${
                        errors.email
                          ? "border-red-500"
                          : "border-border focus:border-metlife-blue"
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs font-semibold text-red-600">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-ink/75">
                      {locale === "ar" ? "رقم الهاتف *" : "Phone Number *"}
                    </label>
                    <input
                      type="tel"
                      maxLength={40}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className={`mt-1.5 w-full rounded-xl border bg-surface px-3.5 py-2.5 text-sm focus:bg-white focus:outline-none ${
                        errors.phone
                          ? "border-red-500"
                          : "border-border focus:border-metlife-blue"
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs font-semibold text-red-600">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-ink/75">
                    {locale === "ar" ? "البرنامج المهتم به" : "Area of Interest"}
                  </label>
                  <CustomSelect
                    value={interest}
                    onChange={setInterest}
                    className="mt-1.5"
                    icon={<ShieldCheck className="h-4 w-4" />}
                    ariaLabel={
                      locale === "ar" ? "البرنامج المهتم به" : "Area of Interest"
                    }
                    options={[
                      {
                        value: "savings",
                        label:
                          locale === "ar"
                            ? "الادخار والاستثمار (Indexa / IWB / Super Saver)"
                            : "Savings & Investment (Indexa / IWB / Super Saver)",
                      },
                      {
                        value: "life",
                        label:
                          locale === "ar"
                            ? "تأمين الحياة (New Term Plans)"
                            : "Life Protection (New Term Plans)",
                      },
                      {
                        value: "health",
                        label:
                          locale === "ar"
                            ? "الحوادث والأبناء والرعاية الصحية (أولادنا / الخماسي / إكسترا ميد)"
                            : "Accident, Child Care & Health (Awladna / El Khomase)",
                      },
                      {
                        value: "corporate",
                        label:
                          locale === "ar"
                            ? "حلول الشركات ومزايا الموظفين"
                            : "Corporate Employee Benefits & Pension",
                      },
                    ]}
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-metlife-blue px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-metlife-deep disabled:opacity-70"
                >
                  {submitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                  <span>{locale === "ar" ? "إرسال" : "SUBMIT"}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
