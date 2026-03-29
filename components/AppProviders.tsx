"use client";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  HomePageThemeProvider,
  useHomePageTheme,
} from "@/contexts/HomePageThemeContext";
import type { ReactNode } from "react";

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
      <ToastWithTheme>{children}</ToastWithTheme>
    </HomePageThemeProvider>
  );
}
