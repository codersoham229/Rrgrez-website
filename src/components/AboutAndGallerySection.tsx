"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight, Camera, Heart, Palette, Sparkles } from "lucide-react";
import { GALLERY_POSTS } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

export default function AboutAndGallerySection() {
  const { applyFilterPreset } = useStore();

  return (
    <>
      {/* Section 13: About the Brand */}
      <section
        id="about"
        className="py-14 sm:py-20 bg-[#F6EBE0]/65 border-y border-[#292522]/10"
        aria-labelledby="about-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 relative">
              <div className="relative aspect-[4/3] w-full rounded-[28px] overflow-hidden border border-[#292522]/12 bg-[#FFF8ED] shadow-lg">
                <Image
                  src="/images/about-craft.jpg"
                  alt="Artisan craft table at Rangrez Gifts studio with ceramics, wrapping paper, and ribbons"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="hidden sm:flex items-center gap-3 absolute -bottom-4 right-6 bg-[#174F50] text-[#FFF8ED] px-4 py-3 rounded-2xl shadow-lg">
                <Palette className="w-5 h-5 text-[#F2BD4B]" />
                <div>
                  <p className="text-xs font-bold">Studio Rangrez</p>
                  <p className="text-[11px] text-[#FFF8ED]/80">
                    Colourful craft meets everyday joy
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F07862]">
                Our Story
              </p>
              <h2
                id="about-heading"
                className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-4xl font-bold text-[#292522] leading-tight"
              >
                Born from the Joy of Giving Colourful Little Surprises.
              </h2>
              <p className="text-sm sm:text-base text-[#5D544D] leading-relaxed">
                In Hindi, <em>Rangrez</em> means a dyer of vibrant colours. At
                Rangrez Gifts, we believe the best presents do not wait for
                grand occasions—they live in a sunny morning chai mug, a
                block-printed tote for weekend errands, or a keepsake box tied
                with a coral ribbon.
              </p>
              <p className="text-sm sm:text-base text-[#5D544D] leading-relaxed">
                Every piece in our studio blends playful Indian folk motifs with
                warm, functional design so your gifts feel personal, spirited,
                and made to be kept long after the celebration ends.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="rounded-2xl bg-[#FFF8ED] border border-[#292522]/10 p-4">
                  <Sparkles className="w-4 h-4 text-[#F07862] mb-2" />
                  <p className="text-xs font-bold text-[#292522]">
                    Thoughtful Details
                  </p>
                  <p className="text-[11px] text-[#5D544D] mt-0.5">
                    Keepsake packaging &amp; note cards
                  </p>
                </div>
                <div className="rounded-2xl bg-[#FFF8ED] border border-[#292522]/10 p-4">
                  <Palette className="w-4 h-4 text-[#174F50] mb-2" />
                  <p className="text-xs font-bold text-[#292522]">
                    Indian Palette
                  </p>
                  <p className="text-[11px] text-[#5D544D] mt-0.5">
                    Marigold, teal, coral &amp; lotus motifs
                  </p>
                </div>
                <div className="rounded-2xl bg-[#FFF8ED] border border-[#292522]/10 p-4">
                  <Heart className="w-4 h-4 text-[#E9A5B5] fill-[#E9A5B5] mb-2" />
                  <p className="text-xs font-bold text-[#292522]">
                    Built to Delight
                  </p>
                  <p className="text-[11px] text-[#5D544D] mt-0.5">
                    Little things that spark big smiles
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 14: Visual Inspiration / Instagram Gallery */}
      <section
        id="inspiration"
        className="py-14 sm:py-20 bg-[#FFF8ED]"
        aria-labelledby="inspiration-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#174F50] mb-2 inline-flex items-center gap-1.5">
                <Camera className="w-3.5 h-3.5 text-[#F07862]" />
                @rangrezgifts
              </p>
              <h2
                id="inspiration-heading"
                className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-4xl font-bold text-[#292522] tracking-tight"
              >
                Styled in Real Homes &amp; Gift Tables
              </h2>
            </div>
            <p className="text-sm text-[#5D544D] max-w-md">
              Packaging rituals, sunlit mug corners, and festive table styling
              from our community. Click any moment to shop the look.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {GALLERY_POSTS.map((post) => (
              <button
                key={post.id}
                type="button"
                onClick={() =>
                  applyFilterPreset({ category: post.linkedCategory })
                }
                className="group relative aspect-square rounded-3xl overflow-hidden border border-[#292522]/10 bg-[#F6EBE0] text-left cursor-pointer"
              >
                <Image
                  src={post.image}
                  alt={post.caption}
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#292522]/85 via-[#292522]/20 to-transparent opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4">
                  <span className="self-start px-2.5 py-1 rounded-full bg-[#F2BD4B] text-[#292522] text-[10px] font-bold uppercase tracking-wider">
                    {post.tag}
                  </span>
                  <div className="flex items-end justify-between gap-2 text-[#FFF8ED]">
                    <p className="text-xs font-medium leading-snug line-clamp-2">
                      {post.caption}
                    </p>
                    <ArrowUpRight className="w-4 h-4 shrink-0 text-[#F2BD4B]" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
