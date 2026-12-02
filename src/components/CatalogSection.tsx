"use client";

import React, { useMemo } from "react";
import { RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";
import {
  CATEGORIES,
  OCCASIONS,
  PRODUCTS,
  RECIPIENTS,
  type PriceRangeId,
  type SortOption,
} from "@/data/catalog";
import { useStore } from "@/context/StoreContext";
import ProductCard from "@/components/ProductCard";

const PRICE_RANGES: { id: PriceRangeId; label: string }[] = [
  { id: "all", label: "All Prices" },
  { id: "under-499", label: "Under ₹499" },
  { id: "under-999", label: "Under ₹999" },
  { id: "1000-plus", label: "₹1,000 & Above" },
];

export default function CatalogSection() {
  const { filters, setFilter, resetFilters } = useStore();

  const filteredProducts = useMemo(() => {
    const q = filters.searchQuery.trim().toLowerCase();

    const matched = PRODUCTS.filter((p) => {
      if (filters.category !== "all") {
        const matchesPrimary = p.category === filters.category;
        const matchesSecondary =
          p.secondaryCategories?.includes(filters.category) ?? false;
        if (!matchesPrimary && !matchesSecondary) return false;
      }

      if (filters.occasion !== "all") {
        if (!p.occasions.includes(filters.occasion)) return false;
      }

      if (filters.recipient !== "all") {
        if (!p.recipients.includes(filters.recipient)) return false;
      }

      if (filters.priceRange === "under-499" && p.price > 499) return false;
      if (filters.priceRange === "under-999" && p.price > 999) return false;
      if (filters.priceRange === "1000-plus" && p.price < 1000) return false;

      if (q) {
        const searchable = `${p.name} ${p.tagline} ${p.description} ${p.category}`.toLowerCase();
        if (!searchable.includes(q)) return false;
      }

      return true;
    });

    const sorted = [...matched];
    switch (filters.sortBy) {
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        sorted.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));
        break;
      case "popular":
      default:
        sorted.sort((a, b) => b.popularity - a.popularity);
        break;
    }
    return sorted;
  }, [filters]);

  const hasActiveFilters =
    filters.category !== "all" ||
    filters.occasion !== "all" ||
    filters.recipient !== "all" ||
    filters.priceRange !== "all" ||
    filters.searchQuery.trim() !== "";

  return (
    <section
      id="catalog-section"
      className="py-14 sm:py-20 bg-[#FFF8ED]"
      aria-labelledby="catalog-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading + Product Count */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F07862] mb-2">
              Handpicked Treasures
            </p>
            <h2
              id="catalog-heading"
              className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-4xl font-bold text-[#292522] tracking-tight"
            >
              Featured Gifts &amp; Keepsakes
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span
              aria-live="polite"
              className="px-3.5 py-1.5 rounded-full bg-[#174F50]/8 text-[#174F50] text-xs font-bold"
            >
              Showing {filteredProducts.length} of {PRODUCTS.length} gifts
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#F07862]/40 text-[#F07862] text-xs font-semibold hover:bg-[#F07862] hover:text-[#FFF8ED] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="rounded-3xl bg-[#F6EBE0]/80 border border-[#292522]/10 p-4 sm:p-6 mb-8 space-y-4">
          {/* Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#5D544D] shrink-0 mr-1">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#174F50]" />
              Category:
            </span>
            <button
              type="button"
              onClick={() => setFilter("category", "all")}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold shrink-0 transition-colors cursor-pointer ${
                filters.category === "all"
                  ? "bg-[#174F50] text-[#FFF8ED]"
                  : "bg-white text-[#292522] border border-[#292522]/10 hover:border-[#174F50]/40"
              }`}
            >
              All Gifts
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setFilter("category", cat.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold shrink-0 transition-colors cursor-pointer ${
                  filters.category === cat.id
                    ? "bg-[#174F50] text-[#FFF8ED]"
                    : "bg-white text-[#292522] border border-[#292522]/10 hover:border-[#174F50]/40"
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>

          {/* Search + Occasion + Recipient + Price + Sort */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-[#5D544D] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={filters.searchQuery}
                onChange={(e) => setFilter("searchQuery", e.target.value)}
                placeholder="Search gifts..."
                aria-label="Filter gifts by keyword"
                className="w-full pl-9 pr-8 py-2.5 rounded-2xl bg-white border border-[#292522]/12 text-xs sm:text-sm text-[#292522] placeholder:text-[#5D544D]/70 focus:outline-none focus:border-[#174F50]"
              />
              {filters.searchQuery && (
                <button
                  type="button"
                  onClick={() => setFilter("searchQuery", "")}
                  aria-label="Clear search query"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#5D544D] hover:text-[#292522] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Occasion Filter */}
            <select
              value={filters.occasion}
              onChange={(e) =>
                setFilter("occasion", e.target.value as typeof filters.occasion)
              }
              aria-label="Filter by occasion"
              className="px-3.5 py-2.5 rounded-2xl bg-white border border-[#292522]/12 text-xs sm:text-sm text-[#292522] focus:outline-none focus:border-[#174F50] cursor-pointer"
            >
              <option value="all">All Occasions</option>
              {OCCASIONS.map((occ) => (
                <option key={occ.id} value={occ.id}>
                  {occ.title}
                </option>
              ))}
            </select>

            {/* Recipient Filter */}
            <select
              value={filters.recipient}
              onChange={(e) =>
                setFilter(
                  "recipient",
                  e.target.value as typeof filters.recipient
                )
              }
              aria-label="Filter by recipient"
              className="px-3.5 py-2.5 rounded-2xl bg-white border border-[#292522]/12 text-xs sm:text-sm text-[#292522] focus:outline-none focus:border-[#174F50] cursor-pointer"
            >
              <option value="all">All Recipients</option>
              {RECIPIENTS.map((rec) => (
                <option key={rec.id} value={rec.id}>
                  {rec.title}
                </option>
              ))}
            </select>

            {/* Price Range Filter */}
            <select
              value={filters.priceRange}
              onChange={(e) =>
                setFilter("priceRange", e.target.value as PriceRangeId)
              }
              aria-label="Filter by price range"
              className="px-3.5 py-2.5 rounded-2xl bg-white border border-[#292522]/12 text-xs sm:text-sm text-[#292522] focus:outline-none focus:border-[#174F50] cursor-pointer"
            >
              {PRICE_RANGES.map((range) => (
                <option key={range.id} value={range.id}>
                  {range.label}
                </option>
              ))}
            </select>

            {/* Sort Filter */}
            <select
              value={filters.sortBy}
              onChange={(e) => setFilter("sortBy", e.target.value as SortOption)}
              aria-label="Sort products"
              className="px-3.5 py-2.5 rounded-2xl bg-white border border-[#292522]/12 text-xs sm:text-sm font-medium text-[#174F50] focus:outline-none focus:border-[#174F50] cursor-pointer"
            >
              <option value="popular">Sort: Popularity</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="newest">Sort: New Arrivals</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl bg-[#F6EBE0]/60 border border-[#292522]/10 py-14 px-6 text-center max-w-xl mx-auto">
            <p className="font-[family-name:var(--font-fraunces)] text-2xl font-bold text-[#292522]">
              No matching gifts found
            </p>
            <p className="text-sm text-[#5D544D] mt-2">
              Try clearing one of your filters or exploring all categories to
              discover colourful finds.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 px-6 py-2.5 rounded-full bg-[#174F50] text-[#FFF8ED] text-sm font-semibold hover:bg-[#F07862] transition-colors cursor-pointer"
            >
              View All Gifts
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
