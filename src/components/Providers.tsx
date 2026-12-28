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

function scrollToHashElement(hash: string, behavior: ScrollBehavior = "smooth") {
  const id = decodeURIComponent(hash.replace(/^#/, ""));
  if (!id) return false;
  const el = document.getElementById(id);
  if (!el) return false;

  const header = document.querySelector("header");
  const headerHeight = header ? header.getBoundingClientRect().height : 104;
  const isSection = el.tagName === "SECTION";
  const extraGap = isSection ? 4 : 16;
  const targetTop =
    el.getBoundingClientRect().top + window.scrollY - (headerHeight + extraGap);

  window.scrollTo({ top: Math.max(0, targetTop), behavior });
  return true;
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

  // Deterministic anchor scrolling clearing the sticky header on both mobile & desktop
  useEffect(() => {
    let settleTimer: ReturnType<typeof setTimeout> | undefined;

    const runHashScroll = (hash: string, behavior: ScrollBehavior) => {
      if (!hash) return;
      requestAnimationFrame(() => {
        scrollToHashElement(hash, behavior);
        clearTimeout(settleTimer);
        settleTimer = setTimeout(() => {
          scrollToHashElement(hash, "auto");
        }, 260);
      });
    };

    if (window.location.hash) {
      runHashScroll(window.location.hash, "auto");
    }

    const onHashChange = () => {
      runHashScroll(window.location.hash, "smooth");
    };

    const onDocumentClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest("a[href]");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || !href.includes("#")) return;
      try {
        const url = new URL(href, window.location.href);
        if (
          url.origin === window.location.origin &&
          url.pathname === window.location.pathname &&
          url.hash
        ) {
          e.preventDefault();
          if (window.location.hash !== url.hash) {
            window.history.pushState(null, "", url.hash);
          }
          runHashScroll(url.hash, "smooth");
        }
      } catch {
        // ignore invalid hrefs
      }
    };

    window.addEventListener("hashchange", onHashChange);
    document.addEventListener("click", onDocumentClick);
    return () => {
      clearTimeout(settleTimer);
      window.removeEventListener("hashchange", onHashChange);
      document.removeEventListener("click", onDocumentClick);
    };
  }, [pathname]);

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
