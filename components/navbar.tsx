"use client";

import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { createPortal } from "react-dom";
import {
  User as UserIcon,
  ChevronDown,
  Menu,
  X,
  LayoutDashboard,
  BookOpen,
  BadgeCheck,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { CartIcon } from "@/components/cart";
import { getUser, logout, User } from "@/server-actions/auth";

const NAV_LINKS = [
  { label: "الرئيسية", href: "/", scrollTo: "" },
  { label: "المواد", href: "/all-courses", scrollTo: "" },
  { label: "من نحن", href: "#features-section", scrollTo: "features-section" },
];

export default function Navbar() {
  const pathname = usePathname();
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

  return (
    <>
      <nav
        className="fixed left-0 right-0 top-0 z-50 bg-white shadow-[0_1px_12px_rgba(0,0,0,0.08)]"
        dir="rtl"
      >
        <div className="mx-auto max-w-7xl px-6 py-3 lg:px-16">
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
              {NAV_LINKS.map((link) => (
                <button
                  key={link.label}
                  onClick={() =>
                    link.scrollTo && isHomePage
                      ? handleScrollToSection(link.scrollTo)
                      : (window.location.href = link.href)
                  }
                  className="text-sm font-medium text-gray-700 transition-colors duration-200 hover:text-[#873B6F]"
                >
                  {link.label}
                </button>
              ))}

              {/* الضمان الذهبي — with badge icon */}
              <button
                onClick={() =>
                  isHomePage
                    ? handleScrollToSection("features-section")
                    : (window.location.href = "/#features-section")
                }
                className="flex items-center gap-1.5 text-sm font-medium text-[#873B6F] transition-opacity duration-200 hover:opacity-80"
              >
                <BadgeCheck className="size-4 text-[#FDA04A]" />
                الضمان الذهبي
              </button>
            </div>

            {/* ── Left: Auth / user actions (desktop) ── */}
            <div className="hidden items-center gap-3 lg:flex">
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
                    className="flex items-center gap-2 rounded-full border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition-all duration-200 hover:border-gray-300 hover:shadow-md"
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
              {!isLoading && user?.role === "STUDENT" && <CartIcon />}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="flex items-center text-gray-700 transition-colors duration-200 hover:text-[#873B6F]"
              >
                {isMenuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
              </button>
            </div>
          </div>

          {/* ── Mobile Menu ── */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
                className="mt-3 overflow-hidden border-t border-gray-100 pt-4 lg:hidden"
              >
                <div className="flex flex-col gap-3">
                  {NAV_LINKS.map((link) => (
                    <button
                      key={link.label}
                      onClick={() =>
                        link.scrollTo && isHomePage
                          ? handleScrollToSection(link.scrollTo)
                          : (window.location.href = link.href)
                      }
                      className="py-2 text-right text-sm font-medium text-gray-700 transition-colors duration-200 hover:text-[#873B6F]"
                    >
                      {link.label}
                    </button>
                  ))}
                  <button
                    onClick={() =>
                      isHomePage
                        ? handleScrollToSection("features-section")
                        : (window.location.href = "/#features-section")
                    }
                    className="flex items-center gap-1.5 py-2 text-right text-sm font-medium text-[#873B6F]"
                  >
                    <BadgeCheck className="size-4 text-[#FDA04A]" />
                    الضمان الذهبي
                  </button>

                  <div className="mt-2 flex flex-col gap-2">
                    {!isLoading && !user && (
                      <>
                        <Link
                          href="/login"
                          onClick={() => setIsMenuOpen(false)}
                          className="rounded-full py-2.5 text-center text-sm font-medium text-white"
                          style={{ backgroundColor: "#873B6F" }}
                        >
                          تسجيل الدخول
                        </Link>
                        <Link
                          href="/signup"
                          onClick={() => setIsMenuOpen(false)}
                          className="rounded-full py-2.5 text-center text-sm font-medium text-white"
                          style={{ backgroundColor: "#FDA04A" }}
                        >
                          انضم الآن
                        </Link>
                      </>
                    )}
                    {!isLoading && user && (
                      <>
                        {/* User identity */}
                        <div className="flex items-center gap-2 rounded-full border border-gray-200 px-4 py-2">
                          <UserIcon className="size-4 text-[#FDA04A]" />
                          <span className="text-sm font-medium text-gray-700">{user.name}</span>
                        </div>

                        {/* Dashboard */}
                        <Link
                          href={getDashboardUrl(user.role)}
                          onClick={() => setIsMenuOpen(false)}
                          className="rounded-full py-2.5 text-center text-sm font-medium text-white"
                          style={{ backgroundColor: "#873B6F" }}
                        >
                          لوحة التحكم
                        </Link>

                        {/* Logout */}
                        <button
                          onClick={() => { handleLogout(); setIsMenuOpen(false); }}
                          className="w-full rounded-full border border-red-200 py-2.5 text-center text-sm font-medium text-red-600 transition-colors duration-200 hover:bg-red-50"
                        >
                          تسجيل الخروج
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </nav>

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
              className="w-44 rounded-xl border border-gray-100 bg-white py-2 shadow-xl"
            >
              <button
                onClick={handleLogout}
                className="block w-full px-4 py-2 text-right text-sm text-red-600 transition-colors duration-200 hover:bg-red-50"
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
