"use client";

import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { createPortal } from "react-dom";
import {
  Home,
  BookOpen,
  Search,
  User as UserIcon,
  ChevronDown,
  Menu,
  X,
  LayoutDashboard,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { CartIcon } from "@/components/cart";
import { getUser, logout, User } from "@/server-actions/auth";

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [cartCount, setCartCount] = useState(1); // Demo count
  const [searchQuery, setSearchQuery] = useState("");
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [dropdownPosition, setDropdownPosition] = useState({
    top: 0,
    right: 0,
  });
  const profileButtonRef = useRef<HTMLButtonElement>(null);

  // Always show navbar on cart page, all-courses page, auth pages, student pages, teacher pages, course pages, and teacher profile pages
  const shouldShowNavbar =
    isScrolled ||
    pathname === "/cart" ||
    pathname === "/all-courses" ||
    pathname === "/login" ||
    pathname === "/signup" ||
    pathname.startsWith("/student/") ||
    pathname.startsWith("/teacher/") ||
    pathname.startsWith("/teacher-profile/") ||
    pathname.startsWith("/course/") ||
    pathname.startsWith("/admin/");

  // Fetch user data on component mount
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const userData = await getUser();
        setUser(userData);
      } catch (error) {
        console.error("Error fetching user:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchUser();
  }, []);

  // Handle scroll detection
  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight;
      setIsScrolled(window.scrollY > heroHeight * 0.8);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isProfileOpen &&
        profileButtonRef.current &&
        !profileButtonRef.current.contains(event.target as Node) &&
        !(event.target as Element).closest(
          '[class*="bg-white rounded-lg shadow-lg"]'
        )
      ) {
        setIsProfileOpen(false);
      }
    };

    if (isProfileOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      return () =>
        document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [isProfileOpen]);

  // Handle smooth scrolling to sections
  const handleScrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
    setIsMenuOpen(false);
  };

  // Handle logout
  const handleLogout = async () => {
    try {
      await logout();
      setUser(null);
      setIsProfileOpen(false);
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  // Calculate dropdown position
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

  // Determine user's name
  const userName = user ? user.name : "";

  return (
    <>
      {/* Main Navbar */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{
          y: shouldShowNavbar ? 0 : -100,
          opacity: shouldShowNavbar ? 1 : 0,
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className={`fixed top-0 left-0 right-0 z-50 bg-white ${
          shouldShowNavbar ? "translate-y-0" : "-translate-y-full"
        }`}
        dir="rtl"
      >
        <div className="container mx-auto px-6 py-2">
          <div className="flex items-center justify-center">
            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-6 space-x-reverse">
              {/* User Profile */}
              {user && (
                <button
                  ref={profileButtonRef}
                  onClick={handleProfileClick}
                  className="flex items-center gap-2 text-gray-700 hover:text-[#c44c6b] transition-all duration-300 px-4 py-2 rounded-full hover:bg-gray-50 border border-gray-200 hover:border-gray-300 shadow-sm hover:shadow-md -mr-6"
                >
                  <span className="font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>{userName}</span>
                  <UserIcon className="w-4 h-4" style={{ color: '#fda04a' }} />
                  <ChevronDown className="w-4 h-4" />
                </button>
              )}

              {/* Home Button */}
              <Link
                href="/"
                className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 -mr-6"
                style={{ backgroundColor: '#873b6f', color: 'white' }}
              >
                <Home className="w-4 h-4" style={{ color: 'white' }} />
                <span className="font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>الصفحة الرئيسية</span>
              </Link>

              {/* Courses Button - Only show when not logged in */}
              {!user && (
                <Link
                  href="/all-courses"
                  className="flex items-center gap-2 text-gray-600 hover:text-[#c44c6b] transition-colors duration-300 px-4 py-2 rounded-lg hover:bg-gray-50"
                >
                  <BookOpen className="w-4 h-4" />
                  <span className="font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>الدورات</span>
                </Link>
              )}

              {/* Search Bar */}
              <div className="relative">
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="البحث عن دورة أو شارح..."
                  style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500}}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-64 xl:w-96 pr-10 pl-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#c44c6b]/20 focus:border-[#c44c6b] text-sm"
                />
              </div>

              {/* Shopping Cart - Only for students */}
              {user && user.role === "STUDENT" && <CartIcon />}

              {/* Not Logged In - Register Button */}
              {!user && (
                <Link
                  href="/login"
                  className="flex items-center gap-2 text-white px-4 py-2 rounded-lg font-medium transition-all duration-300"
                  style={{ backgroundColor: '#873b6f' }}
                >
                  <span className="font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>تسجيل الدخول</span>
                </Link>
              )}

              {/* Student - My Courses Button */}
              {user && user.role === "STUDENT" && (
                <Link
                  href="/student/dashboard"
                  className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-300"
                  style={{ backgroundColor: '#873b6f', color: 'white' }}
                >
                  <BookOpen className="w-4 h-4" style={{ color: 'white' }} />
                  <span className="font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>دوراتي</span>
                </Link>
              )}

              {/* Teacher - Dashboard Button */}
              {user && user.role === "TEACHER" && (
                <Link
                  href="/teacher/dashboard"
                  className="flex items-center gap-2 text-white px-4 py-2 rounded-lg font-medium transition-all duration-300"
                  style={{ backgroundColor: '#873b6f' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#6d2f5a';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#873b6f';
                  }}
                >
                  <LayoutDashboard className="w-4 h-4" />
                  <span className="font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>لوحة التحكم</span>
                </Link>
              )}

              {/* Logo */}
              <Link
                href="/"
                className="flex items-center transition-transform duration-300 hover:scale-105 ml-2"
              >
                <Image
                  src="/logo new 2.png"
                  alt="Logo"
                  width={115}
                  height={115}
                  className="object-cover"
                  priority
                />
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden absolute left-6 flex items-center gap-2 text-gray-700 hover:text-[#c44c6b] transition-colors duration-300"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="lg:hidden mt-4 border-t border-gray-200 pt-4"
              >
                <div className="flex flex-col space-y-3">
                  {/* User Profile Info - Mobile */}
                  {user && (
                    <button
                      ref={profileButtonRef}
                      onClick={handleProfileClick}
                      className="flex items-center gap-3 py-2 px-4 rounded-full border border-gray-200 hover:border-gray-300 shadow-sm hover:shadow-md transition-all duration-300 w-full text-right"
                    >
                      <UserIcon className="w-4 h-4" style={{ color: '#fda04a' }} />
                      <span className="font-medium text-gray-700" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>
                        {userName}
                      </span>
                    </button>
                  )}

                  {/* Search Bar - Mobile */}
                  <div className="relative mb-4">
                    <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="text"
                      placeholder="البحث عن دورة أو شارح..."
                  style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500}}
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pr-10 pl-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#c44c6b]/20 focus:border-[#c44c6b] text-sm"
                    />
                  </div>

                  <Link
                    href="/"
                    className="flex items-center gap-3 transition-colors duration-300 py-2 px-3 rounded-lg"
                    style={{ backgroundColor: '#873b6f', color: 'white' }}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Home className="w-5 h-5" style={{ color: 'white' }} />
                    <span className="font-medium">الصفحة الرئيسية</span>
                  </Link>

                  {/* Courses Button - Only show when not logged in */}
                  {!user && (
                    <Link
                      href="/all-courses"
                      className="flex items-center gap-3 text-gray-700 hover:text-[#c44c6b] transition-colors duration-300 py-2 px-3 rounded-lg hover:bg-gray-50"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <BookOpen className="w-5 h-5" />
                      <span className="font-medium">الدورات</span>
                    </Link>
                  )}

                  {/* Shopping Cart - Only for students */}
                  {user && user.role === "STUDENT" && (
                    <div className="flex items-center gap-3 text-gray-700 hover:text-[#c44c6b] transition-colors duration-300 py-2 px-3 rounded-lg hover:bg-gray-50">
                      <CartIcon />
                      <span className="font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>السلة</span>
                    </div>
                  )}

                  {/* Not Logged In - Register Button */}
                  {!user && (
                    <Link
                      href="/login"
                      className="flex items-center gap-3 text-white py-2 px-3 rounded-lg font-medium transition-all duration-300"
                      style={{ backgroundColor: '#873b6f' }}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <span className="font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>تسجيل الدخول</span>
                    </Link>
                  )}

                  {/* Student - My Courses Button */}
                  {user && user.role === "STUDENT" && (
                    <Link
                      href="/student/dashboard"
                      className="flex items-center gap-3 transition-colors duration-300 py-2 px-3 rounded-lg"
                      style={{ backgroundColor: '#873b6f', color: 'white' }}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <BookOpen className="w-5 h-5" style={{ color: 'white' }} />
                      <span className="font-medium">دوراتي</span>
                    </Link>
                  )}

                  {/* Teacher - Dashboard Button */}
                  {user && user.role === "TEACHER" && (
                    <Link
                      href="/teacher/dashboard"
                      className="flex items-center gap-3 text-white transition-colors duration-300 py-2 px-3 rounded-lg"
                      style={{ backgroundColor: '#873b6f' }}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <LayoutDashboard className="w-5 h-5" style={{ color: 'white' }} />
                      <span className="font-medium">لوحة التحكم</span>
                    </Link>
                  )}

                  {/* Logo - Mobile */}
                  <div className="flex justify-center mb-4">
                    <Link
                      href="/"
                      className="flex items-center transition-transform duration-300 hover:scale-105 ml-2"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <Image
                        src="/logo new 2.png"
                        alt="Logo"
                        width={115}
                        height={115}
                        className="object-cover"
                        priority
                      />
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.nav>

      {/* Portaled Dropdown */}
      {isProfileOpen &&
        typeof window !== "undefined" &&
        createPortal(
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              style={{
                position: "fixed",
                top: `${dropdownPosition.top}px`,
                right: `${dropdownPosition.right}px`,
                zIndex: 9999,
              }}
              className="w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2"
            >
              {/* <Link
                href="/profile"
                className="block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-[#c44c6b] transition-colors duration-300"
                onClick={() => setIsProfileOpen(false)}
              >
                الملف الشخصي
              </Link>
              <Link
                href="/settings"
                className="block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-[#c44c6b] transition-colors duration-300"
                onClick={() => setIsProfileOpen(false)}
              >
                الإعدادات
              </Link>
              <hr className="my-2" /> */}
              <button
                onClick={handleLogout}
                className="block w-full text-right px-4 py-2 text-red-600 hover:bg-red-50 transition-colors duration-300"
              >
                <span className="font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>تسجيل الخروج</span>
              </button>
            </motion.div>
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
