"use client";

import { useEffect } from "react";

/** Keeps <html> in light mode (the reference store is light-only). */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("dark");
    root.style.colorScheme = "light";
  }, []);

  return <>{children}</>;
}

/** Runs before hydration to prevent a flash of the wrong theme. */
export const themeScript = `
(function () {
  try {
    var root = document.documentElement;
    root.classList.remove("dark");
    root.style.colorScheme = "light";
  } catch (e) {}
})();
`;
