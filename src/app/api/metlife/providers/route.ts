import { NextRequest, NextResponse } from "next/server";
import { VERIFIED_MEDICAL_PROVIDERS } from "@/data/catalog";
import { METLIFE_ASSETS } from "@/lib/assets";
import type { MedicalProvider } from "@/types/metlife";

interface UpstreamContactItem {
  name?: string;
  designation?: string;
  address2?: string;
  phoneNumber?: string;
}

interface UpstreamContactResponse {
  contactList?: UpstreamContactItem[];
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category") || "عيادات متلايف";
  const governorate = (searchParams.get("governorate") || "").trim();
  const q = (searchParams.get("q") || "").trim().toLowerCase();

  // Attempt live FetchContacts endpoint from MetLife Egypt
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    const upstreamUrl = new URL(METLIFE_ASSETS.endpoints.fetchContactList);
    upstreamUrl.searchParams.set("category", category);
    upstreamUrl.searchParams.set(
      "dataStorePath",
      "/content/metlife/eg/homepage/en/configurations/contact-list-test-1"
    );
    upstreamUrl.searchParams.set(
      "currentNode",
      "/content/metlife/eg/homepage/en/how-we-can-help-you/find-a-medical-provider/jcr:content/root/content-parsys/contact_list_copy"
    );
    upstreamUrl.searchParams.set("manualOverrideEnable", "false");
    upstreamUrl.searchParams.set("filter1", "");
    upstreamUrl.searchParams.set("filter2", governorate);
    upstreamUrl.searchParams.set("filter3", "");

    const res = await fetch(upstreamUrl.toString(), {
      signal: controller.signal,
      headers: { Accept: "application/json" },
      cache: "no-store",
    });
    clearTimeout(timer);

    if (res.ok) {
      const json = (await res.json()) as UpstreamContactResponse;
      if (Array.isArray(json.contactList)) {
        let providers: MedicalProvider[] = json.contactList.map((item, idx) => ({
          id: `live-${idx}`,
          name: (item.name || "").trim(),
          designation: (item.designation || "").trim(),
          address2: (item.address2 || "").trim(),
          governorate: governorate || (item.address2 || "").trim(),
          category,
          phoneNumber: (item.phoneNumber || "").trim(),
        }));
        if (q) {
          providers = providers.filter((p) =>
            `${p.name} ${p.designation} ${p.address2} ${p.phoneNumber}`
              .toLowerCase()
              .includes(q)
          );
        }
        return NextResponse.json({
          source: "live",
          category,
          governorate,
          total: providers.length,
          providers: providers.slice(0, 60),
        });
      }
    }
  } catch {
    // Graceful fallback to verified snapshot extracted from MetLife Egypt
  }

  const normalizedCat = category.trim();
  const filtered = VERIFIED_MEDICAL_PROVIDERS.filter((item) => {
    const catMatch =
      !normalizedCat ||
      normalizedCat === "all" ||
      item.category.trim() === normalizedCat;
    const govMatch =
      !governorate ||
      item.governorate === governorate ||
      item.address2.includes(governorate);
    const qMatch =
      !q ||
      `${item.name} ${item.designation} ${item.address2} ${item.governorate} ${item.phoneNumber}`
        .toLowerCase()
        .includes(q);
    return catMatch && govMatch && qMatch;
  });

  return NextResponse.json({
    source: "cached",
    category,
    governorate,
    total: filtered.length,
    providers: filtered,
  });
}
