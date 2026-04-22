import { createContext } from "react";
import type { Theme } from "../types/theme";

export type ThemeContextValue = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  themes: Theme[];
};

export const STORAGE_KEY = "finals_q2_theme";
export const THEMES: Theme[] = ["sunrise", "tide", "midnight"];
export const ThemeContext = createContext<ThemeContextValue | undefined>(
  undefined,
);
