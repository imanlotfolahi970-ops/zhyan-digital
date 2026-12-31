"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useReducer,
  type ReactNode,
} from "react";
import type { CartItem, Product } from "@/types";

const STORAGE_KEY = "zhyan-cart-items";

interface CartState {
  items: CartItem[];
}

type CartAction =
  | { type: "HYDRATE"; items: CartItem[] }
  | { type: "ADD"; product: Product; color: string; quantity: number }
  | { type: "REMOVE"; productId: string; color: string }
  | { type: "UPDATE_QTY"; productId: string; color: string; quantity: number }
  | { type: "CLEAR" };

const initialState: CartState = { items: [] };

/** Stock ceiling: Product.stockCount when present; no upper bound when stock data is missing (min stays 1). */
function maxQuantityFor(product: Product): number {
  const stock = product.stockCount;
  if (!Number.isFinite(stock)) return Number.MAX_SAFE_INTEGER;
  return stock > 0 ? stock : 1;
}

function clampQuantity(quantity: number, maxQty: number): number {
  const q = Number.isFinite(quantity) ? Math.round(quantity) : 1;
  return Math.min(Math.max(q, 1), Math.max(maxQty, 1));
}

/** Incoming amount for an existing line: 0..max (never negative, never below 1 in total). */
function clampDelta(quantity: number, maxQty: number): number {
  const q = Number.isFinite(quantity) ? Math.round(quantity) : 0;
  return Math.min(Math.max(q, 0), Math.max(maxQty, 1));
}

function sameLine(item: CartItem, productId: string, color: string): boolean {
  return item.productId === productId && item.color === color;
}

export function reducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "HYDRATE":
      return { items: action.items };

    case "ADD": {
      const { product, color, quantity } = action;
      const maxQty = maxQuantityFor(product);
      const delta = clampDelta(quantity, maxQty);
      const index = state.items.findIndex((i) => sameLine(i, product.id, color));

      if (index === -1) {
        const item: CartItem = {
          productId: product.id,
          title: product.title,
          color,
          colorHex: product.colors?.find((c) => c.title === color)?.hex,
          price: product.price,
          originalPrice: product.originalPrice,
          quantity: clampQuantity(quantity, maxQty),
          image: product.images[0],
          maxQty,
        };
        return { items: [...state.items, item] };
      }

      const items = state.items.slice();
      const existing = items[index];
      items[index] = {
        ...existing,
        title: product.title,
        price: product.price,
        originalPrice: product.originalPrice,
        image: product.images[0] ?? existing.image,
        colorHex: product.colors?.find((c) => c.title === color)?.hex ?? existing.colorHex,
        maxQty,
        quantity: clampQuantity(existing.quantity + delta, maxQty),
      };
      return { items };
    }

    case "REMOVE":
      return {
        items: state.items.filter((i) => !sameLine(i, action.productId, action.color)),
      };

    case "UPDATE_QTY":
      return {
        items: state.items.map((i) =>
          sameLine(i, action.productId, action.color)
            ? { ...i, quantity: clampQuantity(action.quantity, i.maxQty) }
            : i,
        ),
      };

    case "CLEAR":
      return initialState;

    default:
      return state;
  }
}

function sanitizeItem(value: unknown): CartItem | null {
  if (typeof value !== "object" || value === null) return null;
  const raw = value as Partial<CartItem>;

  if (typeof raw.productId !== "string" || typeof raw.title !== "string") return null;

  const maxQty =
    typeof raw.maxQty === "number" && Number.isFinite(raw.maxQty) && raw.maxQty >= 1
      ? Math.round(raw.maxQty)
      : 1;
  const quantity =
    typeof raw.quantity === "number" && Number.isFinite(raw.quantity)
      ? clampQuantity(raw.quantity, maxQty)
      : 1;
  const price =
    typeof raw.price === "number" && Number.isFinite(raw.price) ? raw.price : 0;

  return {
    productId: raw.productId,
    title: raw.title,
    color: typeof raw.color === "string" ? raw.color : "",
    colorHex: typeof raw.colorHex === "string" ? raw.colorHex : undefined,
    price,
    originalPrice:
      typeof raw.originalPrice === "number" && Number.isFinite(raw.originalPrice)
        ? raw.originalPrice
        : undefined,
    quantity,
    image: typeof raw.image === "string" ? raw.image : undefined,
    maxQty,
  };
}

export function readStoredItems(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map(sanitizeItem).filter((i): i is CartItem => i !== null);
  } catch {
    return [];
  }
}

interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  isLoaded: boolean;
  isOpen: boolean;
  open: () => void;
  close: () => void;
  addItem: (product: Product, color: string, quantity?: number) => void;
  removeItem: (productId: string, color: string) => void;
  updateQuantity: (productId: string, color: string, quantity: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [hydrated, setHydrated] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    dispatch({ type: "HYDRATE", items: readStoredItems() });
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
    } catch {
      /* storage unavailable (private mode / quota) — cart still works in memory */
    }
  }, [state.items, hydrated]);

  const addItem = useCallback((product: Product, color: string, quantity = 1) => {
    dispatch({ type: "ADD", product, color, quantity });
  }, []);

  const removeItem = useCallback((productId: string, color: string) => {
    dispatch({ type: "REMOVE", productId, color });
  }, []);

  const updateQuantity = useCallback(
    (productId: string, color: string, quantity: number) => {
      dispatch({ type: "UPDATE_QTY", productId, color, quantity });
    },
    [],
  );

  const clearCart = useCallback(() => dispatch({ type: "CLEAR" }), []);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo<CartContextValue>(() => {
    const items = state.items;
    return {
      items,
      totalItems: items.reduce((n, i) => n + i.quantity, 0),
      subtotal: items.reduce((sum, i) => sum + i.price * i.quantity, 0),
      isLoaded: hydrated,
      isOpen,
      open,
      close,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
    };
  }, [
    state.items,
    hydrated,
    isOpen,
    open,
    close,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
  ]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCartContext(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCartContext must be used within <CartProvider>");
  return ctx;
}
