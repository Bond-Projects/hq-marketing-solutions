"use client";

import { useTheme } from "@/context/ThemeContext";

export default function ThemeToggleFloat() {
  const { theme, toggleTheme } = useTheme();

  return (
    <aside
      aria-label="Theme Switcher"
      className="fixed bottom-6 right-6 z-50 transition-all duration-300"
    >
      <button
        onClick={toggleTheme}
        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-surface-container/90 border border-outline-variant/50 text-on-surface shadow-xl backdrop-blur-xl hover:bg-surface-container-high hover:scale-105 active:scale-95 transition-all cursor-pointer group"
      >
        <span
          className={`material-symbols-outlined text-[20px] transition-transform duration-300 group-hover:rotate-45 ${
            theme === "dark" ? "text-amber-300" : "text-amber-500"
          }`}
        >
          {theme === "dark" ? "light_mode" : "dark_mode"}
        </span>
        <span className="text-xs font-semibold tracking-wide capitalize">
          {theme === "dark" ? "Light Mode" : "Dark Mode"}
        </span>
      </button>
    </aside>
  );
}
