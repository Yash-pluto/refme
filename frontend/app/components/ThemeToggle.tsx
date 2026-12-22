"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "../../src/context/ThemeContext";
import { warmThemeTransition } from "../../src/lib/theme-transition";

export default function ThemeToggle({ className }: { className: string }) {
  const { darkMode, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      data-theme-toggle=""
      onPointerEnter={warmThemeTransition}
      onFocus={warmThemeTransition}
      onClick={(event) => toggleTheme(event.currentTarget)}
      aria-label={darkMode ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={darkMode}
      className={`group ${className}`}
    >
      <Moon
        size={14}
        aria-hidden="true"
        className="text-[#6f45d6] transition-transform duration-300 group-hover:-rotate-12 group-active:scale-90 dark:hidden"
      />
      <Sun
        size={14}
        aria-hidden="true"
        className="hidden text-[#C699FF] transition-transform duration-300 group-hover:-rotate-12 group-active:scale-90 dark:block"
      />
      <span className="dark:hidden">Dark</span>
      <span className="hidden dark:inline">Light</span>
    </button>
  );
}
