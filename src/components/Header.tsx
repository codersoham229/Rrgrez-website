"use client";

import React, { useEffect, useState } from "react";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";

/**
 * Retained export for Footer wordmark compatibility.
 * Header uses the dedicated text-only wordmark below with no graphic logo/icon.
 */
export function BrandLogo({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className="inline-flex flex-col leading-none">
      <span
        className={`font-[family-name:var(--font-fraunces)] text-xl font-bold tracking-tight whitespace-nowrap ${
          inverted ? "text-[#FFF8ED]" : "text-[#174F50]"
        }`}
      >
        Rangrez Gifts
      </span>
      <span
        className={`text-[10px] font-medium tracking-[0.14em] uppercase mt-1 whitespace-nowrap ${
          inverted ? "text-[#F2BD4B]" : "text-[#F07862]"
        }`}
      >
        Little Things. Big Smiles.
      </span>
    </span>
  );
}

export default function Header() {
  const {
    cartCount,
    wishlistCount,
    filters,
    isSearchOpen,
    setIsSearchOpen,
    setIsCartOpen,
    setIsWishlistOpen,
    setIsAccountOpen,
    applyFilterPreset,
    setFilter,
  } = useStore();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showPromoBar, setShowPromoBar] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleNavAllGifts = () => {
    setMobileMenuOpen(false);
    applyFilterPreset({
      category: "all",
      occasion: "all",
      recipient: "all",
      priceRange: "all",
      searchQuery: "",
    });
  };

  const handleNavHomeLifestyle = () => {
    setMobileMenuOpen(false);
    applyFilterPreset({ category: "home-decor" });
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const el = document.getElementById("catalog-section");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const navItems = [
    { label: "Home", onClick: () => scrollToSection("hero") },
    { label: "All Gifts", onClick: handleNavAllGifts },
    { label: "Occasions", onClick: () => scrollToSection("occasions") },
    { label: "Recipients", onClick: () => scrollToSection("recipients") },
    { label: "Home & Lifestyle", onClick: handleNavHomeLifestyle },
    { label: "Personalised Gifts", onClick: () => scrollToSection("personalised") },
    { label: "About", onClick: () => scrollToSection("about") },
  ];

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        isScrolled
          ? "bg-[#FFF8ED]/98 backdrop-blur-md shadow-md shadow-[#292522]/8 border-b border-[#292522]/12"
          : "bg-[#FFF8ED]/95 backdrop-blur-sm border-b border-[#292522]/10"
      }`}
    >
      {/* Slim Promotional Announcement Strip */}
      {showPromoBar && (
        <div className="bg-[#174F50] text-[#FFF8ED] text-[11px] sm:text-xs py-1.5 px-8 relative">
          <div className="max-w-7xl mx-auto flex items-center justify-center text-center">
            <p className="font-medium tracking-wide truncate">
              <span className="text-[#F2BD4B] font-semibold">Festive Dispatch:</span>{" "}
              Complimentary gift wrapping on orders above ₹999 ·{" "}
              <button
                type="button"
                onClick={() => applyFilterPreset({ priceRange: "under-499" })}
                className="underline decoration-[#F2BD4B]/80 underline-offset-2 hover:text-[#F2BD4B] transition-colors cursor-pointer"
              >
                Gifts Under ₹499
              </button>
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowPromoBar(false)}
            aria-label="Dismiss announcement"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#FFF8ED]/70 hover:text-[#FFF8ED] transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Main Header Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-15 sm:h-16 flex items-center justify-between gap-4">
        {/* Left: Mobile Menu Toggle + Clean Text Wordmark */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden p-1.5 -ml-1.5 rounded-lg text-[#292522] hover:bg-[#174F50]/8 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("hero");
            }}
            className="group inline-flex items-baseline gap-1.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#174F50] rounded"
          >
            <span className="font-[family-name:var(--font-fraunces)] text-xl sm:text-2xl font-bold tracking-tight text-[#174F50] whitespace-nowrap">
              Rangrez Gifts
            </span>
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full bg-[#F07862] mb-0.5 transition-transform duration-300 group-hover:scale-125"
            />
          </a>
        </div>

        {/* Center: Single-Line Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center justify-center gap-5 xl:gap-7"
        >
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={item.onClick}
              className="relative py-1 text-[13px] xl:text-sm font-medium text-[#292522] hover:text-[#174F50] whitespace-nowrap shrink-0 transition-colors cursor-pointer after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-[#F07862] after:transition-all after:duration-200 hover:after:w-full"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right: Subtle Utility Actions */}
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            aria-label="Search gifts"
            aria-expanded={isSearchOpen}
            className={`p-2 rounded-full transition-colors cursor-pointer ${
              isSearchOpen
                ? "bg-[#174F50] text-[#FFF8ED]"
                : "text-[#292522]/85 hover:text-[#174F50] hover:bg-[#174F50]/8"
            }`}
          >
            <Search className="w-[17px] h-[17px]" strokeWidth={1.85} />
          </button>

          <button
            type="button"
            onClick={() => setIsAccountOpen(true)}
            aria-label="Demo Account"
            className="hidden sm:inline-flex p-2 rounded-full text-[#292522]/85 hover:text-[#174F50] hover:bg-[#174F50]/8 transition-colors cursor-pointer"
          >
            <User className="w-[17px] h-[17px]" strokeWidth={1.85} />
          </button>

          <button
            type="button"
            onClick={() => setIsWishlistOpen(true)}
            aria-label={`Wishlist (${wishlistCount} saved items)`}
            className="relative p-2 rounded-full text-[#292522]/85 hover:text-[#F07862] hover:bg-[#F07862]/10 transition-colors cursor-pointer"
          >
            <Heart className="w-[17px] h-[17px]" strokeWidth={1.85} />
            {wishlistCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#F07862] text-[#FFF8ED] text-[10px] font-bold leading-none flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label={`Shopping bag (${cartCount} items)`}
            className="relative inline-flex items-center gap-1.5 pl-2.5 pr-2 py-1.5 rounded-full border border-[#174F50]/20 bg-[#174F50]/6 hover:bg-[#174F50] text-[#174F50] hover:text-[#FFF8ED] transition-colors cursor-pointer ml-0.5"
          >
            <ShoppingBag className="w-[16px] h-[16px]" strokeWidth={1.9} />
            <span className="min-w-[20px] h-[20px] px-1.5 rounded-full bg-[#174F50] text-[#FFF8ED] text-[11px] font-bold leading-none flex items-center justify-center tabular-nums">
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* Expandable Search Bar */}
      {isSearchOpen && (
        <div className="border-t border-[#292522]/10 bg-[#FFF8ED] py-3 px-4 sm:px-6 lg:px-8">
          <form
            onSubmit={handleSearchSubmit}
            className="max-w-3xl mx-auto flex flex-col sm:flex-row gap-2.5"
          >
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#5D544D] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={filters.searchQuery}
                onChange={(e) => setFilter("searchQuery", e.target.value)}
                placeholder="Search mugs, notebooks, hampers, cushions, earrings..."
                aria-label="Search Rangrez Gifts catalog"
                autoFocus
                className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-[#292522]/15 text-sm text-[#292522] placeholder:text-[#5D544D]/70 focus:outline-none focus:border-[#174F50] focus:ring-2 focus:ring-[#174F50]/15"
              />
            </div>
            <div className="flex items-center gap-2">
              <button
                type="submit"
                className="px-5 py-2.5 rounded-full bg-[#F07862] text-[#FFF8ED] text-sm font-semibold hover:bg-[#de6852] transition-colors cursor-pointer"
              >
                Find Gifts
              </button>
              <button
                type="button"
                onClick={() => setIsSearchOpen(false)}
                aria-label="Close search"
                className="p-2.5 rounded-full border border-[#292522]/15 text-[#292522] hover:bg-[#292522]/5 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </form>
          <div className="max-w-3xl mx-auto mt-2.5 flex flex-wrap items-center gap-1.5 text-xs">
            <span className="text-[#5D544D] mr-1">Popular:</span>
            {["Mug", "Hamper", "Notebook", "Tote", "Brass"].map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => applyFilterPreset({ searchQuery: term })}
                className="px-2.5 py-1 rounded-full bg-[#F6EBE0] hover:bg-[#F2BD4B]/35 text-[#292522] font-medium transition-colors cursor-pointer"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Compact Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden border-t border-[#292522]/10 bg-[#FFF8ED] px-4 py-4 space-y-1 shadow-lg"
        >
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={item.onClick}
              className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium text-[#292522] hover:bg-[#174F50]/8 hover:text-[#174F50] transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
          <div className="pt-3 mt-2 border-t border-[#292522]/10 flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setIsAccountOpen(true);
              }}
              className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#F6EBE0] text-sm font-medium text-[#292522]"
            >
              <User className="w-4 h-4" />
              Account
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setIsWishlistOpen(true);
              }}
              className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#F6EBE0] text-sm font-medium text-[#292522]"
            >
              <Heart className="w-4 h-4 text-[#F07862]" />
              Wishlist ({wishlistCount})
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
