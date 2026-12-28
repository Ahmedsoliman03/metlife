"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";
import { usePathname } from "next/navigation";
import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import type { InsurancePlan, Locale } from "@/types/metlife";

const ROUTE_TITLES: Record<string, { en: string; ar: string }> = {
  "/": {
    en: "Insurance & Financial Services for a Secure Future | MetLife Egypt",
    ar: "حلول التأمين والخدمات المالية لمستقبل آمن | ميت لايف مصر",
  },
  "/individuals": {
    en: "Individuals Insurance, Savings & Health | MetLife Egypt",
    ar: "تأمينات الأفراد والادخار والرعاية الصحية | ميت لايف مصر",
  },
  "/businesses": {
    en: "Business Solutions & Employee Benefits | MetLife Egypt",
    ar: "حلول الشركات ومزايا الموظفين | ميت لايف مصر",
  },
  "/partners": {
    en: "Partners & Advisers | MetLife Egypt",
    ar: "الشراكات والمستشارون | ميت لايف مصر",
  },
  "/help": {
    en: "How We Can Help You — Claims & Medical Network | MetLife Egypt",
    ar: "كيف يمكننا مساعدتك — المطالبات والشبكة الطبية | ميت لايف مصر",
  },
  "/who-we-are": {
    en: "Who We Are & Egypt Branches | MetLife Egypt",
    ar: "من نحن وفروعنا في مصر | ميت لايف مصر",
  },
};

interface AppContextValue {
  locale: Locale;
  dir: "ltr" | "rtl";
  setLocale: (loc: Locale) => void;
  toggleLocale: () => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  selectedPlan: InsurancePlan | null;
  setSelectedPlan: (plan: InsurancePlan | null) => void;
}

const AppContext = createContext<AppContextValue | null>(null);
const LOCALE_STORAGE_KEY = "metlife-eg-locale";
const LOCALE_EVENT = "metlife-locale-change";

function subscribeLocale(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(LOCALE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(LOCALE_EVENT, onStoreChange);
  };
}

function getClientLocale(): Locale {
  try {
    return localStorage.getItem(LOCALE_STORAGE_KEY) === "ar" ? "ar" : "en";
  } catch {
    return "en";
  }
}

function getServerLocale(): Locale {
  return "en";
}

export function Providers({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const locale = useSyncExternalStore(
    subscribeLocale,
    getClientLocale,
    getServerLocale
  );
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<InsurancePlan | null>(null);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
    const routeMatch = ROUTE_TITLES[pathname] || ROUTE_TITLES["/"];
    document.title = routeMatch[locale];
  }, [locale, pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const setLocale = useCallback((loc: Locale) => {
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, loc);
    } catch {
      // ignore storage errors
    }
    window.dispatchEvent(new Event(LOCALE_EVENT));
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale(locale === "en" ? "ar" : "en");
  }, [locale, setLocale]);

  return (
    <AppContext.Provider
      value={{
        locale,
        dir: locale === "ar" ? "rtl" : "ltr",
        setLocale,
        toggleLocale,
        searchOpen,
        setSearchOpen,
        selectedPlan,
        setSelectedPlan,
      }}
    >
      <MotionConfig reducedMotion="user">
        <LazyMotion features={domAnimation}>{children}</LazyMotion>
      </MotionConfig>
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useAppContext must be used inside <Providers>");
  }
  return ctx;
}
