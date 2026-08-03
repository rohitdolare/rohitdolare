"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from "react";
import {
  applyTheme,
  getStoredTheme,
  persistTheme,
  resolveTheme,
  THEME_EVENT,
  toggleTheme as toggleThemeValue,
  type Theme,
} from "@/lib/theme";

type ThemeContextValue = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

function readDomTheme(): Theme {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.classList.contains("light") ? "light" : "dark";
}

function subscribeTheme(onStoreChange: () => void) {
  const onEvent = () => onStoreChange();
  window.addEventListener(THEME_EVENT, onEvent);
  const mo = new MutationObserver(onStoreChange);
  mo.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => {
    window.removeEventListener(THEME_EVENT, onEvent);
    mo.disconnect();
  };
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore<Theme>(
    subscribeTheme,
    readDomTheme,
    () => "dark",
  );

  useEffect(() => {
    applyTheme(resolveTheme());

    const onStorage = (e: StorageEvent) => {
      if (e.key !== "rd-theme") return;
      applyTheme(resolveTheme());
    };

    const mq = window.matchMedia("(prefers-color-scheme: light)");
    const onSystem = () => {
      if (getStoredTheme()) return;
      applyTheme(resolveTheme());
    };

    window.addEventListener("storage", onStorage);
    mq.addEventListener("change", onSystem);

    return () => {
      window.removeEventListener("storage", onStorage);
      mq.removeEventListener("change", onSystem);
    };
  }, []);

  const setTheme = useCallback((next: Theme) => {
    persistTheme(next);
  }, []);

  const toggleTheme = useCallback(() => {
    toggleThemeValue(readDomTheme());
  }, []);

  const value = useMemo(
    () => ({ theme, setTheme, toggleTheme }),
    [theme, setTheme, toggleTheme],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return ctx;
}
