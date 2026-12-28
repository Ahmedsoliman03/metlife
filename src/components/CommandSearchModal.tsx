"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, m } from "framer-motion";
import { ArrowUpRight, Loader2, Search, Sparkles, X } from "lucide-react";
import { useAppContext } from "@/components/Providers";
import { tLocale } from "@/data/dictionary";
import { searchMetLife } from "@/lib/metlife-api";
import type { SearchResultItem } from "@/types/metlife";

const SUGGESTIONS = {
  en: ["Indexa", "Medical", "Awladna", "Claim", "Maadi", "Pension", "POS-27"],
  ar: ["إندكسا", "مستشفى", "أولادنا", "مطالبة", "المعادي", "تقاعد", "فوري"],
};

export function CommandSearchModal() {
  const { locale, searchOpen, setSearchOpen } = useAppContext();
  const t = tLocale(locale);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResultItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [source, setSource] = useState<"live" | "local" | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [searchOpen]);

  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await searchMetLife(trimmed, locale, controller.signal);
        setResults(res.results);
        setSource(res.source);
      } catch {
        // aborted or network error
      } finally {
        setLoading(false);
      }
    }, 220);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query, locale]);

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSearchOpen(false);
    };
    if (searchOpen) window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [searchOpen, setSearchOpen]);

  return (
    <AnimatePresence>
      {searchOpen && (
        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-start justify-center bg-ink/60 px-4 pt-20 backdrop-blur-sm"
          onClick={() => setSearchOpen(false)}
        >
          <m.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-border bg-white shadow-2xl"
          >
            <div className="metlife-gradient-bar h-1 w-full" />
            <div className="flex items-center gap-3 border-b border-border px-4 py-3.5">
              <Search className="h-5 w-5 shrink-0 text-metlife-blue" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  const val = e.target.value;
                  setQuery(val);
                  if (!val.trim()) {
                    setResults([]);
                    setSource(null);
                  }
                }}
                placeholder={t.searchPlaceholder}
                className="w-full bg-transparent text-base text-ink placeholder:text-ink/45 focus:outline-none"
              />
              {loading && (
                <Loader2 className="h-4 w-4 animate-spin text-metlife-blue" />
              )}
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="rounded-lg p-1 text-ink/50 hover:bg-surface hover:text-ink"
                aria-label="Close search"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-4">
              {!query.trim() ? (
                <div className="space-y-3">
                  <p className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-ink/50 uppercase">
                    <Sparkles className="h-3.5 w-3.5 text-metlife-teal" />
                    <span>
                      {locale === "ar" ? "عمليات بحث شائعة" : "Popular Searches"}
                    </span>
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {SUGGESTIONS[locale].map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => setQuery(tag)}
                        className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-semibold text-ink/80 transition-colors hover:border-metlife-blue hover:bg-metlife-blue/5 hover:text-metlife-blue"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              ) : results.length === 0 && !loading ? (
                <p className="py-8 text-center text-sm text-ink/60">
                  {locale === "ar"
                    ? `لا توجد نتائج مطابقة لـ "${query}"`
                    : `No matching results found for "${query}"`}
                </p>
              ) : (
                <div className="space-y-2">
                  {source && (
                    <div className="flex items-center justify-between px-1 pb-1 text-[11px] font-semibold text-ink/50">
                      <span>
                        {locale === "ar"
                          ? `تم العثور على ${results.length} نتيجة`
                          : `${results.length} results found`}
                      </span>
                      <span className="rounded-full bg-surface px-2 py-0.5 text-metlife-deep">
                        {source === "live"
                          ? "MetLife Live API"
                          : locale === "ar"
                            ? "فهرس ميت لايف الفوري"
                            : "MetLife Instant Index"}
                      </span>
                    </div>
                  )}
                  {results.map((item, idx) => {
                    const isExternal = item.path.startsWith("http");
                    const CardContent = (
                      <div className="group flex items-start justify-between gap-3 rounded-xl border border-transparent p-3 transition-all hover:border-border hover:bg-surface">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-ink group-hover:text-metlife-blue">
                              {item.pageTitle}
                            </span>
                            {item.category && (
                              <span className="rounded-full bg-metlife-blue/10 px-2 py-0.5 text-[10px] font-bold text-metlife-deep">
                                {item.category}
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-xs text-ink/65">{item.excerpt}</p>
                        </div>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-ink/40 group-hover:text-metlife-blue" />
                      </div>
                    );

                    return isExternal ? (
                      <a
                        key={idx}
                        href={item.path}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setSearchOpen(false)}
                      >
                        {CardContent}
                      </a>
                    ) : (
                      <Link
                        key={idx}
                        href={item.path}
                        onClick={() => setSearchOpen(false)}
                      >
                        {CardContent}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
