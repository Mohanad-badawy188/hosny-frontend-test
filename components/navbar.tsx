"use client";

import { useState, useEffect } from "react";
import { ShoppingCart, Home, BookOpen, Search, User, ChevronDown, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [cartCount, setCartCount] = useState(1); // Demo count
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Demo state - replace with actual auth check

  // Handle scroll detection
  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight;
      setIsScrolled(window.scrollY > heroHeight * 0.8);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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


  return (
    <>
      {/* Top Bar */}
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={{ 
          y: isScrolled ? 0 : -100, 
          opacity: isScrolled ? 1 : 0 
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className={`fixed top-0 left-0 right-0 z-50 bg-[#c44c6b] h-1 ${
          isScrolled ? "translate-y-0" : "-translate-y-full"
        }`}
      />

      {/* Main Navbar */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ 
          y: isScrolled ? 0 : -100, 
          opacity: isScrolled ? 1 : 0 
        }}
        transition={{ duration: 0.3, ease: "easeInOut", delay: 0.1 }}
        className={`fixed top-1 left-0 right-0 z-40 bg-white shadow-lg ${
          isScrolled ? "translate-y-0" : "-translate-y-full"
        }`}
        dir="rtl"
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-center">
            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-6 space-x-reverse">
              {/* Logo */}
              <Link 
                href="/" 
                className="flex items-center transition-transform duration-300 hover:scale-105"
              >
                <Image
                  src="/13-02.png"
                  alt="Logo"
                  width={40}
                  height={40}
                  className="object-cover"
                  priority
                />
              </Link>

              {/* Home Button */}
              <Link
                href="/"
                className="flex items-center gap-2 bg-[#c44c6b] text-white px-4 py-2 rounded-lg font-medium transition-all duration-300 hover:bg-[#ad445f]"
              >
                <Home className="w-4 h-4" />
                <span>الصفحة الرئيسية</span>
              </Link>

              {/* Courses Button */}
              <Link
                href="/all-courses"
                className="flex items-center gap-2 text-gray-600 hover:text-[#c44c6b] transition-colors duration-300 px-4 py-2 rounded-lg hover:bg-gray-50"
              >
                <BookOpen className="w-4 h-4" />
                <span>الدورات</span>
              </Link>

              {/* Search Bar */}
              <div className="relative">
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="البحث عن دورة أو شارح..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-96 pr-10 pl-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#c44c6b]/20 focus:border-[#c44c6b] text-sm"
                />
              </div>

              {/* Before Login - Shopping Cart */}
              {!isLoggedIn && (
                <button className="relative p-2 text-gray-600 hover:text-[#c44c6b] transition-colors duration-300 border border-gray-200 rounded-lg hover:bg-gray-50">
                  <ShoppingCart className="w-5 h-5" />
                </button>
              )}

              {/* After Login - Shopping Cart with notification */}
              {isLoggedIn && (
                <button className="relative p-2 text-gray-600 hover:text-[#c44c6b] transition-colors duration-300">
                  <ShoppingCart className="w-5 h-5" />
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                      {cartCount}
                    </span>
                  )}
                </button>
              )}

              {/* Before Login - Register Button */}
              {!isLoggedIn && (
                <Link
                  href="/signup"
                  className="flex items-center gap-2 bg-[#c44c6b] text-white px-4 py-2 rounded-lg font-medium transition-all duration-300 hover:bg-[#ad445f]"
                >
                  <span>التسجيل</span>
                </Link>
              )}

              {/* After Login - My Courses Button */}
              {isLoggedIn && (
                <Link
                  href="/student/dashboard"
                  className="flex items-center gap-2 bg-[#c44c6b] text-white px-4 py-2 rounded-lg font-medium transition-all duration-300 hover:bg-[#ad445f]"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>دوراتي</span>
                </Link>
              )}

              {/* After Login - User Profile */}
              {isLoggedIn && (
                <div className="relative">
                  <button
                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                    className="flex items-center gap-2 text-gray-700 hover:text-[#c44c6b] transition-colors duration-300 px-3 py-2 rounded-lg hover:bg-gray-50"
                  >
                    <span className="font-medium">sherif</span>
                    <div className="w-8 h-8 bg-[#c44c6b] rounded-full flex items-center justify-center">
                      <User className="w-4 h-4 text-white" />
                    </div>
                    <ChevronDown className="w-4 h-4" />
                  </button>

                  {/* Profile Dropdown */}
                  <AnimatePresence>
                    {isProfileOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50"
                      >
                        <Link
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
                        <hr className="my-2" />
                        <button className="block w-full text-right px-4 py-2 text-red-600 hover:bg-red-50 transition-colors duration-300">
                          تسجيل الخروج
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}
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
                  {/* Logo - Mobile */}
                  <div className="flex justify-center mb-4">
                    <Link 
                      href="/" 
                      className="flex items-center transition-transform duration-300 hover:scale-105"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <Image
                        src="/13-02.png"
                        alt="Logo"
                        width={40}
                        height={40}
                        className="object-cover"
                        priority
                      />
                    </Link>
                  </div>

                  {/* Search Bar - Mobile */}
                  <div className="relative mb-4">
                    <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="text"
                      placeholder="البحث عن دورة أو شارح..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pr-10 pl-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#c44c6b]/20 focus:border-[#c44c6b] text-sm"
                    />
                  </div>

                  <Link
                    href="/"
                    className="flex items-center gap-3 text-gray-700 hover:text-[#c44c6b] transition-colors duration-300 py-2 px-3 rounded-lg hover:bg-gray-50"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Home className="w-5 h-5" />
                    <span className="font-medium">الصفحة الرئيسية</span>
                  </Link>
                  
                  <Link
                    href="/all-courses"
                    className="flex items-center gap-3 text-gray-700 hover:text-[#c44c6b] transition-colors duration-300 py-2 px-3 rounded-lg hover:bg-gray-50"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <BookOpen className="w-5 h-5" />
                    <span className="font-medium">الدورات</span>
                  </Link>

                  {/* Before Login - Shopping Cart */}
                  {!isLoggedIn && (
                    <button className="flex items-center gap-3 text-gray-700 hover:text-[#c44c6b] transition-colors duration-300 py-2 px-3 rounded-lg hover:bg-gray-50">
                      <ShoppingCart className="w-5 h-5" />
                      <span className="font-medium">السلة</span>
                    </button>
                  )}

                  {/* After Login - Shopping Cart with notification */}
                  {isLoggedIn && (
                    <button className="flex items-center gap-3 text-gray-700 hover:text-[#c44c6b] transition-colors duration-300 py-2 px-3 rounded-lg hover:bg-gray-50">
                      <div className="relative">
                        <ShoppingCart className="w-5 h-5" />
                        {cartCount > 0 && (
                          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                            {cartCount}
                          </span>
                        )}
                      </div>
                      <span className="font-medium">السلة</span>
                    </button>
                  )}

                  {/* Before Login - Register Button */}
                  {!isLoggedIn && (
                    <Link
                      href="/signup"
                      className="flex items-center gap-3 bg-[#c44c6b] text-white py-2 px-3 rounded-lg font-medium transition-all duration-300 hover:bg-[#ad445f]"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <span>التسجيل</span>
                    </Link>
                  )}

                  {/* After Login - My Courses Button */}
                  {isLoggedIn && (
                    <Link
                      href="/student/dashboard"
                      className="flex items-center gap-3 text-gray-700 hover:text-[#c44c6b] transition-colors duration-300 py-2 px-3 rounded-lg hover:bg-gray-50"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <BookOpen className="w-5 h-5" />
                      <span className="font-medium">دوراتي</span>
                    </Link>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.nav>
    </>
  );
}
