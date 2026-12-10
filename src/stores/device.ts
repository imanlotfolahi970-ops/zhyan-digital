"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface DeviceState {
  brandId: string | null;
  modelId: string | null;
  setBrand: (brandId: string | null) => void;
  setModel: (modelId: string | null) => void;
  clear: () => void;
}

/**
 * Device Compatibility state — survives navigation so the chosen
 * device keeps filtering the catalog everywhere.
 */
export const useDevice = create<DeviceState>()(
  persist(
    (set) => ({
      brandId: null,
      modelId: null,
      setBrand: (brandId) => set({ brandId, modelId: null }),
      setModel: (modelId) => set({ modelId }),
      clear: () => set({ brandId: null, modelId: null }),
    }),
    {
      name: "zhyan-device",
      version: 1,
      partialize: (s) => ({ brandId: s.brandId, modelId: s.modelId }),
    },
  ),
);
