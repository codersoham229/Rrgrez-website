"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { CATEGORIES } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

export default function CategorySection() {
  const { applyFilterPreset, filters } = useStore();

  return (
    <section
      id="categories"
      className="py-14 sm:py-20 bg-[#FFF8ED]"
      aria-labelledby="categories-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F07862] mb-2">
              Curated Aisles
            </p>
            <h2
              id="categories-heading"
              className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-4xl font-bold text-[#292522] tracking-tight"
            >
              Shop by Category
            </h2>
          </div>
          <p className="text-sm text-[#5D544D] max-w-md">
            From morning chai mugs to hand-packed celebration hampers, explore
            every corner of our joyful Indian gift studio.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {CATEGORIES.map((category) => {
            const isActive = filters.category === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => applyFilterPreset({ category: category.id })}
                className={`group text-left rounded-3xl p-2.5 sm:p-3 transition-all duration-300 border cursor-pointer ${
                  isActive
                    ? "bg-[#174F50] text-[#FFF8ED] border-[#174F50] shadow-lg"
                    : "bg-[#F6EBE0]/65 hover:bg-white border-[#292522]/10 hover:border-[#174F50]/35 hover:shadow-md"
                }`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#F6EBE0]">
                  <Image
                    src={category.image}
                    alt={category.title}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute top-2.5 left-2.5 w-3 h-3 rounded-full ring-2 ring-white/80"
                    style={{ backgroundColor: category.accentBg }}
                  />
                </div>
                <div className="pt-3 px-1.5 pb-1 flex items-start justify-between gap-2">
                  <div>
                    <h3
                      className={`font-semibold text-sm sm:text-base leading-snug ${
                        isActive ? "text-[#FFF8ED]" : "text-[#292522]"
                      }`}
                    >
                      {category.title}
                    </h3>
                    <p
                      className={`text-xs mt-0.5 line-clamp-1 ${
                        isActive ? "text-[#FFF8ED]/80" : "text-[#5D544D]"
                      }`}
                    >
                      {category.subtitle}
                    </p>
                  </div>
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                      isActive
                        ? "bg-[#F2BD4B] text-[#292522]"
                        : "bg-white text-[#174F50] border border-[#292522]/10"
                    }`}
                  >
                    <ArrowUpRight className="w-3.5 h-3.5" />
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
