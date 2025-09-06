"use client";

import React, { useState, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, EffectFade } from "swiper/modules";
import {
  Menu,
  X,
  Play,
  BookOpen,
  Users,
  Award,
  Star,
  Clock,
  CheckCircle,
  GraduationCap,
  TrendingUp,
  Heart,
  Target,
  Zap,
  Globe,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

export default function HeroSection() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const swiperRef = useRef<any>(null);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Slide configurations with completely different color schemes
  const slides = [
    {
      id: "learning",
      title: "تعلم بذكاء",
      subtitle: "منصة التعلم الأكثر تطوراً",
      description: "اكتشف آلاف الدورات التدريبية المتنوعة من أفضل المدربين",
      bgColor: "from-pink-400 via-rose-500 to-pink-600",
      accentColor: "from-pink-400 to-rose-400",
      icon: GraduationCap,
      features: [
        { text: "دورات تفاعلية", icon: Play },
        { text: "شهادات معتمدة", icon: Award },
        { text: "تعلم في أي وقت", icon: Clock },
        { text: "محتوى عالي الجودة", icon: Star },
      ],
      stats: [
        { number: "10K+", label: "طالب نشط" },
        { number: "500+", label: "دورة تدريبية" },
        { number: "50+", label: "مدرب خبير" },
        { number: "95%", label: "معدل الرضا" },
      ],
      cta: {
        primary: { text: "ابدأ التعلم الآن", href: "/all-courses", icon: Play },
        secondary: {
          text: "تصفح الدورات",
          href: "/all-courses",
          icon: BookOpen,
        },
      },
      floatingCards: [
        {
          icon: Award,
          title: "شهادة معتمدة",
          subtitle: "عند إكمال الدورة",
          color: "emerald",
          position: "top-right",
        },
        {
          icon: Clock,
          title: "تعلم في أي وقت",
          subtitle: "24/7 متاح دائماً",
          color: "sky",
          position: "bottom-left",
        },
      ],
    },
    {
      id: "teaching",
      title: "علم بثقة",
      subtitle: "شارك معرفتك مع العالم",
      description: "أنشئ دوراتك التدريبية وشارك خبرتك مع آلاف الطلاب",
      bgColor: "from-emerald-600 via-green-700 to-teal-800",
      accentColor: "from-emerald-400 to-green-400",
      icon: Users,
      features: [
        { text: "أدوات تدريس متقدمة", icon: Target },
        { text: "تحليلات مفصلة", icon: TrendingUp },
        { text: "دخل مستمر", icon: Zap },
        { text: "مجتمع من المدربين", icon: Heart },
      ],
      stats: [
        { number: "2K+", label: "مدرب نشط" },
        { number: "15K+", label: "ساعة تدريس" },
        { number: "4.9/5", label: "تقييم المدربين" },
        { number: "85%", label: "معدل الإكمال" },
      ],
      cta: {
        primary: { text: "ابدأ التدريس", href: "/signup", icon: Users },
        secondary: { text: "تعرف على المنصة", href: "/login", icon: Globe },
      },
      floatingCards: [
        {
          icon: TrendingUp,
          title: "تحليلات متقدمة",
          subtitle: "تتبع أداء دوراتك",
          color: "violet",
          position: "top-right",
        },
        {
          icon: Heart,
          title: "مجتمع داعم",
          subtitle: "تواصل مع المدربين",
          color: "rose",
          position: "bottom-left",
        },
      ],
    },
    {
      id: "growth",
      title: "نمو مستمر",
      subtitle: "تطوير مهاراتك باستمرار",
      description: "تابع تقدمك وتعلم مهارات جديدة كل يوم",
      bgColor: "from-purple-600 via-violet-700 to-indigo-800",
      accentColor: "from-purple-400 to-pink-400",
      icon: TrendingUp,
      features: [
        { text: "تتبع التقدم", icon: Target },
        { text: "توصيات ذكية", icon: Star },
        { text: "مجتمع تعليمي", icon: Users },
        { text: "أهداف شخصية", icon: Award },
      ],
      stats: [
        { number: "25K+", label: "ساعة تعلم" },
        { number: "150+", label: "مهارة جديدة" },
        { number: "98%", label: "معدل الإنجاز" },
        { number: "4.8/5", label: "تقييم المنصة" },
      ],
      cta: {
        primary: { text: "ابدأ رحلتك", href: "/signup", icon: Play },
        secondary: { text: "شاهد النتائج", href: "/testimonials", icon: Star },
      },
      floatingCards: [
        {
          icon: Target,
          title: "أهداف ذكية",
          subtitle: "خطط لتعلمك",
          color: "amber",
          position: "top-right",
        },
        {
          icon: Star,
          title: "توصيات شخصية",
          subtitle: "دورات مخصصة لك",
          color: "yellow",
          position: "bottom-left",
        },
      ],
    },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden" dir="rtl">
      {/* Swiper Container */}
      <Swiper
        ref={swiperRef}
        modules={[Navigation, Pagination, Autoplay, EffectFade]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        autoplay={{
          delay: 8000,
          disableOnInteraction: false,
        }}
        speed={1000}
        loop={true}
        className="h-screen"
        onSlideChange={(swiper) => setActiveSlide(swiper.realIndex)}
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={slide.id}>
            <div
              className={`relative h-screen bg-gradient-to-br ${slide.bgColor} overflow-hidden`}
            >
              {/* Animated Background Elements */}
              <div className="absolute inset-0 overflow-hidden">
                {/* Floating geometric shapes */}
                <div className="absolute top-20 right-20 w-32 h-32 bg-white/10 rounded-full blur-xl animate-pulse"></div>
                <div className="absolute top-40 left-20 w-24 h-24 bg-white/15 rounded-full blur-lg animate-bounce"></div>
                <div className="absolute bottom-40 right-40 w-40 h-40 bg-white/8 rounded-full blur-2xl animate-pulse"></div>

                {/* Page-specific floating elements */}
                {index === 0 && (
                  <>
                    <div className="absolute top-1/3 left-1/4 w-16 h-16 bg-pink-300/20 rounded-full blur-lg animate-pulse"></div>
                    <div className="absolute bottom-1/3 right-1/3 w-20 h-20 bg-rose-300/15 rounded-full blur-xl animate-bounce"></div>
                  </>
                )}
                {index === 1 && (
                  <>
                    <div className="absolute top-1/4 right-1/3 w-18 h-18 bg-green-300/20 rounded-full blur-lg animate-pulse"></div>
                    <div className="absolute bottom-1/4 left-1/4 w-14 h-14 bg-emerald-300/15 rounded-full blur-xl animate-bounce"></div>
                  </>
                )}
                {index === 2 && (
                  <>
                    <div className="absolute top-1/2 left-1/3 w-22 h-22 bg-purple-300/20 rounded-full blur-lg animate-pulse"></div>
                    <div className="absolute bottom-1/2 right-1/4 w-16 h-16 bg-violet-300/15 rounded-full blur-xl animate-bounce"></div>
                  </>
                )}

                {/* Grid pattern overlay */}
                <div className="absolute inset-0 opacity-20">
                  <div
                    className="w-full h-full"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                      backgroundRepeat: "repeat",
                    }}
                  ></div>
                </div>
              </div>

              {/* Header */}
              <header className="relative z-20 flex items-center justify-between p-6 md:p-8">
                {/* Menu Button */}
                <button
                  onClick={toggleMenu}
                  className="flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white px-6 py-3 rounded-xl shadow-lg transition-all duration-300 hover:bg-white/30 hover:shadow-xl hover:scale-105"
                >
                  <span className="text-lg font-medium">القائمة</span>
                  {isMenuOpen ? (
                    <X className="h-5 w-5" />
                  ) : (
                    <Menu className="h-5 w-5" />
                  )}
                </button>

                {/* Logo */}
                <div className="flex items-center">
                  <Image
                    src="/13-02.png"
                    alt="Logo"
                    width={80}
                    height={80}
                    className="object-cover rounded-2xl shadow-xl border-2 border-white/30"
                    priority
                  />
                </div>
              </header>

              {/* Main Content */}
              <main className="relative z-10 flex h-[calc(100vh-140px)] items-center px-4 sm:px-6 md:px-8">
                <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                  {/* Left Content */}
                  <div className="text-right space-y-6 lg:space-y-8 order-2 lg:order-1">
                    {/* Badge with Page Icon */}
                    <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white px-3 py-2 rounded-full text-xs sm:text-sm font-medium shadow-lg">
                      <slide.icon className="h-3 w-3 sm:h-4 sm:w-4" />
                      <span>{slide.subtitle}</span>
                    </div>

                    {/* Main Title */}
                    <div className="space-y-3 lg:space-y-4">
                      <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight text-white">
                        <span
                          className={`bg-gradient-to-r ${slide.accentColor} bg-clip-text text-transparent`}
                        >
                          {slide.title}
                        </span>
                      </h1>
                      <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-white/90 font-light">
                        {slide.subtitle}
                      </p>
                      <p className="text-sm sm:text-base lg:text-lg text-white/80 max-w-lg">
                        {slide.description}
                      </p>
                    </div>

                    {/* Features Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 lg:gap-4">
                      {slide.features.map((feature, featureIndex) => (
                        <div
                          key={featureIndex}
                          className="flex items-center gap-2 lg:gap-3 text-white/90 bg-white/10 backdrop-blur-sm rounded-xl p-2 lg:p-3"
                        >
                          <feature.icon className="h-4 w-4 lg:h-5 lg:w-5 text-white/80 flex-shrink-0" />
                          <span className="text-xs sm:text-sm font-medium">
                            {feature.text}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 lg:gap-4 pt-2 lg:pt-4">
                      <Link
                        href={slide.cta.primary.href}
                        className="group bg-white text-gray-800 px-6 py-3 lg:px-8 lg:py-4 rounded-xl text-sm lg:text-lg font-semibold transition-all duration-300 hover:shadow-2xl hover:scale-105 flex items-center justify-center gap-2"
                      >
                        <slide.cta.primary.icon className="h-4 w-4 lg:h-5 lg:w-5" />
                        {slide.cta.primary.text}
                      </Link>
                      <Link
                        href={slide.cta.secondary.href}
                        className="group border-2 border-white/50 text-white px-6 py-3 lg:px-8 lg:py-4 rounded-xl text-sm lg:text-lg font-semibold transition-all duration-300 hover:bg-white hover:text-gray-800 flex items-center justify-center gap-2"
                      >
                        <slide.cta.secondary.icon className="h-4 w-4 lg:h-5 lg:w-5" />
                        {slide.cta.secondary.text}
                      </Link>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4 pt-4 lg:pt-8">
                      {slide.stats.map((stat, statIndex) => (
                        <div key={statIndex} className="text-center">
                          <div className="text-lg sm:text-xl lg:text-2xl font-bold text-white">
                            {stat.number}
                          </div>
                          <div className="text-xs text-white/70">
                            {stat.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Content - Hero Image with Floating Cards */}
                  <div className="relative order-1 lg:order-2">
                    {/* Hero Image */}
                    <div className="relative z-10 flex justify-center lg:justify-start">
                      <Image
                        src="/images/hero-student.png"
                        alt="Hero Image"
                        width={400}
                        height={400}
                        className="object-contain rounded-3xl shadow-2xl w-full max-w-sm sm:max-w-md lg:max-w-lg xl:max-w-xl"
                        priority
                      />
                    </div>

                    {/* Top Right Card - Hidden on mobile, visible on desktop */}
                    <div className="hidden lg:block absolute top-4 right-[-250px] bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-xl border border-white/20 w-56 animate-float">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                            slide.floatingCards[0].color === "emerald"
                              ? "bg-emerald-100"
                              : slide.floatingCards[0].color === "sky"
                              ? "bg-sky-100"
                              : slide.floatingCards[0].color === "violet"
                              ? "bg-violet-100"
                              : slide.floatingCards[0].color === "rose"
                              ? "bg-rose-100"
                              : slide.floatingCards[0].color === "amber"
                              ? "bg-amber-100"
                              : slide.floatingCards[0].color === "yellow"
                              ? "bg-yellow-100"
                              : "bg-gray-100"
                          }`}
                        >
                          {React.createElement(slide.floatingCards[0].icon, {
                            className: `h-6 w-6 ${
                              slide.floatingCards[0].color === "emerald"
                                ? "text-emerald-600"
                                : slide.floatingCards[0].color === "sky"
                                ? "text-sky-600"
                                : slide.floatingCards[0].color === "violet"
                                ? "text-violet-600"
                                : slide.floatingCards[0].color === "rose"
                                ? "text-rose-500"
                                : slide.floatingCards[0].color === "amber"
                                ? "text-amber-600"
                                : slide.floatingCards[0].color === "yellow"
                                ? "text-yellow-600"
                                : "text-gray-600"
                            }`,
                          })}
                        </div>
                        <div>
                          <div className="font-semibold text-slate-800">
                            {slide.floatingCards[0].title}
                          </div>
                          <div className="text-sm text-slate-500">
                            {slide.floatingCards[0].subtitle}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Left Card - Hidden on mobile, visible on desktop */}
                    <div className="hidden lg:block absolute bottom-4 left-[-200px] bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-xl border border-white/20 w-56 animate-float-delayed">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                            slide.floatingCards[1].color === "emerald"
                              ? "bg-emerald-100"
                              : slide.floatingCards[1].color === "sky"
                              ? "bg-sky-100"
                              : slide.floatingCards[1].color === "violet"
                              ? "bg-violet-100"
                              : slide.floatingCards[1].color === "rose"
                              ? "bg-rose-100"
                              : slide.floatingCards[1].color === "amber"
                              ? "bg-amber-100"
                              : slide.floatingCards[1].color === "yellow"
                              ? "bg-yellow-100"
                              : "bg-gray-100"
                          }`}
                        >
                          {React.createElement(slide.floatingCards[1].icon, {
                            className: `h-6 w-6 ${
                              slide.floatingCards[1].color === "emerald"
                                ? "text-emerald-600"
                                : slide.floatingCards[1].color === "sky"
                                ? "text-sky-600"
                                : slide.floatingCards[1].color === "violet"
                                ? "text-violet-600"
                                : slide.floatingCards[1].color === "rose"
                                ? "text-rose-500"
                                : slide.floatingCards[1].color === "amber"
                                ? "text-amber-600"
                                : slide.floatingCards[1].color === "yellow"
                                ? "text-yellow-600"
                                : "text-gray-600"
                            }`,
                          })}
                        </div>
                        <div>
                          <div className="font-semibold text-slate-800">
                            {slide.floatingCards[1].title}
                          </div>
                          <div className="text-sm text-slate-500">
                            {slide.floatingCards[1].subtitle}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Mobile Cards - Show below image on mobile */}
                    <div className="lg:hidden mt-6 space-y-4">
                      {slide.floatingCards.map((card, cardIndex) => (
                        <div
                          key={cardIndex}
                          className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-xl border border-white/20 w-full animate-float"
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                                card.color === "emerald"
                                  ? "bg-emerald-100"
                                  : card.color === "sky"
                                  ? "bg-sky-100"
                                  : card.color === "violet"
                                  ? "bg-violet-100"
                                  : card.color === "rose"
                                  ? "bg-rose-100"
                                  : card.color === "amber"
                                  ? "bg-amber-100"
                                  : card.color === "yellow"
                                  ? "bg-yellow-100"
                                  : "bg-gray-100"
                              }`}
                            >
                              {React.createElement(card.icon, {
                                className: `h-5 w-5 ${
                                  card.color === "emerald"
                                    ? "text-emerald-600"
                                    : card.color === "sky"
                                    ? "text-sky-600"
                                    : card.color === "violet"
                                    ? "text-violet-600"
                                    : card.color === "rose"
                                    ? "text-rose-500"
                                    : card.color === "amber"
                                    ? "text-amber-600"
                                    : card.color === "yellow"
                                    ? "text-yellow-600"
                                    : "text-gray-600"
                                }`,
                              })}
                            </div>
                            <div>
                              <div className="font-semibold text-slate-800 text-sm">
                                {card.title}
                              </div>
                              <div className="text-xs text-slate-500">
                                {card.subtitle}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </main>
            </div>
          </SwiperSlide>
        ))}

        {/* Side Navigation Circles with Icons - Hidden on mobile */}
        <div className="hidden lg:flex absolute left-6 top-1/2 -translate-y-1/2 z-20 flex-col gap-4">
          {slides.map((slide, index) => (
            <button
              key={index}
              onClick={() => swiperRef.current?.swiper?.slideTo(index)}
              className={`group relative w-10 h-10 rounded-full transition-all duration-300 hover:scale-105 ${
                activeSlide === index
                  ? "bg-white/90 shadow-lg scale-105"
                  : "bg-white/10 backdrop-blur-sm hover:bg-white/20"
              }`}
            >
              <div className="flex items-center justify-center h-full">
                <slide.icon
                  className={`h-5 w-5 transition-all duration-300 ${
                    activeSlide === index
                      ? "text-gray-700"
                      : "text-white/70 group-hover:text-white/90"
                  }`}
                />
              </div>

              {/* Tooltip */}
              <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-gray-900/90 text-white px-2 py-1 rounded text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                {slide.title}
              </div>
            </button>
          ))}
        </div>

        {/* Bottom Navigation Arrows */}
        <div className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2 sm:gap-4">
          <button
            onClick={() => swiperRef.current?.swiper?.slidePrev()}
            className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 backdrop-blur-sm text-white rounded-full hover:bg-white/30 transition-all duration-300 flex items-center justify-center"
          >
            <ArrowRight className="w-4 h-4 sm:w-6 sm:h-6" />
          </button>
          <button
            onClick={() => swiperRef.current?.swiper?.slideNext()}
            className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 backdrop-blur-sm text-white rounded-full hover:bg-white/30 transition-all duration-300 flex items-center justify-center"
          >
            <ArrowLeft className="w-4 h-4 sm:w-6 sm:h-6" />
          </button>
        </div>

        {/* Mobile Navigation Dots */}
        <div className="lg:hidden absolute bottom-20 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => swiperRef.current?.swiper?.slideTo(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                activeSlide === index
                  ? "bg-white scale-125"
                  : "bg-white/50 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      </Swiper>

      {/* Menu Overlay */}
      <div
        className={`fixed inset-0 z-30 transition-all duration-500 ease-in-out ${
          isMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/95 to-slate-800/95 backdrop-blur-sm"></div>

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
              width={80}
              height={80}
              className="object-cover rounded-2xl shadow-xl border-2 border-white/20"
              priority
            />
          </div>
        </header>

        {/* Menu Items */}
        <nav className="relative z-40 flex h-[calc(100vh-140px)] items-center justify-center px-6 md:px-8">
          <div className="text-center">
            <ul className="space-y-8 text-3xl md:text-4xl lg:text-5xl font-light text-white">
              <li className="transition-all duration-500 hover:scale-105">
                <a
                  href="/"
                  className="hover:text-blue-400 transition-colors duration-300"
                >
                  الرئيسية
                </a>
              </li>
              <li className="transition-all duration-500 hover:scale-105">
                <a
                  href="/all-courses"
                  className="hover:text-blue-400 transition-colors duration-300"
                >
                  الدورات
                </a>
              </li>
              <li className="transition-all duration-500 hover:scale-105">
                <a
                  href="#about"
                  className="hover:text-blue-400 transition-colors duration-300"
                >
                  من نحن
                </a>
              </li>
              <li className="transition-all duration-500 hover:scale-105">
                <a
                  href="#contact"
                  className="hover:text-blue-400 transition-colors duration-300"
                >
                  اتصل بنا
                </a>
              </li>
            </ul>

            {/* Menu Buttons */}
            <div className="mt-16 space-y-4">
              <Link
                href="/login"
                className="block w-full bg-white text-gray-800 px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-300 hover:shadow-2xl hover:scale-105"
              >
                تسجيل الدخول
              </Link>
              <Link
                href="/signup"
                className="block w-full border-2 border-white text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-300 hover:bg-white hover:text-gray-800"
              >
                إنشاء حساب
              </Link>
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
}
