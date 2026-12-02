"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, Gift, Sparkles, Star } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export default function HeroSection() {
  const { applyFilterPreset } = useStore();

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[#FFF8ED] pt-8 pb-14 sm:pt-12 sm:pb-20 border-b border-[#292522]/10"
    >
      {/* Subtle warm radial glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-[#F2BD4B]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 w-[360px] h-[360px] rounded-full bg-[#E9A5B5]/22 blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#174F50]/8 border border-[#174F50]/15 text-[#174F50] text-xs font-semibold tracking-wide">
              <Sparkles className="w-3.5 h-3.5 text-[#F07862]" aria-hidden="true" />
              <span>Indian-Inspired Gifting &amp; Lifestyle</span>
            </div>

            <h1 className="font-[family-name:var(--font-fraunces)] text-4xl sm:text-5xl xl:text-[56px] font-bold text-[#292522] leading-[1.08] tracking-tight">
              Gifts That Make{" "}
              <span className="relative inline-block text-[#174F50]">
                Every Moment
                <span
                  aria-hidden="true"
                  className="absolute left-0 -bottom-1 w-full h-2.5 bg-[#F2BD4B]/55 -z-10 rounded-full"
                />
              </span>{" "}
              Special.
            </h1>

            <p className="text-base sm:text-lg text-[#5D544D] max-w-xl leading-relaxed">
              Thoughtfully picked little surprises, colourful keepsakes and gifts
              for every kind of celebration.
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={() =>
                  applyFilterPreset({
                    category: "all",
                    occasion: "all",
                    recipient: "all",
                    priceRange: "all",
                  })
                }
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#174F50] text-[#FFF8ED] text-sm sm:text-base font-semibold hover:bg-[#113c3d] transition-all shadow-md shadow-[#174F50]/15 cursor-pointer"
              >
                Explore Gifts
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() =>
                  applyFilterPreset({
                    category: "all",
                    sortBy: "popular",
                  })
                }
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#F07862] text-[#FFF8ED] text-sm sm:text-base font-semibold hover:bg-[#de6751] transition-all shadow-md shadow-[#F07862]/20 cursor-pointer"
              >
                Shop Bestsellers
              </button>
            </div>

            {/* Compact Brand Highlights */}
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-[#292522]/10 max-w-lg">
              <div>
                <p className="text-sm font-bold text-[#174F50]">From ₹399</p>
                <p className="text-xs text-[#5D544D]">Thoughtful everyday picks</p>
              </div>
              <div>
                <p className="text-sm font-bold text-[#174F50]">Gift-Ready</p>
                <p className="text-xs text-[#5D544D]">Artful boxes &amp; notes</p>
              </div>
              <div>
                <p className="text-sm font-bold text-[#174F50]">100% Original</p>
                <p className="text-xs text-[#5D544D]">Vibrant Indian craft mood</p>
              </div>
            </div>
          </div>

          {/* Right Editorial Lifestyle Mosaic */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-xl">
              {/* Warm Mustard Offset Accent */}
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-3 translate-y-3 rounded-[30px] bg-[#F2BD4B]/45 border border-[#292522]/10"
              />

              {/* Multi-frame Lifestyle Bento */}
              <div className="relative rounded-[30px] bg-[#FFF8ED] p-3 border border-[#292522]/12 shadow-xl grid grid-cols-12 gap-3">
                {/* Large Lead Visual: Floral Porcelain & Teacup */}
                <div className="col-span-7 relative aspect-[4/4.6] overflow-hidden rounded-2xl bg-[#F6EBE0]">
                  <Image
                    src="/images/hero-main.jpg"
                    alt="Hand-painted floral porcelain cup and saucer gift piece"
                    fill
                    priority
                    sizes="(max-width: 1024px) 60vw, 30vw"
                    className="object-cover"
                  />
                  <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-[#FFF8ED]/92 text-[#292522] text-[11px] font-semibold shadow-sm">
                    Artisan Drinkware
                  </span>
                </div>

                {/* Stacked Right Tiles: Gift Box + Botanical Packaging */}
                <div className="col-span-5 flex flex-col gap-3">
                  <div className="relative flex-1 overflow-hidden rounded-2xl bg-[#F6EBE0]">
                    <Image
                      src="/images/products/prod-handcrafted-gift-box.jpg"
                      alt="Handcrafted floral keepsake gift box"
                      fill
                      priority
                      sizes="(max-width: 1024px) 40vw, 20vw"
                      className="object-cover"
                    />
                    <span className="absolute bottom-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#174F50]/90 text-[#FFF8ED] text-[10px] font-semibold">
                      Gift Boxes
                    </span>
                  </div>
                  <div className="relative flex-1 overflow-hidden rounded-2xl bg-[#F6EBE0]">
                    <Image
                      src="/images/gallery/gallery-1.jpg"
                      alt="Botanical leaf gift wrap and ribbon packaging"
                      fill
                      priority
                      sizes="(max-width: 1024px) 40vw, 20vw"
                      className="object-cover"
                    />
                    <span className="absolute bottom-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#F07862]/95 text-[#FFF8ED] text-[10px] font-semibold">
                      Studio Wrap
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating Curated Hamper Card */}
              <div className="hidden sm:flex items-center gap-3 absolute -bottom-5 -left-5 bg-[#FFF8ED] border border-[#292522]/12 rounded-2xl p-3.5 shadow-lg max-w-[245px]">
                <div className="w-10 h-10 rounded-xl bg-[#F07862]/15 text-[#F07862] flex items-center justify-center shrink-0">
                  <Gift className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#292522]">
                    Ready-to-Gift Hampers
                  </p>
                  <p className="text-[11px] text-[#5D544D]">
                    Handpicked boxes &amp; greeting cards
                  </p>
                </div>
              </div>

              {/* Floating Bestseller Pill */}
              <div className="hidden sm:flex items-center gap-2 absolute -top-3 right-4 bg-[#174F50] text-[#FFF8ED] rounded-full px-4 py-2 shadow-lg border border-[#FFF8ED]/20">
                <Star className="w-3.5 h-3.5 fill-[#F2BD4B] text-[#F2BD4B]" />
                <span className="text-xs font-semibold">4.9 ★ Loved by Gifters</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
