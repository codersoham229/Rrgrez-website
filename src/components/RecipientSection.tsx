"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { RECIPIENTS } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

export default function RecipientSection() {
  const { applyFilterPreset, filters } = useStore();

  const topRow = RECIPIENTS.slice(0, 3);
  const bottomRow = RECIPIENTS.slice(3);

  return (
    <section
      id="recipients"
      className="scroll-mt-24 py-14 sm:py-20 bg-[#FFF8ED]"
      aria-labelledby="recipients-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F07862] mb-2">
              Find Their Match
            </p>
            <h2
              id="recipients-heading"
              className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-4xl font-bold text-[#292522] tracking-tight"
            >
              Shop by Recipient
            </h2>
          </div>
          <p className="text-sm text-[#5D544D] max-w-md">
            Find something thoughtful for everyone on your list.
          </p>
        </div>

        {/* Editorial 3 + 4 Photo-Led Layout */}
        <div className="space-y-5 sm:space-y-6">
          {/* Top Feature Row: 3 Large Portrait/Editorial Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6">
            {topRow.map((recipient) => {
              const isSelected = filters.recipient === recipient.id;
              return (
                <button
                  key={recipient.id}
                  type="button"
                  onClick={() => applyFilterPreset({ recipient: recipient.id })}
                  className={`group text-left rounded-3xl overflow-hidden bg-white border transition-all duration-300 cursor-pointer flex flex-col ${
                    isSelected
                      ? "border-[#174F50] ring-2 ring-[#174F50] shadow-lg"
                      : "border-[#292522]/10 hover:border-[#174F50]/35 hover:shadow-xl"
                  }`}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F6EBE0]">
                    <Image
                      src={recipient.image}
                      alt={`${recipient.title} — ${recipient.subtitle}`}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#292522]/35 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                    <span
                      aria-hidden="true"
                      className="absolute top-3.5 left-3.5 w-2.5 h-2.5 rounded-full ring-2 ring-white/90"
                      style={{ backgroundColor: recipient.accentColor }}
                    />
                  </div>

                  <div className="p-4 sm:p-5 flex items-center justify-between gap-3 bg-white">
                    <div>
                      <h3 className="font-[family-name:var(--font-fraunces)] text-lg sm:text-xl font-bold text-[#292522] leading-snug">
                        {recipient.title}
                      </h3>
                      <p className="text-xs text-[#5D544D] mt-0.5 line-clamp-1">
                        {recipient.subtitle}
                      </p>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-bold shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 ${
                        isSelected ? "text-[#F07862]" : "text-[#174F50]"
                      }`}
                    >
                      Explore
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Bottom Row: 4 Balanced Image Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {bottomRow.map((recipient) => {
              const isSelected = filters.recipient === recipient.id;
              return (
                <button
                  key={recipient.id}
                  type="button"
                  onClick={() => applyFilterPreset({ recipient: recipient.id })}
                  className={`group text-left rounded-3xl overflow-hidden bg-white border transition-all duration-300 cursor-pointer flex flex-col ${
                    isSelected
                      ? "border-[#174F50] ring-2 ring-[#174F50] shadow-lg"
                      : "border-[#292522]/10 hover:border-[#174F50]/35 hover:shadow-xl"
                  }`}
                >
                  <div className="relative aspect-[4/4.2] w-full overflow-hidden bg-[#F6EBE0]">
                    <Image
                      src={recipient.image}
                      alt={`${recipient.title} — ${recipient.subtitle}`}
                      fill
                      sizes="(max-width: 640px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#292522]/30 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                    <span
                      aria-hidden="true"
                      className="absolute top-3 left-3 w-2.5 h-2.5 rounded-full ring-2 ring-white/90"
                      style={{ backgroundColor: recipient.accentColor }}
                    />
                  </div>

                  <div className="p-3.5 sm:p-4 flex items-center justify-between gap-2 bg-white flex-1">
                    <div className="min-w-0">
                      <h3 className="font-[family-name:var(--font-fraunces)] text-base sm:text-lg font-bold text-[#292522] leading-snug truncate">
                        {recipient.title}
                      </h3>
                      <p className="text-[11px] sm:text-xs text-[#5D544D] mt-0.5 line-clamp-1">
                        {recipient.subtitle}
                      </p>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-bold shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 ${
                        isSelected ? "text-[#F07862]" : "text-[#174F50]"
                      }`}
                    >
                      <span className="hidden sm:inline">Explore</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
