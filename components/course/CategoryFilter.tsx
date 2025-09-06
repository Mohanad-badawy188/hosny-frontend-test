"use client";

import { Category } from "@/types/course";
import { Loader2 } from "lucide-react";
import Image from "next/image";

interface CategoryFilterProps {
  categories: Category[];
  selectedCategory: string;
  onCategoryChange: (categoryId: string) => void;
  loading?: boolean;
  error?: string | null;
}

export default function CategoryFilter({
  categories,
  selectedCategory,
  onCategoryChange,
  loading = false,
  error = null,
}: CategoryFilterProps) {
  // Helper function to get category icon
  const getCategoryIcon = (categoryName: string): string => {
    const iconMap: { [key: string]: string } = {
      "تطوير البرمجيات": "💻",
      "الذكاء الاصطناعي": "🤖",
      التصميم: "🎨",
      "الأمن السيبراني": "🔒",
      "تطوير التطبيقات": "📱",
      "علم البيانات": "📊",
      "إدارة الأعمال": "💼",
      "التسويق الرقمي": "📈",
      "جميع الفئات": "📚",
    };

    return iconMap[categoryName] || "📚";
  };

  if (loading) {
    return (
      <div className="mb-12">
        <h3 className="text-3xl font-bold text-gray-800 mb-8">
          تصفح حسب الفئة
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {[...Array(5)].map((_, index) => (
            <div
              key={index}
              className="p-6 rounded-2xl border-2 border-gray-200 bg-white/80 animate-pulse"
            >
              <div className="text-3xl mb-3 bg-gray-300 h-8 rounded"></div>
              <div className="h-4 bg-gray-300 rounded mb-2"></div>
              <div className="h-3 bg-gray-300 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mb-12">
        <h3 className="text-3xl font-bold text-gray-800 mb-8">
          تصفح حسب الفئة
        </h3>
        <div className="text-center py-8">
          <p className="text-red-600 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] text-white px-6 py-2 rounded-lg"
          >
            إعادة المحاولة
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mb-12">
      <h3 className="text-3xl font-bold text-gray-800 mb-8 opacity-100 translate-y-0 transition-all duration-300">
        تصفح حسب الفئة
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => onCategoryChange(category.id)}
            className={`p-6 rounded-2xl border-2 transition-all duration-300 hover:scale-105 opacity-100 translate-y-0 ${
              selectedCategory === category.id
                ? "border-[#c44c6b] bg-gradient-to-br from-[#c44c6b]/20 to-[#ad445f]/20 text-white shadow-2xl shadow-[#c44c6b]/25"
                : "border-gray-200 bg-white/80 hover:border-gray-300 hover:bg-white text-gray-700 hover:text-gray-900 backdrop-blur-sm"
            }`}
          >
            <div className="text-3xl mb-3 flex items-center justify-center">
              {category.image ? (
                <Image
                  height={100}
                  width={100}
                  src={category.image}
                  alt={category.name}
                  className=" object-contain "
                />
              ) : (
                getCategoryIcon(category.name)
              )}
            </div>
            <h4 className="font-bold text-sm mb-2">{category.name}</h4>
            <p className="text-xs opacity-70">
              {category.count ? `${category.count} دورة` : "دورات"}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}
