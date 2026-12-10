"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { useUi } from "@/stores/ui";

export function ToastHost() {
  const toast = useUi((s) => s.toast);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-24 z-[70] flex justify-center px-4 md:bottom-8">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast}
            initial={{ opacity: 0, y: 24, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 420, damping: 28 }}
            className="glass-strong flex items-center gap-2.5 rounded-2xl px-4 py-3 text-sm font-semibold shadow-card"
          >
            <CheckCircle2 className="h-5 w-5 text-success" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
