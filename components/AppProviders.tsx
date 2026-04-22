"use client";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  HomePageThemeProvider,
  useHomePageTheme,
} from "@/contexts/HomePageThemeContext";
import AuthSessionBootstrap from "@/components/AuthSessionBootstrap";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

function HusniThemeRoot({ children }: { children: ReactNode }) {
  const theme = useHomePageTheme();
  const isDark = theme?.isDark ?? false;
  return (
    <div
      className={cn(
        "husni-home-root min-h-screen bg-background text-foreground",
        isDark && "dark"
      )}
    >
      {children}
    </div>
  );
}

function ToastWithTheme({ children }: { children: ReactNode }) {
  const theme = useHomePageTheme();
  return (
    <>
      {children}
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme={theme?.isDark ? "dark" : "light"}
      />
    </>
  );
}

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <HomePageThemeProvider>
      <HusniThemeRoot>
        <AuthSessionBootstrap />
        <ToastWithTheme>{children}</ToastWithTheme>
      </HusniThemeRoot>
    </HomePageThemeProvider>
  );
}
