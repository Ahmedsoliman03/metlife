"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";

export interface SelectOption {
  value: string;
  label: string;
}

interface CustomSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  icon?: React.ReactNode;
  className?: string;
  ariaLabel?: string;
}

export function CustomSelect({
  value,
  onChange,
  options,
  placeholder = "Select...",
  icon,
  className = "",
  ariaLabel,
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const [highlightedIdx, setHighlightedIdx] = useState<number>(-1);
  const rootRef = useRef<HTMLDivElement>(null);
  const listboxId = useId();

  const selectedOption = options.find((opt) => opt.value === value);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "Escape") {
      setOpen(false);
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        const cur = Math.max(
          0,
          options.findIndex((o) => o.value === value)
        );
        setHighlightedIdx(cur);
      } else {
        setHighlightedIdx((prev) => (prev + 1) % options.length);
      }
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        setHighlightedIdx(Math.max(0, options.length - 1));
      } else {
        setHighlightedIdx((prev) => (prev - 1 + options.length) % options.length);
      }
      return;
    }
    if (e.key === "Enter" && open && highlightedIdx >= 0) {
      e.preventDefault();
      const target = options[highlightedIdx];
      if (target) {
        onChange(target.value);
        setOpen(false);
      }
    }
  };

  return (
    <div ref={rootRef} className={`relative w-full min-w-0 ${className}`}>
      <button
        type="button"
        onClick={() => {
          setOpen((prev) => !prev);
          setHighlightedIdx(options.findIndex((o) => o.value === value));
        }}
        onKeyDown={handleKeyDown}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-label={ariaLabel}
        className={`flex w-full min-w-0 items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-start text-sm font-medium transition-all focus:outline-none ${
          open
            ? "border-metlife-blue bg-white ring-2 ring-metlife-blue/15"
            : "border-border bg-surface text-ink hover:border-metlife-blue/50 hover:bg-white"
        }`}
      >
        <span className="flex min-w-0 flex-1 items-center gap-2">
          {icon && <span className="shrink-0 text-metlife-blue">{icon}</span>}
          <span
            className={`truncate ${
              selectedOption ? "text-ink" : "text-ink/55"
            }`}
          >
            {selectedOption ? selectedOption.label : placeholder}
          </span>
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-ink/55 transition-transform duration-200 ${
            open ? "rotate-180 text-metlife-blue" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <m.div
            id={listboxId}
            role="listbox"
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.14, ease: "easeOut" }}
            className="absolute inset-x-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-border bg-white shadow-xl"
          >
            <div className="metlife-gradient-bar h-0.5 w-full" />
            <div className="max-h-64 overflow-y-auto p-1.5">
              {options.map((opt, idx) => {
                const isSelected = opt.value === value;
                const isHighlighted = idx === highlightedIdx;
                return (
                  <button
                    key={opt.value + idx}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onMouseEnter={() => setHighlightedIdx(idx)}
                    onClick={() => {
                      onChange(opt.value);
                      setOpen(false);
                    }}
                    className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-start text-sm transition-colors ${
                      isSelected
                        ? "bg-metlife-blue/10 font-bold text-metlife-deep"
                        : isHighlighted
                          ? "bg-surface text-ink"
                          : "text-ink/80 hover:bg-surface"
                    }`}
                  >
                    <span className="truncate">{opt.label}</span>
                    {isSelected && (
                      <Check className="h-4 w-4 shrink-0 text-metlife-blue" />
                    )}
                  </button>
                );
              })}
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
