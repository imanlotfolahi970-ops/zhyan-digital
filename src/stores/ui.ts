"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Theme = "light" | "dark";

interface UiState {
  theme: Theme;
  searchOpen: boolean;
  filterSheetOpen: boolean;
  mobileMenuOpen: boolean;
  toast: string | null;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  setSearchOpen: (open: boolean) => void;
  setFilterSheetOpen: (open: boolean) => void;
  setMobileMenuOpen: (open: boolean) => void;
  showToast: (message: string) => void;
  clearToast: () => void;
}

let toastTimer: ReturnType<typeof setTimeout> | undefined;

export const useUi = create<UiState>()(
  persist(
    (set, get) => ({
      theme: "light",
      searchOpen: false,
      filterSheetOpen: false,
      mobileMenuOpen: false,
      toast: null,

      setTheme: (theme) => set({ theme }),
      toggleTheme: () => set({ theme: get().theme === "dark" ? "light" : "dark" }),
      setSearchOpen: (searchOpen) => set({ searchOpen }),
      setFilterSheetOpen: (filterSheetOpen) => set({ filterSheetOpen }),
      setMobileMenuOpen: (mobileMenuOpen) => set({ mobileMenuOpen }),

      showToast: (message) => {
        set({ toast: message });
        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(() => set({ toast: null }), 2600);
      },
      clearToast: () => set({ toast: null }),
    }),
    {
      name: "zhyan-ui",
      version: 1,
      partialize: (s) => ({ theme: s.theme }),
    },
  ),
);
