"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { COLLECTIONS } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

export default function CollectionsSection() {
  const { applyFilterPreset } = useStore();

  const [primary, ...secondary] = COLLECTIONS;

  return (
    <section
      id="collections"
      className="py-14 sm:py-20 bg-[#F6EBE0]/55 border-y border-[#292522]/10"
      aria-labelledby="collections-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#174F50] mb-2">
              Editorial Curations
            </p>
            <h2
              id="collections-heading"
              className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-4xl font-bold text-[#292522] tracking-tight"
            >
              Curated Gift Collections
            </h2>
          </div>
          <p className="text-sm text-[#5D544D] max-w-md">
            Hand-grouped edits sorted by budget, mood, and celebration—click any
            collection to filter the shop below.
          </p>
        </div>

        {/* Featured Editorial Lead Banner */}
        {primary && (
          <div
            className="rounded-3xl overflow-hidden border border-[#292522]/12 shadow-lg mb-6 grid grid-cols-1 lg:grid-cols-12"
            style={{ backgroundColor: primary.bgColor, color: primary.textColor }}
          >
            <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between gap-6">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-[#F2BD4B] text-[#292522] text-xs font-bold uppercase tracking-wider mb-4">
                  {primary.eyebrow}
                </span>
                <h3 className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-4xl font-bold leading-tight">
                  {primary.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base opacity-90 max-w-lg leading-relaxed">
                  {primary.description}
                </p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => applyFilterPreset(primary.filterPreset)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FFF8ED] text-[#174F50] text-sm font-bold hover:bg-[#F2BD4B] hover:text-[#292522] transition-colors cursor-pointer"
                >
                  {primary.ctaLabel}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="lg:col-span-6 relative min-h-[240px] sm:min-h-[300px]">
              <Image
                src={primary.image}
                alt={primary.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        )}

        {/* 4 Secondary Collection Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {secondary.map((col) => (
            <div
              key={col.id}
              className="group rounded-3xl overflow-hidden border border-[#292522]/12 flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-300"
              style={{ backgroundColor: col.bgColor, color: col.textColor }}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={col.image}
                  alt={col.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] opacity-80">
                    {col.eyebrow}
                  </p>
                  <h3 className="font-[family-name:var(--font-fraunces)] text-xl font-bold mt-1 leading-snug">
                    {col.title}
                  </h3>
                  <p className="text-xs opacity-85 mt-2 leading-relaxed">
                    {col.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => applyFilterPreset(col.filterPreset)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold underline underline-offset-4 hover:opacity-80 transition-opacity cursor-pointer w-fit"
                >
                  {col.ctaLabel}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
