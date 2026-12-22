"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { playThemeTransition } from "../lib/theme-transition";

interface ThemeContextValue {
  darkMode: boolean;
  toggleTheme: (control?: HTMLElement) => void;
  mounted: boolean;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [darkMode, setDarkMode] = useState(false);
  const [mounted, setMounted] = useState(false);
  const transitionPending = useRef(false);

  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setDarkMode(isDark);
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return; 

    const root = document.documentElement;
    const body = document.body;

    if (darkMode) {
      root.classList.add("dark");
      body.classList.add("dark");
      window.localStorage.setItem("refme-theme", "dark");
    } else {
      root.classList.remove("dark");
      body.classList.remove("dark");
      window.localStorage.setItem("refme-theme", "light");
    }
  }, [darkMode, mounted]);

  const toggleTheme = useCallback((control?: HTMLElement) => {
    const root = document.documentElement;
    if (transitionPending.current || root.hasAttribute("data-sweep") || root.hasAttribute("data-sweep-active")) return;

    const nextDarkMode = !darkMode;
    const targetControl = control ?? document.querySelector<HTMLElement>("[data-theme-toggle]");
    const updateTheme = () => {
      flushSync(() => {
        root.classList.toggle("dark", nextDarkMode);
        document.body.classList.toggle("dark", nextDarkMode);
        setDarkMode(nextDarkMode);
      });
      const finishTransitions = new ResizeObserver(() => {
        finishTransitions.disconnect();
        if (typeof CSSTransition === "undefined") return;
        for (const animation of document.getAnimations()) {
          if (animation instanceof CSSTransition) animation.finish();
        }
      });
      finishTransitions.observe(root);
      transitionPending.current = false;
    };

    if (!targetControl || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      updateTheme();
      return;
    }

    transitionPending.current = true;
    void playThemeTransition(targetControl, nextDarkMode ? "dark" : "light", updateTheme).then((played) => {
      if (!played && !root.hasAttribute("data-sweep") && !root.hasAttribute("data-sweep-active")) updateTheme();
    }).catch((error: unknown) => {
      transitionPending.current = false;
      console.error("Liquid theme transition failed; applying the theme directly.", error);
      updateTheme();
    });
  }, [darkMode]);

  const value = useMemo(
    () => ({
      darkMode,
      toggleTheme,
      mounted,
    }),
    [darkMode, mounted, toggleTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }
  return context;
}