"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

const STORAGE_KEY = "husni-home-dark";

type HomePageThemeValue = {
  isDark: boolean;
  setIsDark: (value: boolean) => void;
  toggle: () => void;
};

const HomePageThemeContext = createContext<HomePageThemeValue | null>(null);

export function HomePageThemeProvider({ children }: { children: ReactNode }) {
  const [isDark, setIsDark] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      setIsDark(localStorage.getItem(STORAGE_KEY) === "1");
    } catch {
      // ignore
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, isDark ? "1" : "0");
    } catch {
      // ignore
    }
  }, [isDark, hydrated]);

  const toggle = useCallback(() => {
    setIsDark((d) => !d);
  }, []);

  return (
    <HomePageThemeContext.Provider value={{ isDark, setIsDark, toggle }}>
      {children}
    </HomePageThemeContext.Provider>
  );
}

export function useHomePageTheme() {
  return useContext(HomePageThemeContext);
}
