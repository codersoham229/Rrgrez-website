"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  CheckCircle2,
  Gift,
  Heart,
  Info,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Trash2,
  User,
  X,
} from "lucide-react";
import { formatINR, PRODUCTS } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

const FREE_WRAP_THRESHOLD = 999;

export default function StoreDrawers() {
  const {
    cart,
    wishlist,
    cartCount,
    cartSubtotal,
    isCartOpen,
    isWishlistOpen,
    isAccountOpen,
    quickViewProduct,
    toastMessage,
    setIsCartOpen,
    setIsWishlistOpen,
    setIsAccountOpen,
    setQuickViewProduct,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    toggleWishlist,
    isWishlisted,
  } = useStore();

  const [demoOrderPlaced, setDemoOrderPlaced] = useState(false);

  const wishlistedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));
  const amountToFreeWrap = Math.max(0, FREE_WRAP_THRESHOLD - cartSubtotal);
  const progressPct = Math.min(100, (cartSubtotal / FREE_WRAP_THRESHOLD) * 100);

  return (
    <>
      {/* Subtle Live Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-full bg-[#292522] text-[#FFF8ED] text-xs sm:text-sm font-medium shadow-xl border border-[#F2BD4B]/40 flex items-center gap-2 max-w-[90vw]"
        >
          <Sparkles className="w-4 h-4 text-[#F2BD4B] shrink-0" />
          <span className="truncate">{toastMessage}</span>
        </div>
      )}

      {/* Slide-over Shopping Cart Drawer */}
      {isCartOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#292522]/45 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping Bag"
        >
          <div
            className="fixed inset-0"
            onClick={() => {
              setIsCartOpen(false);
              setDemoOrderPlaced(false);
            }}
          />
          <div className="relative w-full max-w-md bg-[#FFF8ED] h-full shadow-2xl border-l border-[#292522]/10 flex flex-col z-10">
            {/* Cart Header */}
            <div className="px-6 py-5 border-b border-[#292522]/10 flex items-center justify-between bg-white">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#174F50]" />
                <h2 className="font-[family-name:var(--font-fraunces)] text-xl font-bold text-[#292522]">
                  Your Gift Bag ({cartCount})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  setIsCartOpen(false);
                  setDemoOrderPlaced(false);
                }}
                aria-label="Close shopping bag"
                className="p-2 rounded-full hover:bg-[#292522]/8 text-[#292522] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free Gift Wrap Progress */}
            <div className="px-6 py-3.5 bg-[#F6EBE0] border-b border-[#292522]/10">
              <p className="text-xs font-medium text-[#292522] mb-2 flex items-center gap-1.5">
                <Gift className="w-3.5 h-3.5 text-[#F07862]" />
                {amountToFreeWrap === 0 ? (
                  <span>
                    You unlocked <strong>complimentary signature gift wrap</strong>!
                  </span>
                ) : (
                  <span>
                    Add <strong>{formatINR(amountToFreeWrap)}</strong> more for
                    free gift wrap
                  </span>
                )}
              </p>
              <div className="w-full h-1.5 rounded-full bg-[#292522]/10 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#174F50] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            {/* Cart Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4 rangrez-scroll">
              {demoOrderPlaced ? (
                <div className="rounded-3xl bg-white border border-[#174F50]/20 p-6 text-center space-y-3 my-6">
                  <CheckCircle2 className="w-12 h-12 text-[#174F50] mx-auto" />
                  <h3 className="font-[family-name:var(--font-fraunces)] text-2xl font-bold text-[#292522]">
                    Demo Order Previewed!
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5D544D] leading-relaxed">
                    Checkout is running in <strong>Demo Mode</strong>—no real
                    payment was processed and no payment gateway is connected.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setDemoOrderPlaced(false);
                      setIsCartOpen(false);
                    }}
                    className="mt-2 px-6 py-2.5 rounded-full bg-[#174F50] text-[#FFF8ED] text-xs font-bold cursor-pointer"
                  >
                    Continue Browsing
                  </button>
                </div>
              ) : cart.length === 0 ? (
                <div className="text-center py-14 space-y-3">
                  <div className="w-14 h-14 rounded-2xl bg-[#F6EBE0] text-[#174F50] flex items-center justify-center mx-auto">
                    <ShoppingBag className="w-6 h-6" />
                  </div>
                  <p className="font-[family-name:var(--font-fraunces)] text-xl font-bold text-[#292522]">
                    Your bag is empty
                  </p>
                  <p className="text-xs text-[#5D544D] max-w-xs mx-auto">
                    Explore our colourful mugs, notebooks, and hampers to start
                    curating a thoughtful gift.
                  </p>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.cartItemId}
                    className="flex gap-3.5 p-3.5 rounded-2xl bg-white border border-[#292522]/10"
                  >
                    <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-[#F6EBE0] shrink-0">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="text-sm font-bold text-[#292522] leading-snug">
                            {item.name}
                          </h3>
                          {item.customNote && (
                            <p className="text-[11px] text-[#174F50] bg-[#174F50]/8 rounded-md px-2 py-0.5 mt-1 inline-block">
                              Note: &ldquo;{item.customNote}&rdquo;
                              {item.customTheme ? ` · ${item.customTheme}` : ""}
                            </p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.cartItemId)}
                          aria-label={`Remove ${item.name} from bag`}
                          className="p-1 text-[#5D544D] hover:text-[#F07862] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between mt-2">
                        <div className="inline-flex items-center rounded-full border border-[#292522]/15 bg-[#FFF8ED]">
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQuantity(item.cartItemId, -1)
                            }
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="p-1.5 text-[#292522] hover:text-[#F07862] cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2.5 text-xs font-bold text-[#292522]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQuantity(item.cartItemId, 1)
                            }
                            aria-label={`Increase quantity of ${item.name}`}
                            className="p-1.5 text-[#292522] hover:text-[#174F50] cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="text-sm font-bold text-[#174F50]">
                          {formatINR(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Cart Footer */}
            {cart.length > 0 && !demoOrderPlaced && (
              <div className="p-6 bg-white border-t border-[#292522]/10 space-y-3.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#5D544D]">Subtotal</span>
                  <span className="text-lg font-bold text-[#174F50]">
                    {formatINR(cartSubtotal)}
                  </span>
                </div>
                <div className="rounded-xl bg-[#FFF8ED] border border-[#292522]/10 px-3 py-2 flex items-start gap-2 text-[11px] text-[#5D544D]">
                  <Info className="w-3.5 h-3.5 text-[#174F50] shrink-0 mt-0.5" />
                  <span>
                    <strong>Demo Checkout:</strong> Payments are disabled in
                    this showcase demo.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    clearCart();
                    setDemoOrderPlaced(true);
                  }}
                  className="w-full py-3.5 rounded-full bg-[#F07862] hover:bg-[#df6751] text-[#FFF8ED] text-sm font-bold transition-colors shadow-md cursor-pointer"
                >
                  Proceed to Demo Checkout · {formatINR(cartSubtotal)}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Slide-over Wishlist Drawer */}
      {isWishlistOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#292522]/45 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Saved Wishlist"
        >
          <div
            className="fixed inset-0"
            onClick={() => setIsWishlistOpen(false)}
          />
          <div className="relative w-full max-w-md bg-[#FFF8ED] h-full shadow-2xl border-l border-[#292522]/10 flex flex-col z-10">
            <div className="px-6 py-5 border-b border-[#292522]/10 flex items-center justify-between bg-white">
              <div className="flex items-center gap-2.5">
                <Heart className="w-5 h-5 text-[#F07862] fill-[#F07862]" />
                <h2 className="font-[family-name:var(--font-fraunces)] text-xl font-bold text-[#292522]">
                  Wishlist ({wishlistedProducts.length})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsWishlistOpen(false)}
                aria-label="Close wishlist"
                className="p-2 rounded-full hover:bg-[#292522]/8 text-[#292522] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-3.5 rangrez-scroll">
              {wishlistedProducts.length === 0 ? (
                <div className="text-center py-14 space-y-3">
                  <div className="w-14 h-14 rounded-2xl bg-[#F6EBE0] text-[#F07862] flex items-center justify-center mx-auto">
                    <Heart className="w-6 h-6" />
                  </div>
                  <p className="font-[family-name:var(--font-fraunces)] text-xl font-bold text-[#292522]">
                    No saved gifts yet
                  </p>
                  <p className="text-xs text-[#5D544D] max-w-xs mx-auto">
                    Tap the heart icon on any product card to bookmark favourites
                    for upcoming birthdays or celebrations.
                  </p>
                </div>
              ) : (
                wishlistedProducts.map((product) => (
                  <div
                    key={product.id}
                    className="flex gap-3.5 p-3.5 rounded-2xl bg-white border border-[#292522]/10"
                  >
                    <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-[#F6EBE0] shrink-0">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="text-sm font-bold text-[#292522]">
                            {product.name}
                          </h3>
                          <p className="text-xs font-bold text-[#174F50] mt-0.5">
                            {formatINR(product.price)}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            toggleWishlist(product.id, product.name)
                          }
                          aria-label={`Remove ${product.name} from wishlist`}
                          className="p-1 text-[#5D544D] hover:text-[#F07862] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          addToCart(product);
                          setIsWishlistOpen(false);
                          setIsCartOpen(true);
                        }}
                        className="mt-2 self-start px-3.5 py-1.5 rounded-full bg-[#174F50] text-[#FFF8ED] text-xs font-semibold hover:bg-[#F07862] transition-colors cursor-pointer"
                      >
                        Move to Bag
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Quick View Modal */}
      {quickViewProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#292522]/50 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={quickViewProduct.name}
        >
          <div
            className="fixed inset-0"
            onClick={() => setQuickViewProduct(null)}
          />
          <div className="relative w-full max-w-2xl rounded-3xl bg-[#FFF8ED] border border-[#292522]/15 shadow-2xl overflow-hidden z-10 grid grid-cols-1 md:grid-cols-2">
            <button
              type="button"
              onClick={() => setQuickViewProduct(null)}
              aria-label="Close product preview"
              className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full bg-white/90 text-[#292522] flex items-center justify-center shadow-sm hover:bg-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="relative aspect-square md:aspect-auto md:min-h-[340px] bg-[#F6EBE0]">
              <Image
                src={quickViewProduct.image}
                alt={quickViewProduct.name}
                fill
                sizes="(max-width: 768px) 100vw, 350px"
                className="object-cover"
              />
            </div>

            <div className="p-6 sm:p-7 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                {quickViewProduct.badge && (
                  <span className="inline-block px-2.5 py-1 rounded-full bg-[#F2BD4B] text-[#292522] text-[11px] font-bold">
                    {quickViewProduct.badge}
                  </span>
                )}
                <h3 className="font-[family-name:var(--font-fraunces)] text-2xl font-bold text-[#292522]">
                  {quickViewProduct.name}
                </h3>
                <div className="flex items-baseline gap-2.5">
                  <span className="text-xl font-bold text-[#174F50]">
                    {formatINR(quickViewProduct.price)}
                  </span>
                  {quickViewProduct.originalPrice && (
                    <span className="text-sm text-[#5D544D] line-through">
                      {formatINR(quickViewProduct.originalPrice)}
                    </span>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-[#5D544D] leading-relaxed">
                  {quickViewProduct.description}
                </p>
                <ul className="space-y-1 pt-1">
                  {quickViewProduct.details.map((d) => (
                    <li
                      key={d}
                      className="text-xs text-[#292522] flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#F07862]" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center gap-2.5 pt-3 border-t border-[#292522]/10">
                <button
                  type="button"
                  onClick={() => {
                    addToCart(quickViewProduct);
                    setQuickViewProduct(null);
                  }}
                  className="flex-1 py-3 rounded-full bg-[#174F50] hover:bg-[#F07862] text-[#FFF8ED] text-sm font-bold transition-colors cursor-pointer"
                >
                  Add to Bag
                </button>
                <button
                  type="button"
                  onClick={() =>
                    toggleWishlist(quickViewProduct.id, quickViewProduct.name)
                  }
                  aria-label="Toggle wishlist"
                  className={`p-3 rounded-full border transition-colors cursor-pointer ${
                    isWishlisted(quickViewProduct.id)
                      ? "bg-[#F07862] border-[#F07862] text-[#FFF8ED]"
                      : "bg-white border-[#292522]/15 text-[#292522]"
                  }`}
                >
                  <Heart
                    className={`w-4 h-4 ${
                      isWishlisted(quickViewProduct.id) ? "fill-current" : ""
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Demo Account Modal */}
      {isAccountOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#292522]/45 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Demo Account"
        >
          <div
            className="fixed inset-0"
            onClick={() => setIsAccountOpen(false)}
          />
          <div className="relative w-full max-w-md rounded-3xl bg-[#FFF8ED] border border-[#292522]/15 shadow-2xl p-6 sm:p-7 z-10 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-2xl bg-[#174F50] text-[#FFF8ED] flex items-center justify-center">
                  <User className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="font-[family-name:var(--font-fraunces)] text-xl font-bold text-[#292522]">
                    Guest Gifter Account
                  </h3>
                  <p className="text-xs text-[#5D544D]">
                    Rangrez Gifts Demo Profile
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsAccountOpen(false)}
                aria-label="Close account modal"
                className="p-2 rounded-full hover:bg-[#292522]/8 text-[#292522] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="rounded-2xl bg-white border border-[#292522]/10 p-4 space-y-2 text-xs text-[#5D544D]">
              <p className="text-[#292522] font-semibold">
                Wishlist &amp; Bag are saved in your browser
              </p>
              <p>
                Authentication and order history are intentionally disabled in
                this standalone storefront concept project for Smritora.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsAccountOpen(false)}
              className="w-full py-2.5 rounded-full bg-[#174F50] text-[#FFF8ED] text-xs font-bold cursor-pointer"
            >
              Back to Shopping
            </button>
          </div>
        </div>
      )}
    </>
  );
}
