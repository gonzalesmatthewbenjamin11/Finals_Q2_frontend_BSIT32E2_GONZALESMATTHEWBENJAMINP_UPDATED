import { useEffect, useState, type ReactNode } from "react";
import { STORAGE_KEY, THEMES, ThemeContext } from "./theme-context";
import type { Theme } from "../types/theme";

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    const savedTheme = localStorage.getItem(STORAGE_KEY) as Theme | null;
    return savedTheme && THEMES.includes(savedTheme) ? savedTheme : "sunrise";
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themes: THEMES }}>
      <div className={`app-shell theme-${theme}`}>{children}</div>
    </ThemeContext.Provider>
  );
}
