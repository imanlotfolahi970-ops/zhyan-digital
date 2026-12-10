"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartLine, CategorySlug } from "@/types";

export interface AddToCartInput {
  id: string;
  slug: string;
  title: string;
  price: number;
  originalPrice?: number;
  image?: string;
  category: CategorySlug;
  maxQty?: number;
}

interface CartState {
  lines: CartLine[];
  isOpen: boolean;
  lastAddedId: string | null;
  add: (item: AddToCartInput, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
  open: () => void;
  close: () => void;
  toggle: () => void;
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],
      isOpen: false,
      lastAddedId: null,

      add: (item, qty = 1) => {
        const maxQty = item.maxQty ?? 10;
        const existing = get().lines.find((l) => l.id === item.id);
        const lines = existing
          ? get().lines.map((l) =>
              l.id === item.id ? { ...l, qty: Math.min(maxQty, l.qty + qty) } : l,
            )
          : [
              ...get().lines,
              {
                id: item.id,
                slug: item.slug,
                title: item.title,
                price: item.price,
                originalPrice: item.originalPrice,
                image: item.image,
                category: item.category,
                qty: Math.min(maxQty, qty),
                maxQty,
              },
            ];
        set({ lines, lastAddedId: item.id });
      },

      setQty: (id, qty) =>
        set({
          lines: get()
            .lines.map((l) =>
              l.id === id
                ? { ...l, qty: Math.max(0, Math.min(l.maxQty, qty)) }
                : l,
            )
            .filter((l) => l.qty > 0),
        }),

      remove: (id) => set({ lines: get().lines.filter((l) => l.id !== id) }),
      clear: () => set({ lines: [], lastAddedId: null }),
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      toggle: () => set({ isOpen: !get().isOpen }),
    }),
    {
      name: "zhyan-cart",
      version: 1,
      partialize: (state) => ({ lines: state.lines }),
    },
  ),
);

export const useCartCount = () =>
  useCart((s) => s.lines.reduce((n, l) => n + l.qty, 0));

export const useCartSubtotal = () =>
  useCart((s) => s.lines.reduce((sum, l) => sum + l.price * l.qty, 0));
