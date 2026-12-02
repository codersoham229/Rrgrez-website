"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { OCCASIONS } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

export default function OccasionSection() {
  const { applyFilterPreset, filters } = useStore();

  // First 2 feature collections (Birthday & Festive/Anniversary feel) + 6 collection cards
  const leadOccasions = [OCCASIONS[0], OCCASIONS[4]];
  const gridOccasions = [
    OCCASIONS[1],
    OCCASIONS[2],
    OCCASIONS[3],
    OCCASIONS[5],
    OCCASIONS[6],
    OCCASIONS[7],
  ];

  return (
    <section
      id="occasions"
      className="scroll-mt-24 py-14 sm:py-20 bg-[#F6EBE0]/65 border-y border-[#292522]/10"
      aria-labelledby="occasions-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#174F50] mb-2">
              Every Reason to Celebrate
            </p>
            <h2
              id="occasions-heading"
              className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-4xl font-bold text-[#292522] tracking-tight"
            >
              Shop by Occasion
            </h2>
          </div>
          <p className="text-sm text-[#5D544D] max-w-md">
            Thoughtful gifts for life&apos;s little and big moments.
          </p>
        </div>

        {/* Lead 2 Editorial Collection Banners */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 mb-5 sm:mb-6">
          {leadOccasions.map((occasion) => {
            const isSelected = filters.occasion === occasion.id;
            return (
              <button
                key={occasion.id}
                type="button"
                onClick={() => applyFilterPreset({ occasion: occasion.id })}
                className={`group relative aspect-[16/10] w-full rounded-3xl overflow-hidden text-left border transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? "border-[#174F50] ring-2 ring-[#174F50] shadow-xl"
                    : "border-[#292522]/12 hover:shadow-xl"
                }`}
              >
                <Image
                  src={occasion.image}
                  alt={`${occasion.title} — ${occasion.subtitle}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#292522]/85 via-[#292522]/30 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 flex flex-col sm:flex-row sm:items-end justify-between gap-3 text-[#FFF8ED]">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#F2BD4B] text-[#292522] text-[10px] font-bold uppercase tracking-wider mb-2">
                      {occasion.pillText}
                    </span>
                    <h3 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-3xl font-bold leading-tight">
                      {occasion.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#FFF8ED]/85 mt-1">
                      {occasion.subtitle}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F2BD4B] group-hover:text-[#FFF8ED] transition-colors shrink-0">
                    Explore Collection
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Secondary 6 Editorial Occasion Cards (3x2 on desktop, 2x3 on mobile/tablet) */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {gridOccasions.map((occasion) => {
            const isSelected = filters.occasion === occasion.id;
            return (
              <button
                key={occasion.id}
                type="button"
                onClick={() => applyFilterPreset({ occasion: occasion.id })}
                className={`group relative aspect-[4/4.4] sm:aspect-[4/3.4] w-full rounded-3xl overflow-hidden text-left border transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? "border-[#174F50] ring-2 ring-[#174F50] shadow-xl"
                    : "border-[#292522]/12 hover:shadow-xl"
                }`}
              >
                <Image
                  src={occasion.image}
                  alt={`${occasion.title} — ${occasion.subtitle}`}
                  fill
                  sizes="(max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#292522]/90 via-[#292522]/35 to-transparent" />

                <span className="absolute top-3 left-3 sm:top-4 sm:left-4 px-2.5 py-0.5 rounded-full bg-[#FFF8ED]/92 text-[#174F50] text-[10px] font-bold uppercase tracking-wider">
                  {occasion.pillText}
                </span>

                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 text-[#FFF8ED]">
                  <h3 className="font-[family-name:var(--font-fraunces)] text-lg sm:text-xl font-bold leading-snug">
                    {occasion.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-[#FFF8ED]/80 mt-0.5 line-clamp-1">
                    {occasion.subtitle}
                  </p>
                  <span className="mt-2 inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold text-[#F2BD4B] group-hover:text-[#FFF8ED] transition-colors">
                    Explore Collection
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
