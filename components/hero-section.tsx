"use client"

import { useState, useEffect } from "react"
import { Menu, X } from 'lucide-react'
import Image from "next/image"
import Link from "next/link"

export default function HeroSection() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  // Auto-scroll titles every 10 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTitleIndex((prev) => (prev + 1) % 3)
    }, 10000)

    return () => clearInterval(interval)
  }, [])

  // Handle circle click
  const handleCircleClick = (index: number) => {
    setCurrentTitleIndex(index)
  }

  // Title configurations
  const titles = [
    {
      line1: "نقرّب الجديد",
      line2: "ونبني جسور التواصل"
    },
    {
      line1: "نطور التعليم",
      line2: "ونحقق الأحلام"
    },
    {
      line1: "نفتح أبواب",
      line2: "المستقبل معاً"
    }
  ]

  const currentTitle = titles[currentTitleIndex]

  return (
    <div className="relative min-h-screen overflow-hidden bg-white" dir="rtl">
      {/* Curved Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-white" />
        <div 
          className="absolute inset-0 bg-gradient-to-br from-[#c44c6b] to-[#ad445f]"
                style={{
            clipPath: "ellipse(70% 100% at 100% 50%)"
          }}
        />
      </div>

      {/* Header */}
      <header className="relative z-20 flex items-center justify-between p-6 md:p-8">
        {/* Menu Button - LEFT side for RTL */}
        <button
          onClick={toggleMenu}
          className="flex items-center gap-2 bg-[#c44c6b] text-white px-4 py-2 rounded-lg shadow-lg transition-all duration-300 hover:bg-[#ad445f] hover:shadow-xl"
        >
          <span className="text-lg font-medium">القائمة</span>
          {isMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>

        {/* Logo - RIGHT side for RTL */}
        <div className="flex items-center">
          <Image
            src="/13-02.png"
            alt="Logo"
            width={144}
            height={144}
            className="object-cover rounded-lg shadow-lg border border-white/40"
            priority
          />
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex min-h-[calc(100vh-120px)] items-center justify-start px-6 md:px-8">
        <div className="max-w-2xl text-right">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-light leading-tight text-white">
            <div className="mb-4">{currentTitle.line1}</div>
            <div>{currentTitle.line2}</div>
          </h1>
          
          {/* Login and Signup Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-start">
            <Link 
              href="/login" 
              className="bg-white text-[#c44c6b] px-8 py-3 rounded-lg text-center text-lg font-medium transition-all duration-300 hover:bg-gray-100 hover:shadow-lg shadow-md"
            >
              تسجيل الدخول
            </Link>
            <Link 
              href="/signup" 
              className="border-2 border-white text-white px-8 py-3 rounded-lg text-center text-lg font-medium transition-all duration-300 hover:bg-white hover:text-[#c44c6b] shadow-md"
            >
              إنشاء حساب
            </Link>
          </div>
          
          {/* Clickable Dots */}
          <div className="mt-12 flex justify-start gap-3">
            <button
              onClick={() => handleCircleClick(0)}
              className={`h-3 w-3 rounded-full transition-all duration-300 ${
                currentTitleIndex === 0 ? 'bg-white' : 'bg-white opacity-60 hover:opacity-80'
              }`}
            />
            <button
              onClick={() => handleCircleClick(1)}
              className={`h-3 w-3 rounded-full transition-all duration-300 ${
                currentTitleIndex === 1 ? 'bg-white' : 'bg-white opacity-60 hover:opacity-80'
              }`}
            />
            <button
              onClick={() => handleCircleClick(2)}
              className={`h-3 w-3 rounded-full transition-all duration-300 ${
                currentTitleIndex === 2 ? 'bg-white' : 'bg-white opacity-60 hover:opacity-80'
              }`}
            />
          </div>
        </div>
      </main>

      {/* Menu Overlay - Full Height Dark Overlay on Right */}
      <div
        className={`fixed inset-0 z-30 transition-all duration-700 ease-in-out ${
          isMenuOpen 
            ? "opacity-100 pointer-events-auto" 
            : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Background - Dark overlay on right side only */}
        <div className="absolute inset-0">
          <div 
            className={`absolute inset-0 bg-gradient-to-br from-slate-700 to-slate-800 transition-all duration-700 ease-in-out ${
              isMenuOpen ? "opacity-100" : "opacity-0"
            }`}
            style={{
              clipPath: isMenuOpen 
                ? "ellipse(50% 100% at 100% 50%)" 
                : "ellipse(0% 100% at 100% 50%)"
            }}
          />
        </div>

        {/* Header in Menu */}
        <header className="relative z-40 flex items-center justify-between p-6 md:p-8">
          <button
            onClick={toggleMenu}
            className="flex items-center gap-2 text-white transition-all duration-300 hover:opacity-80"
          >
            <span className="text-lg font-medium">القائمة</span>
            <X className="h-6 w-6" />
          </button>

          <div className="flex items-center">
          <Image
              src="/13-02.png"
              alt="Logo"
              width={144}
              height={144}
              className="object-cover rounded-lg shadow-lg border border-white/40"
              priority
            />
          </div>
        </header>

        {/* Menu Items - Left Aligned */}
        <nav className="relative z-40 flex h-[calc(100vh-120px)] items-center justify-start px-6 md:px-8">
          <div className="max-w-md text-left">
            <ul className="space-y-8 text-2xl md:text-3xl lg:text-4xl font-light text-white">
              <li 
                className={`transition-all duration-500 delay-300 ${
                  isMenuOpen 
                    ? "opacity-100 translate-x-0" 
                    : "opacity-0 translate-x-8"
                }`}
              >
                <a href="/" className="hover:text-[#c44c6b] transition-colors duration-300">
                  الرئيسية
                </a>
              </li>
              <li 
                className={`transition-all duration-500 delay-400 ${
                  isMenuOpen 
                    ? "opacity-100 translate-x-0" 
                    : "opacity-0 translate-x-8"
                }`}
              >
                <a href="#subjects" className="hover:text-[#c44c6b] transition-colors duration-300">
                  المواد
                </a>
              </li>
              <li 
                className={`transition-all duration-500 delay-500 ${
                  isMenuOpen 
                    ? "opacity-100 translate-x-0" 
                    : "opacity-0 translate-x-8"
                }`}
              >
                <a href="#about" className="hover:text-[#c44c6b] transition-colors duration-300">
                  من نحن
                </a>
              </li>
              <li 
                className={`transition-all duration-500 delay-600 ${
                  isMenuOpen 
                    ? "opacity-100 translate-x-0" 
                    : "opacity-0 translate-x-8"
                }`}
              >
                <a href="#guarantee" className="hover:text-[#c44c6b] transition-colors duration-300">
                  الضمان الذهبي
                </a>
              </li>
              <li 
                className={`transition-all duration-500 delay-700 ${
                  isMenuOpen 
                    ? "opacity-100 translate-x-0" 
                    : "opacity-0 translate-x-8"
                }`}
              >
                <a href="#join" className="hover:text-[#c44c6b] transition-colors duration-300">
                  انضم الآن
                </a>
              </li>
            </ul>

            {/* Login and Signup Buttons */}
            <div className={`mt-12 space-y-4 transition-all duration-500 delay-800 ${
              isMenuOpen 
                ? "opacity-100 translate-x-0" 
                : "opacity-0 translate-x-8"
            }`}>
              <Link 
                href="/login" 
                className="block w-full bg-[#c44c6b] text-white px-6 py-3 rounded-lg text-center text-lg font-medium transition-all duration-300 hover:bg-[#ad445f] hover:shadow-lg"
              >
                تسجيل الدخول
              </Link>
              <Link 
                href="/signup" 
                className="block w-full border-2 border-white text-white px-6 py-3 rounded-lg text-center text-lg font-medium transition-all duration-300 hover:bg-white hover:text-[#c44c6b]"
              >
                إنشاء حساب
              </Link>
            </div>
          </div>
        </nav>
      </div>
    </div>
  )
}
