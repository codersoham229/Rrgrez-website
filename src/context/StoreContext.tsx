"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type {
  CategoryId,
  OccasionId,
  PriceRangeId,
  Product,
  RecipientId,
  SortOption,
} from "@/data/catalog";

export interface CartItem {
  cartItemId: string;
  productId: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  customNote?: string;
  customTheme?: string;
}

export interface FilterState {
  category: CategoryId | "all";
  occasion: OccasionId | "all";
  recipient: RecipientId | "all";
  priceRange: PriceRangeId;
  searchQuery: string;
  sortBy: SortOption;
}

const DEFAULT_FILTERS: FilterState = {
  category: "all",
  occasion: "all",
  recipient: "all",
  priceRange: "all",
  searchQuery: "",
  sortBy: "popular",
};

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  filters: FilterState;
  cartCount: number;
  cartSubtotal: number;
  wishlistCount: number;
  isCartOpen: boolean;
  isWishlistOpen: boolean;
  isSearchOpen: boolean;
  isAccountOpen: boolean;
  quickViewProduct: Product | null;
  toastMessage: string | null;
  setIsCartOpen: (open: boolean) => void;
  setIsWishlistOpen: (open: boolean) => void;
  setIsSearchOpen: (open: boolean) => void;
  setIsAccountOpen: (open: boolean) => void;
  setQuickViewProduct: (product: Product | null) => void;
  addToCart: (
    product: Product,
    options?: {
      quantity?: number;
      customNote?: string;
      customTheme?: string;
      overridePrice?: number;
      overrideName?: string;
    }
  ) => void;
  removeFromCart: (cartItemId: string) => void;
  updateCartQuantity: (cartItemId: string, delta: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string, productName?: string) => void;
  isWishlisted: (productId: string) => boolean;
  setFilter: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
  applyFilterPreset: (
    preset: Partial<FilterState>,
    options?: { scrollToCatalog?: boolean; replace?: boolean }
  ) => void;
  resetFilters: () => void;
  showToast: (msg: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_STORAGE_KEY = "rangrez_demo_cart_v1";
const WISHLIST_STORAGE_KEY = "rangrez_demo_wishlist_v1";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      try {
        const savedCart = localStorage.getItem(CART_STORAGE_KEY);
        const savedWishlist = localStorage.getItem(WISHLIST_STORAGE_KEY);
        if (savedCart) setCart(JSON.parse(savedCart));
        if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
      } catch {
        // Ignore storage read errors in restricted contexts
      } finally {
        setHydrated(true);
      }
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage write errors
    }
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage write errors
    }
  }, [wishlist, hydrated]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 2600);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  const addToCart = useCallback(
    (
      product: Product,
      options?: {
        quantity?: number;
        customNote?: string;
        customTheme?: string;
        overridePrice?: number;
        overrideName?: string;
      }
    ) => {
      const qty = options?.quantity ?? 1;
      const customNote = options?.customNote?.trim() || undefined;
      const customTheme = options?.customTheme || undefined;
      const finalName = options?.overrideName || product.name;
      const finalPrice = options?.overridePrice ?? product.price;
      const cartItemId = customNote
        ? `${product.id}::${customNote}::${customTheme || "default"}`
        : product.id;

      setCart((prev) => {
        const existing = prev.find((item) => item.cartItemId === cartItemId);
        if (existing) {
          return prev.map((item) =>
            item.cartItemId === cartItemId
              ? { ...item, quantity: item.quantity + qty }
              : item
          );
        }
        return [
          ...prev,
          {
            cartItemId,
            productId: product.id,
            name: finalName,
            price: finalPrice,
            image: product.image,
            quantity: qty,
            customNote,
            customTheme,
          },
        ];
      });

      showToast(`Added "${finalName}" to your bag`);
    },
    [showToast]
  );

  const removeFromCart = useCallback((cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  }, []);

  const updateCartQuantity = useCallback((cartItemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartItemId === cartItemId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (productId: string, productName?: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          showToast(
            productName
              ? `Removed "${productName}" from wishlist`
              : "Removed from wishlist"
          );
          return prev.filter((id) => id !== productId);
        }
        showToast(
          productName
            ? `Saved "${productName}" to wishlist`
            : "Saved to wishlist"
        );
        return [...prev, productId];
      });
    },
    [showToast]
  );

  const isWishlisted = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  const setFilter = useCallback(
    <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
      setFilters((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const applyFilterPreset = useCallback(
    (
      preset: Partial<FilterState>,
      options?: { scrollToCatalog?: boolean; replace?: boolean }
    ) => {
      const replace = options?.replace ?? true;
      setFilters((prev) => ({
        ...(replace ? DEFAULT_FILTERS : prev),
        ...preset,
      }));
      if (options?.scrollToCatalog !== false) {
        requestAnimationFrame(() => {
          const el = document.getElementById("catalog-section");
          if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        });
      }
    },
    []
  );

  const resetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((acc, item) => acc + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((acc, item) => acc + item.price * item.quantity, 0),
    [cart]
  );

  const wishlistCount = wishlist.length;

  const value: StoreContextValue = {
    cart,
    wishlist,
    filters,
    cartCount,
    cartSubtotal,
    wishlistCount,
    isCartOpen,
    isWishlistOpen,
    isSearchOpen,
    isAccountOpen,
    quickViewProduct,
    toastMessage,
    setIsCartOpen,
    setIsWishlistOpen,
    setIsSearchOpen,
    setIsAccountOpen,
    setQuickViewProduct,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    toggleWishlist,
    isWishlisted,
    setFilter,
    applyFilterPreset,
    resetFilters,
    showToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}
