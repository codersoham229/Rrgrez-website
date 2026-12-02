"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Check, Info, Palette, ShoppingBag, Sparkles } from "lucide-react";
import {
  formatINR,
  PERSONALISED_TEMPLATES,
  PRODUCTS,
} from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

const ACCENT_THEMES = [
  { name: "Deep Teal", hex: "#174F50", text: "#FFF8ED" },
  { name: "Warm Coral", hex: "#F07862", text: "#FFF8ED" },
  { name: "Marigold Mustard", hex: "#F2BD4B", text: "#292522" },
  { name: "Blush Pink", hex: "#E9A5B5", text: "#292522" },
];

export default function PersonalisedSection() {
  const { addToCart } = useStore();
  const [selectedTemplateId, setSelectedTemplateId] = useState(
    PERSONALISED_TEMPLATES[0].id
  );
  const [customText, setCustomText] = useState(
    PERSONALISED_TEMPLATES[0].sampleText
  );
  const [selectedTheme, setSelectedTheme] = useState(ACCENT_THEMES[0]);

  const activeTemplate =
    PERSONALISED_TEMPLATES.find((t) => t.id === selectedTemplateId) ||
    PERSONALISED_TEMPLATES[0];

  const handleTemplateSelect = (templateId: string) => {
    setSelectedTemplateId(templateId);
    const tpl = PERSONALISED_TEMPLATES.find((t) => t.id === templateId);
    if (tpl) setCustomText(tpl.sampleText);
  };

  const handleAddPersonalisedToBag = () => {
    const linked =
      PRODUCTS.find((p) => p.id === activeTemplate.linkedProductId) ||
      PRODUCTS[0];
    addToCart(linked, {
      overrideName: `${activeTemplate.title} (Personalised Demo)`,
      overridePrice: activeTemplate.basePrice,
      customNote: customText.trim() || activeTemplate.sampleText,
      customTheme: selectedTheme.name,
    });
  };

  return (
    <section
      id="personalised"
      className="py-14 sm:py-20 bg-[#FFF8ED]"
      aria-labelledby="personalised-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-[32px] bg-[#174F50] text-[#FFF8ED] overflow-hidden border border-[#292522]/15 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Interactive Personalisation Studio */}
            <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 space-y-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F2BD4B] text-[#292522] text-xs font-bold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" />
                  Personalised Gifting
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF8ED]/12 text-[#FFF8ED] text-xs font-medium border border-[#FFF8ED]/20">
                  <Info className="w-3.5 h-3.5 text-[#F2BD4B]" />
                  Interactive Demo Feature
                </span>
              </div>

              <div>
                <h2
                  id="personalised-heading"
                  className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-4xl font-bold leading-tight"
                >
                  Make It Unmistakably Theirs.
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-[#FFF8ED]/85 max-w-xl leading-relaxed">
                  Preview custom names on ceramic mugs, foil-stamped journals,
                  keepsake gift boxes, photo frames, and wax-sealed message cards.
                </p>
              </div>

              {/* Template Selector Pills */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#F2BD4B] mb-2.5">
                  1. Choose Gift Format
                </p>
                <div className="flex flex-wrap gap-2">
                  {PERSONALISED_TEMPLATES.map((tpl) => {
                    const active = tpl.id === activeTemplate.id;
                    return (
                      <button
                        key={tpl.id}
                        type="button"
                        onClick={() => handleTemplateSelect(tpl.id)}
                        className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                          active
                            ? "bg-[#FFF8ED] text-[#174F50] shadow-sm"
                            : "bg-[#FFF8ED]/10 text-[#FFF8ED] hover:bg-[#FFF8ED]/20 border border-[#FFF8ED]/15"
                        }`}
                      >
                        {tpl.title}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Text Input & Colour Swatch */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="custom-gift-text"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#F2BD4B] mb-2"
                  >
                    2. Enter Name / Message
                  </label>
                  <input
                    id="custom-gift-text"
                    type="text"
                    maxLength={activeTemplate.maxChars}
                    value={customText}
                    onChange={(e) => setCustomText(e.target.value)}
                    placeholder={activeTemplate.placeholder}
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#FFF8ED] text-[#292522] text-sm font-medium placeholder:text-[#5D544D]/60 focus:outline-none focus:ring-2 focus:ring-[#F2BD4B]"
                  />
                  <p className="text-[11px] text-[#FFF8ED]/70 mt-1">
                    {customText.length}/{activeTemplate.maxChars} characters ·{" "}
                    {activeTemplate.subtitle}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#F2BD4B] mb-2 flex items-center gap-1.5">
                    <Palette className="w-3.5 h-3.5" />
                    3. Accent / Ribbon Shade
                  </p>
                  <div className="flex items-center gap-2.5 pt-1">
                    {ACCENT_THEMES.map((theme) => {
                      const active = theme.name === selectedTheme.name;
                      return (
                        <button
                          key={theme.name}
                          type="button"
                          onClick={() => setSelectedTheme(theme)}
                          aria-label={`Select ${theme.name} accent`}
                          title={theme.name}
                          className={`w-9 h-9 rounded-full flex items-center justify-center border-2 transition-transform cursor-pointer ${
                            active
                              ? "border-[#FFF8ED] scale-110 shadow-md"
                              : "border-transparent opacity-85 hover:opacity-100"
                          }`}
                          style={{ backgroundColor: theme.hex, color: theme.text }}
                        >
                          {active && <Check className="w-4 h-4" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Action + Clear Demo Disclaimer */}
              <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
                <button
                  type="button"
                  onClick={handleAddPersonalisedToBag}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#F07862] text-[#FFF8ED] text-sm font-bold hover:bg-[#e16751] transition-colors shadow-md cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Add Personalised Demo · {formatINR(activeTemplate.basePrice)}
                </button>
                <p className="text-xs text-[#FFF8ED]/75 leading-snug max-w-xs">
                  Demo notice: Live personalisation preview is simulated for
                  demonstration and does not submit a live print order.
                </p>
              </div>
            </div>

            {/* Right Live Preview & Craft Imagery */}
            <div className="lg:col-span-5 bg-[#FFF8ED] text-[#292522] p-6 sm:p-8 flex flex-col justify-between gap-5">
              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-[#292522]/10 bg-[#F6EBE0]">
                <Image
                  src="/images/personalised-studio.jpg"
                  alt="Personalised gifts including custom mugs, notebooks, keepsake boxes, frames, and message cards"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#292522]/80 text-[#FFF8ED] text-[11px] font-semibold">
                  Studio Preview Mockup
                </span>
              </div>

              {/* Live Typography Preview Card */}
              <div
                className="rounded-2xl p-6 border-2 border-dashed border-[#292522]/20 transition-colors duration-300 text-center space-y-2"
                style={{
                  backgroundColor: selectedTheme.hex,
                  color: selectedTheme.text,
                }}
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] opacity-80">
                  {activeTemplate.title} · {selectedTheme.name}
                </p>
                <p className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-3xl font-bold break-words">
                  {customText.trim() || activeTemplate.sampleText}
                </p>
                <p className="text-[11px] opacity-80">
                  Rangrez Gifts · Hand-finished Demo Preview
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
