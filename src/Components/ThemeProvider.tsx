"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  ACCENT_PRESETS,
  DEFAULT_ACCENT,
  DEFAULT_THEME_MODE,
  type AccentId,
  type ThemeMode,
} from "@/lib/theme";

interface ThemeContextValue {
  accent: AccentId;
  mode: ThemeMode;
  setAccent: (accent: AccentId) => void;
  toggleMode: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  accent: DEFAULT_ACCENT,
  mode: DEFAULT_THEME_MODE,
  setAccent: () => {},
  toggleMode: () => {},
});

export function useSiteTheme() {
  return useContext(ThemeContext);
}

const VALID_ACCENTS = new Set<string>(ACCENT_PRESETS.map((a) => a.id));

function applyDomAccent(accent: AccentId) {
  if (typeof document === "undefined") return;
  document.documentElement.dataset.accent = accent;
}

function applyDomMode(mode: ThemeMode) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.dataset.theme = mode;
  root.style.colorScheme = mode;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [accent, setAccentState] = useState<AccentId>(DEFAULT_ACCENT);
  const [mode, setModeState] = useState<ThemeMode>(DEFAULT_THEME_MODE);

  useEffect(() => {
    try {
      const savedAccent = localStorage.getItem("td-accent");
      const savedMode = localStorage.getItem("td-theme");
      const resolvedAccent =
        savedAccent && VALID_ACCENTS.has(savedAccent)
          ? (savedAccent as AccentId)
          : (document.documentElement.dataset.accent as AccentId) ||
            DEFAULT_ACCENT;
      const resolvedMode: ThemeMode =
        savedMode === "light" || savedMode === "dark"
          ? savedMode
          : document.documentElement.dataset.theme === "light"
            ? "light"
            : DEFAULT_THEME_MODE;

      setAccentState(resolvedAccent);
      setModeState(resolvedMode);
      applyDomAccent(resolvedAccent);
      applyDomMode(resolvedMode);
    } catch {
      applyDomAccent(DEFAULT_ACCENT);
      applyDomMode(DEFAULT_THEME_MODE);
    }
  }, []);

  const setAccent = useCallback((nextAccent: AccentId) => {
    setAccentState(nextAccent);
    applyDomAccent(nextAccent);
    try {
      localStorage.setItem("td-accent", nextAccent);
    } catch {}
  }, []);

  const toggleMode = useCallback(() => {
    setModeState((prev) => {
      const next: ThemeMode = prev === "dark" ? "light" : "dark";
      applyDomMode(next);
      try {
        localStorage.setItem("td-theme", next);
      } catch {}
      return next;
    });
  }, []);

  return (
    <ThemeContext.Provider value={{ accent, mode, setAccent, toggleMode }}>
      {children}
    </ThemeContext.Provider>
  );
}
