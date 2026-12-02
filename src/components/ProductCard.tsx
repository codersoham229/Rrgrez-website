"use client";

import React from "react";
import Image from "next/image";
import { Heart, Plus, Sparkles, Star } from "lucide-react";
import {
  formatINR,
  getDiscountPercent,
  type Product,
} from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart, toggleWishlist, isWishlisted, setQuickViewProduct } =
    useStore();

  const saved = isWishlisted(product.id);
  const discount = getDiscountPercent(product.price, product.originalPrice);

  const badgeStyle =
    product.badge === "Bestseller"
      ? "bg-[#F2BD4B] text-[#292522]"
      : product.badge === "New Arrival"
      ? "bg-[#174F50] text-[#FFF8ED]"
      : product.badge === "Festive Pick"
      ? "bg-[#F07862] text-[#FFF8ED]"
      : "bg-[#E9A5B5] text-[#292522]";

  return (
    <article className="group flex flex-col rounded-3xl bg-white border border-[#292522]/10 overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-[#292522]/6 hover:-translate-y-0.5">
      {/* Product Image Area */}
      <div className="relative aspect-[4/3] w-full bg-[#F6EBE0] overflow-hidden">
        <button
          type="button"
          onClick={() => setQuickViewProduct(product)}
          aria-label={`View details for ${product.name}`}
          className="block w-full h-full cursor-pointer"
        >
          <Image
            src={product.image}
            alt={`${product.name} — ${product.tagline}`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className={`object-cover transition-transform duration-500 group-hover:scale-105 ${product.imageClass || ""}`}
          />
        </button>

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5 pointer-events-none">
          {product.badge && (
            <span
              className={`px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wide shadow-sm ${badgeStyle}`}
            >
              {product.badge}
            </span>
          )}
          {product.isPersonalizable && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#FFF8ED]/95 text-[#174F50] border border-[#174F50]/15 shadow-sm">
              <Sparkles className="w-3 h-3 text-[#F07862]" />
              Customisable
            </span>
          )}
        </div>

        {/* Wishlist Toggle Button */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id, product.name)}
          aria-label={
            saved
              ? `Remove ${product.name} from wishlist`
              : `Save ${product.name} to wishlist`
          }
          aria-pressed={saved}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all shadow-sm cursor-pointer ${
            saved
              ? "bg-[#F07862] text-[#FFF8ED]"
              : "bg-[#FFF8ED]/90 text-[#292522] hover:bg-white hover:text-[#F07862]"
          }`}
        >
          <Heart className={`w-4 h-4 ${saved ? "fill-current" : ""}`} />
        </button>
      </div>

      {/* Product Details */}
      <div className="flex-1 p-4 sm:p-5 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="inline-flex items-center gap-1 text-xs font-medium text-[#5D544D]">
              <Star className="w-3.5 h-3.5 fill-[#F2BD4B] text-[#F2BD4B]" />
              <span className="font-semibold text-[#292522]">
                {product.rating.toFixed(1)}
              </span>
              <span>({product.reviewsCount})</span>
            </span>
            {discount && (
              <span className="text-[11px] font-bold text-[#F07862] bg-[#F07862]/10 px-2 py-0.5 rounded-full">
                {discount}% OFF
              </span>
            )}
          </div>

          <h3 className="font-[family-name:var(--font-fraunces)] text-lg font-bold text-[#292522] leading-snug">
            <button
              type="button"
              onClick={() => setQuickViewProduct(product)}
              className="text-left hover:text-[#174F50] transition-colors cursor-pointer"
            >
              {product.name}
            </button>
          </h3>
          <p className="text-xs text-[#5D544D] mt-1 line-clamp-2 leading-relaxed">
            {product.tagline}
          </p>
        </div>

        <div className="pt-3 border-t border-[#292522]/8 flex items-center justify-between gap-3">
          <div className="flex items-baseline gap-2">
            <span className="text-base sm:text-lg font-bold text-[#174F50]">
              {formatINR(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-[#5D544D] line-through">
                {formatINR(product.originalPrice)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => addToCart(product)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#174F50] text-[#FFF8ED] text-xs font-semibold hover:bg-[#F07862] transition-colors cursor-pointer shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}
