"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type Theme = "dark" | "light";

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "dark",
  toggleTheme: () => {},
  setTheme: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("dark");
  const [mounted, setMounted] = useState(false);

  // Sync theme with DOM and localStorage
  const applyTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
    try {
      localStorage.setItem("hq-theme", newTheme);
    } catch {
      // ignore
    }
    const html = document.documentElement;
    html.classList.remove("dark", "light");
    html.classList.add(newTheme);
    html.setAttribute("data-theme", newTheme);
  };

  useEffect(() => {
    setMounted(true);
    let initialTheme: Theme = "dark";
    try {
      const saved = localStorage.getItem("hq-theme") as Theme | null;
      if (saved === "light" || saved === "dark") {
        initialTheme = saved;
      }
    } catch {
      initialTheme = "dark";
    }
    applyTheme(initialTheme);
  }, []);

  const toggleTheme = () => {
    applyTheme(theme === "dark" ? "light" : "dark");
  };

  const setTheme = (newTheme: Theme) => {
    applyTheme(newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
