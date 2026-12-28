import { NextRequest, NextResponse } from "next/server";
import type { LeadSubmissionPayload } from "@/types/metlife";

export async function POST(request: NextRequest) {
  let body: Partial<LeadSubmissionPayload>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, errors: {} }, { status: 400 });
  }

  const locale = body.locale === "ar" ? "ar" : "en";
  const errors: Partial<Record<"firstName" | "lastName" | "email" | "phone", string>> = {};

  const firstName = (body.firstName || "").trim();
  const lastName = (body.lastName || "").trim();
  const email = (body.email || "").trim();
  const phone = (body.phone || "").trim();

  if (!firstName) {
    errors.firstName =
      locale === "ar" ? "يرجى إدخال الاسم الأول" : "Please enter your first name";
  }
  if (!lastName) {
    errors.lastName =
      locale === "ar" ? "يرجى إدخال اسم العائلة" : "Please enter your last name";
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email =
      locale === "ar"
        ? "يرجى إدخال بريد إلكتروني صحيح"
        : "Please enter a valid email address";
  }
  if (!phone || phone.replace(/\D/g, "").length < 8) {
    errors.phone =
      locale === "ar"
        ? "يرجى إدخال رقم هاتف صحيح"
        : "Please enter a valid phone number";
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  const randomCode = Math.floor(100000 + Math.random() * 900000);
  return NextResponse.json({
    ok: true,
    referenceId: `ML-EG-2026-${randomCode}`,
    submittedAt: new Date().toISOString(),
  });
}
