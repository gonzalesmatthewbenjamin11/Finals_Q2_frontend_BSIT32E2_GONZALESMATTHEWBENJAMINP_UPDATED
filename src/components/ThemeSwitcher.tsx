import { useTheme } from "../hooks/useTheme";
import type { Theme } from "../types/theme";

const THEME_LABELS: Record<Theme, string> = {
  sunrise: "Sunrise",
  tide: "Tide",
  midnight: "Midnight",
};

export function ThemeSwitcher() {
  const { theme, setTheme, themes } = useTheme();

  return (
    <div className="theme-switcher">
      <span className="theme-switcher-label">Theme</span>
      {themes.map((themeOption) => (
        <button
          key={themeOption}
          type="button"
          className={
            themeOption === theme ? "theme-button active" : "theme-button"
          }
          onClick={() => setTheme(themeOption)}
        >
          {THEME_LABELS[themeOption]}
        </button>
      ))}
    </div>
  );
}
