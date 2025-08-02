"use client";

import { useRouter } from "next/navigation";
import { Search, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import { motion } from "framer-motion";

interface AllCoursesHeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export default function AllCoursesHeader({
  searchQuery,
  onSearchChange,
}: AllCoursesHeaderProps) {
  const router = useRouter();

  return (
    <>
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-xl border-b border-gray-200/50 sticky top-0 z-50 shadow-2xl">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 space-x-reverse">
              <div className="w-16 h-16 relative">
                <Image
                  src="/logoo.png"
                  alt="شعار"
                  fill
                  className="object-cover rounded-lg shadow-lg border border-white/40 scale-110"
                />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-[#c44c6b] to-[#ad445f] bg-clip-text text-transparent">
                  جميع الدورات
                </h1>
                <p className="text-sm text-gray-600">
                  اكتشف أكثر من 150+ دورة تعليمية
                </p>
              </div>
            </div>
            <Button
              onClick={() => router.back()}
              variant="outline"
              className="border-gray-300 bg-transparent hover:bg-gradient-to-r hover:from-[#c44c6b] hover:to-[#ad445f] text-gray-600 hover:text-white transition-all duration-300"
            >
              <ArrowRight className="w-4 h-4 mr-1" />
              العودة للرئيسية
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-l from-[#c44c6b]/20 via-white/40 to-[#ad445f]/20"></div>

        {/* Hero Section Floating Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.img
            src="/float.png"
            alt="float"
            className="absolute top-8 left-1/4 w-20 opacity-25 pointer-events-none select-none"
            animate={{ y: [-8, 8, -8], x: [-4, 4, -4], rotate: [0, 3, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.img
            src="/float.png"
            alt="float"
            className="absolute top-1/2 right-1/3 w-16 opacity-15 pointer-events-none select-none"
            animate={{ y: [6, -6, 6], x: [3, -3, 3], rotate: [0, -2, 0] }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
          />
          <motion.img
            src="/float.png"
            alt="float"
            className="absolute bottom-8 left-1/3 w-28 opacity-20 pointer-events-none select-none"
            animate={{ y: [-10, 10, -10], x: [-5, 5, -5], rotate: [0, 4, 0] }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2,
            }}
          />
          <motion.img
            src="/float.png"
            alt="float"
            className="absolute top-1/4 right-1/4 w-12 opacity-10 pointer-events-none select-none"
            animate={{ y: [4, -4, 4], x: [2, -2, 2], rotate: [0, -1, 0] }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5,
            }}
          />
          <motion.img
            src="/float.png"
            alt="float"
            className="absolute bottom-1/4 left-1/4 w-24 opacity-18 pointer-events-none select-none"
            animate={{ y: [-12, 12, -12], x: [-6, 6, -6], rotate: [0, 5, 0] }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1.5,
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <div className="opacity-100 translate-y-0 transition-all duration-300">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight py-4 bg-gradient-to-r from-[#c44c6b] to-[#ad445f] bg-clip-text text-transparent">
              ابدأ رحلتك التعليمية اليوم
            </h2>
            <p className="text-lg md:text-xl text-gray-700 mb-10 max-w-3xl mx-auto leading-relaxed">
              اختر من بين مئات الدورات المتخصصة في مختلف المجالات التقنية
              والإبداعية
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto relative group">
              <Search className="w-6 h-6 absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 group-focus-within:text-[#c44c6b] transition-colors duration-300" />
              <Input
                placeholder="ابحث عن الدورة التي تريدها..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="pr-14 h-16 text-lg border-gray-300 bg-white/80 backdrop-blur-sm text-gray-800 placeholder-gray-500 focus:border-[#c44c6b] focus:ring-[#c44c6b]/20 transition-all duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#c44c6b]/20 to-[#ad445f]/20 rounded-lg opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 -z-10 blur-xl"></div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
