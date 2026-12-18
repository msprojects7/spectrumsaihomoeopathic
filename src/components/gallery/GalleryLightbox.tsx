"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { GalleryItem } from "@/types";
import { cn } from "@/lib/utils";

interface GalleryLightboxProps {
  items: GalleryItem[];
  showFilters?: boolean;
  asymmetric?: boolean;
}

const CATEGORIES = ["All", "Clinic", "Care & Moments", "Before & After"] as const;

export function GalleryLightbox({
  items,
  showFilters = false,
  asymmetric = false,
}: GalleryLightboxProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredItems =
    activeCategory === "All"
      ? items
      : items.filter((item) => item.category === activeCategory);

  const close = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length
    );
  }, [filteredItems.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, close, showPrev, showNext]);

  const activeItem =
    selectedIndex !== null ? filteredItems[selectedIndex] : null;

  return (
    <div>
      {showFilters && (
        <div
          className="mb-5 flex flex-wrap gap-1.5 sm:mb-8 sm:gap-2"
          role="tablist"
          aria-label="Gallery categories"
        >
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveCategory(cat);
                  setSelectedIndex(null);
                }}
                className={cn(
                  "rounded-full px-3 py-1.5 font-display text-xs font-semibold transition-colors sm:px-4 sm:py-2 sm:text-sm",
                  active
                    ? "bg-[#102C46] text-white"
                    : "border border-[#dce7df] bg-[#F4F7F4] text-[#24415c] hover:bg-[#DCEFE3]"
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>
      )}

      <div
        className={cn(
          "grid gap-3 sm:gap-5",
          asymmetric
            ? "grid-cols-2 lg:grid-cols-12"
            : "grid-cols-2 lg:grid-cols-3"
        )}
      >
        {filteredItems.map((item, idx) => {
          const spanClass = asymmetric
            ? idx === 0
              ? "col-span-2 lg:col-span-6 lg:row-span-2"
              : "lg:col-span-3"
            : "";

          const heightClass = asymmetric
            ? idx === 0
              ? "h-52 sm:h-80 lg:h-full lg:min-h-[380px]"
              : "h-40 sm:h-64"
            : "aspect-[4/5]";

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={cn(
                "group relative overflow-hidden rounded-2xl border border-[#dce7df] bg-[#F4F7F4] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102C46] sm:rounded-[1.75rem]",
                spanClass,
                heightClass
              )}
              aria-label={`View image: ${item.alt}`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#102C46]/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="rounded-full bg-white/95 px-3 py-1 font-display text-xs font-semibold text-[#102C46]">
                  {item.category}
                </span>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-[#102C46]">
                  <ZoomIn className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.alt}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#102C46]/90 p-4 backdrop-blur-sm"
          onClick={close}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-[2rem] bg-white p-3 shadow-2xl sm:p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 pb-3">
              <span className="rounded-full bg-[#DCEFE3] px-3.5 py-1 font-display text-xs font-semibold text-[#102C46]">
                {activeItem.category}
              </span>
              <button
                type="button"
                onClick={close}
                aria-label="Close lightbox"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F4F7F4] text-[#102C46] transition-colors hover:bg-[#DCEFE3]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative h-[55vh] w-full overflow-hidden rounded-2xl bg-[#F4F7F4] sm:h-[65vh]">
              <Image
                src={activeItem.src}
                alt={activeItem.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-contain"
              />
            </div>

            <div className="mt-3 flex items-center justify-between gap-3">
              <p className="text-xs text-[#4f677d] sm:text-sm">
                {activeItem.alt}
              </p>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous image"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#dce7df] text-[#102C46] transition-colors hover:bg-[#DCEFE3]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next image"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#dce7df] text-[#102C46] transition-colors hover:bg-[#DCEFE3]"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
