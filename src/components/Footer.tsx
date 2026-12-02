"use client";

import React, { useState } from "react";
import { Camera, Check, Mail, MapPin, Phone, Send } from "lucide-react";
import { CATEGORIES } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";
import { BrandLogo } from "@/components/Header";

export default function Footer() {
  const { applyFilterPreset, showToast } = useStore();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
    showToast("Subscribed to Rangrez Gifts newsletter (Demo)");
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <footer className="bg-[#174F50] text-[#FFF8ED] mt-auto">
      {/* Decorative subtle top scallop */}
      <div className="h-1.5 bg-gradient-to-r from-[#F07862] via-[#F2BD4B] to-[#E9A5B5]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo inverted />
            <p className="text-xs sm:text-sm text-[#FFF8ED]/80 leading-relaxed max-w-sm">
              Colourful Indian-inspired gifts, keepsakes, mugs, stationery, and
              ready-to-celebrate hampers crafted to brighten everyday moments.
            </p>
            <div className="space-y-1.5 text-xs text-[#FFF8ED]/80">
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#F2BD4B]" />
                Studio 14, Indiranagar, Bengaluru 560038
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#F2BD4B]" />
                hello@rangrezgifts.demo
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#F2BD4B]" />
                +91 80 4123 9800 (Demo Support)
              </p>
            </div>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href="#inspiration"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("inspiration");
                }}
                aria-label="Rangrez Gifts Instagram Gallery"
                className="w-9 h-9 rounded-full bg-[#FFF8ED]/10 hover:bg-[#F2BD4B] hover:text-[#292522] flex items-center justify-center transition-colors"
              >
                <Camera className="w-4 h-4" />
              </a>
              <a
                href="#about"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("about");
                }}
                aria-label="Contact Rangrez Gifts"
                className="w-9 h-9 rounded-full bg-[#FFF8ED]/10 hover:bg-[#F2BD4B] hover:text-[#292522] flex items-center justify-center transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Shop Categories */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#F2BD4B] mb-3.5">
              Shop Categories
            </h3>
            <ul className="grid grid-cols-1 gap-2 text-xs sm:text-sm text-[#FFF8ED]/85">
              {CATEGORIES.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => applyFilterPreset({ category: cat.id })}
                    className="hover:text-[#F2BD4B] transition-colors cursor-pointer text-left"
                  >
                    {cat.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Support & Brand */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#F2BD4B] mb-3.5">
              Explore &amp; Support
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-[#FFF8ED]/85">
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo("about")}
                  className="hover:text-[#F2BD4B] transition-colors cursor-pointer"
                >
                  About Rangrez
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo("personalised")}
                  className="hover:text-[#F2BD4B] transition-colors cursor-pointer"
                >
                  Personalised Studio
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo("collections")}
                  className="hover:text-[#F2BD4B] transition-colors cursor-pointer"
                >
                  Gift Collections
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    showToast("Shipping & gift-wrap policy: Free wrap over ₹999 (Demo)")
                  }
                  className="hover:text-[#F2BD4B] transition-colors cursor-pointer"
                >
                  Shipping &amp; Gift Wrap
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    showToast("Returns & care: 7-day easy replacement policy (Demo)")
                  }
                  className="hover:text-[#F2BD4B] transition-colors cursor-pointer"
                >
                  Returns &amp; Care
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter Subscription UI */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#F2BD4B]">
              Get Happy Mail
            </h3>
            <p className="text-xs text-[#FFF8ED]/80 leading-relaxed">
              Join for festive drops, limited-edition artist mugs, and gifting
              inspiration.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  aria-label="Email address for newsletter"
                  className="flex-1 min-w-0 px-3.5 py-2.5 rounded-full bg-[#FFF8ED]/12 border border-[#FFF8ED]/20 text-xs text-[#FFF8ED] placeholder:text-[#FFF8ED]/55 focus:outline-none focus:border-[#F2BD4B]"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="px-4 py-2.5 rounded-full bg-[#F07862] hover:bg-[#de6852] text-[#FFF8ED] text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
                >
                  {subscribed ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <Send className="w-3.5 h-3.5" />
                  )}
                  Join
                </button>
              </div>
              {subscribed && (
                <p className="text-[11px] text-[#F2BD4B]">
                  Welcome to Rangrez Happy Mail! (Demo preview)
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Legal & Agency Credit Bar */}
        <div className="mt-10 pt-6 border-t border-[#FFF8ED]/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#FFF8ED]/75">
          <p>© 2026 Rangrez Gifts. All rights reserved.</p>
          <p className="font-medium text-[#F2BD4B]">
            Concept Project by Smritora
          </p>
        </div>
      </div>
    </footer>
  );
}
