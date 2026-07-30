"use client";

import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { createPortal } from "react-dom";
import {
  User as UserIcon,
  ChevronDown,
  ChevronLeft,
  Menu,
  X,
  LayoutDashboard,
  BadgeCheck,
  Moon,
  Sun,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { CartIcon } from "@/components/cart";
import { useHomePageTheme } from "@/contexts/HomePageThemeContext";
import { cn } from "@/lib/utils";
import { getUser, logout, User } from "@/server-actions/auth";
import AnnouncementBar from "@/components/AnnouncementBar";

const NAV_LINKS = [
  { label: "الرئيسية", href: "/", scrollTo: "" as string },
  { label: "المواد", href: "/all-courses", scrollTo: "" as string },
  {
    label: "من نحن",
    href: "/#features-section",
    scrollTo: "features-section",
  },
];

const NAV_LINK_CLASS =
  "text-sm font-medium text-gray-700 transition-colors duration-200 hover:text-[#873B6F] dark:text-zinc-200 dark:hover:text-[#d4a5cf]";
const NAV_LINK_MOBILE_CLASS =
  "text-2xl font-medium text-white transition-opacity duration-150 hover:opacity-75";

export default function Navbar() {
  const pathname = usePathname();
  const homeTheme = useHomePageTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, right: 0 });
  const profileButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const userData = await getUser();
        setUser(userData);
      } catch {
        // not logged in
      } finally {
        setIsLoading(false);
      }
    };
    fetchUser();
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isProfileOpen &&
        profileButtonRef.current &&
        !profileButtonRef.current.contains(event.target as Node) &&
        !(event.target as Element).closest('[data-profile-dropdown]')
      ) {
        setIsProfileOpen(false);
      }
    };
    if (isProfileOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [isProfileOpen]);

  const handleScrollToSection = (sectionId: string) => {
    if (!sectionId) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setIsMenuOpen(false);
  };

  const handleLogout = async () => {
    try {
      await logout();
      setUser(null);
      setIsProfileOpen(false);
    } catch {
      // ignore
    }
  };

  const handleProfileClick = () => {
    if (profileButtonRef.current) {
      const rect = profileButtonRef.current.getBoundingClientRect();
      setDropdownPosition({
        top: rect.bottom + window.scrollY + 8,
        right: window.innerWidth - rect.right,
      });
      setIsProfileOpen(!isProfileOpen);
    }
  };

  const getDashboardUrl = (role: string) => {
    switch (role) {
      case "STUDENT": return "/student/dashboard";
      case "TEACHER": return "/teacher/dashboard";
      case "ADMIN":
      case "SUPER_ADMIN": return "/admin/dashboard";
      default: return "/";
    }
  };

  const isHomePage = pathname === "/";
  const isThemeDark = Boolean(homeTheme?.isDark);

  return (
    <>
      <div className="fixed left-0 right-0 top-0 z-50 flex flex-col">
        <AnnouncementBar />
        <nav
          className="bg-white shadow-[0_1px_12px_rgba(0,0,0,0.08)] dark:border-b dark:border-white/10 dark:bg-zinc-950/95 dark:shadow-[0_1px_20px_rgba(0,0,0,0.45)]"
          dir="rtl"
        >
        <div className="mx-auto max-w-7xl px-6 pt-0 pb-0 -mb-2 lg:px-16 lg:pt-1 lg:pb-0 lg:mb-0">
          <div className="flex items-center justify-between">

            {/* ── Right: Logo ── */}
            <Link href="/" className="flex shrink-0 items-center transition-transform duration-200 hover:scale-105">
              <Image
                src="/logo new 2.png"
                alt="منصة حسني"
                width={115}
                height={115}
                className="object-contain"
                priority
              />
            </Link>

            {/* ── Center: Nav links (desktop) ── */}
            <div className="hidden items-center gap-8 lg:flex">
              {NAV_LINKS.map((link) =>
                link.scrollTo ? (
                  <a
                    key={link.label}
                    href={link.href}
                    className={NAV_LINK_CLASS}
                    onClick={(e) => {
                      if (isHomePage) {
                        e.preventDefault();
                        handleScrollToSection(link.scrollTo);
                      }
                    }}
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link key={link.label} href={link.href} className={NAV_LINK_CLASS}>
                    {link.label}
                  </Link>
                ),
              )}

              {/* الضمان الذهبي — with badge icon */}
              <a
                href="/#guarantee-section"
                className="flex items-center gap-1.5 text-sm font-medium text-[#873B6F] transition-opacity duration-200 hover:opacity-80 dark:text-[#d4a5cf]"
                onClick={(e) => {
                  if (isHomePage) {
                    e.preventDefault();
                    handleScrollToSection("guarantee-section");
                  }
                }}
              >
                <BadgeCheck className="size-4 text-[#FDA04A]" />
                الضمان الذهبي
              </a>
            </div>

            {/* ── Left: Auth / user actions (desktop) ── */}
            <div className="hidden items-center gap-3 lg:flex">
              {homeTheme && (
                <button
                  type="button"
                  onClick={homeTheme.toggle}
                  className="flex size-9 items-center justify-center rounded-full border border-gray-200 text-gray-700 transition-colors hover:border-[#873B6F]/40 hover:text-[#873B6F] dark:border-zinc-600 dark:text-zinc-200 dark:hover:border-[#d4a5cf]/50 dark:hover:text-[#d4a5cf]"
                  aria-label={homeTheme.isDark ? "الوضع الفاتح" : "الوضع الداكن"}
                >
                  {homeTheme.isDark ? (
                    <Sun className="size-[1.15rem]" />
                  ) : (
                    <Moon className="size-[1.15rem]" />
                  )}
                </button>
              )}
              {isLoading ? null : user ? (
                <>
                  {/* Cart for students */}
                  {user.role === "STUDENT" && <CartIcon />}

                  {/* Dashboard button */}
                  <Link
                    href={getDashboardUrl(user.role)}
                    className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-white transition-colors duration-200 hover:opacity-90"
                    style={{ backgroundColor: "#873B6F" }}
                  >
                    <LayoutDashboard className="size-4" />
                    لوحة التحكم
                  </Link>

                  {/* Profile dropdown trigger */}
                  <button
                    ref={profileButtonRef}
                    onClick={handleProfileClick}
                    className="flex items-center gap-2 rounded-full border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition-all duration-200 hover:border-gray-300 hover:shadow-md dark:border-zinc-600 dark:bg-zinc-900/80 dark:text-zinc-100 dark:hover:border-zinc-500"
                  >
                    <UserIcon className="size-4 text-[#FDA04A]" />
                    <span>{user.name}</span>
                    <ChevronDown className="size-3.5" />
                  </button>
                </>
              ) : (
                <>
                  {/* تسجيل الدخول */}
                  <Link
                    href="/login"
                    className="rounded-full px-5 py-2 text-sm font-medium text-white transition-colors duration-200 hover:opacity-90"
                    style={{ backgroundColor: "#873B6F" }}
                  >
                    تسجيل الدخول
                  </Link>

                  {/* انضم الآن */}
                  <motion.a
                    href="/signup"
                    whileHover={{ scale: 1.05, backgroundColor: "#e88c3a" }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ duration: 0.15 }}
                    className="rounded-full px-5 py-2 text-sm font-medium text-white"
                    style={{ backgroundColor: "#FDA04A" }}
                  >
                    انضم الآن
                  </motion.a>
                </>
              )}

              {/* Mobile hamburger */}
            </div>

            {/* Mobile: cart icon + hamburger */}
            <div className="flex items-center gap-2 lg:hidden">
              {homeTheme && (
                <button
                  type="button"
                  onClick={homeTheme.toggle}
                  className="flex size-9 items-center justify-center rounded-full border border-gray-200 text-gray-700 dark:border-zinc-600 dark:text-zinc-200"
                  aria-label={homeTheme.isDark ? "الوضع الفاتح" : "الوضع الداكن"}
                >
                  {homeTheme.isDark ? <Sun className="size-[1.15rem]" /> : <Moon className="size-[1.15rem]" />}
                </button>
              )}
              {!isLoading && user?.role === "STUDENT" && <CartIcon />}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="flex items-center text-gray-700 transition-colors duration-200 hover:text-[#873B6F] dark:text-zinc-200 dark:hover:text-[#d4a5cf]"
              >
                {isMenuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
              </button>
            </div>
          </div>

        </div>
      </nav>
      </div>

      {/* ── Mobile full-screen overlay menu ── */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="fixed inset-0 z-[100] flex flex-col lg:hidden"
            style={{ backgroundColor: "#53205F" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            dir="rtl"
          >
            {/* Top bar: logo (right) + close arrow (left) — mobile overlay uses foot logo */}
            <div className="flex items-center justify-between px-5 py-3">
              <Link href="/" onClick={() => setIsMenuOpen(false)} className="shrink-0">
                <Image
                  src="/foot logo.png"
                  alt="منصة حسني"
                  width={110}
                  height={50}
                  className="object-contain"
                  priority
                />
              </Link>
              <button
                onClick={() => setIsMenuOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-white"
                aria-label="إغلاق القائمة"
              >
                <ChevronLeft className="size-6" />
              </button>
            </div>

            {/* Nav links — centered */}
            <div className="flex flex-1 flex-col items-center justify-center gap-8">
              {NAV_LINKS.map((link) =>
                link.scrollTo ? (
                  <a
                    key={link.label}
                    href={link.href}
                    className={NAV_LINK_MOBILE_CLASS}
                    onClick={(e) => {
                      if (isHomePage) {
                        e.preventDefault();
                        handleScrollToSection(link.scrollTo);
                      } else {
                        setIsMenuOpen(false);
                      }
                    }}
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={NAV_LINK_MOBILE_CLASS}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                ),
              )}
              <a
                href="/#guarantee-section"
                className="flex items-center gap-2 text-2xl font-medium text-[#FDA04A] transition-opacity duration-150 hover:opacity-75"
                onClick={(e) => {
                  if (isHomePage) {
                    e.preventDefault();
                    handleScrollToSection("guarantee-section");
                  } else {
                    setIsMenuOpen(false);
                  }
                }}
              >
                <BadgeCheck className="size-6 text-[#FDA04A]" />
                الضمان الذهبي
              </a>
            </div>

            {/* CTA buttons */}
            <div className="flex flex-col gap-3 px-6 pb-14">
              {!isLoading && !user && (
                <>
                  <Link
                    href="/signup"
                    onClick={() => setIsMenuOpen(false)}
                    className="rounded-full py-4 text-center text-lg font-semibold text-white"
                    style={{ backgroundColor: "#FDA04A" }}
                  >
                    انضم الآن
                  </Link>
                  <Link
                    href="/login"
                    onClick={() => setIsMenuOpen(false)}
                    className="rounded-full py-4 text-center text-lg font-semibold text-white"
                    style={{ backgroundColor: "#873B6F" }}
                  >
                    تسجيل الدخول
                  </Link>
                </>
              )}
              {!isLoading && user && (
                <>
                  <Link
                    href={getDashboardUrl(user.role)}
                    onClick={() => setIsMenuOpen(false)}
                    className="rounded-full py-4 text-center text-lg font-semibold text-white"
                    style={{ backgroundColor: "#873B6F" }}
                  >
                    لوحة التحكم
                  </Link>
                  <button
                    onClick={() => { handleLogout(); setIsMenuOpen(false); }}
                    className="w-full rounded-full border border-white/30 py-4 text-center text-lg font-semibold text-white/90 transition-colors hover:bg-white/10"
                  >
                    تسجيل الخروج
                  </button>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Profile dropdown portal ── */}
      {isProfileOpen &&
        typeof window !== "undefined" &&
        createPortal(
          <AnimatePresence>
            <motion.div
              data-profile-dropdown
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              style={{
                position: "fixed",
                top: `${dropdownPosition.top}px`,
                right: `${dropdownPosition.right}px`,
                zIndex: 9999,
              }}
              className={cn(
                "w-44 rounded-xl border border-gray-100 bg-white py-2 shadow-xl",
                isThemeDark &&
                  "dark border-zinc-600 bg-zinc-900 text-zinc-100 shadow-black/40"
              )}
            >
              <button
                onClick={handleLogout}
                className="block w-full px-4 py-2 text-right text-sm text-red-600 transition-colors duration-200 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/50"
              >
                تسجيل الخروج
              </button>
            </motion.div>
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
