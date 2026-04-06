"use client";

import { Category } from "@/types/course";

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
  if (loading) {
    return (
      <div className="mb-12">
        <h3 className="text-3xl font-bold text-gray-800 mb-8 dark:text-zinc-100">
          تصفح حسب الفئة
        </h3>
        <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
          {[...Array(8)].map((_, index) => (
            <div
              key={index}
              className="p-3 rounded-lg border border-gray-200 bg-white/80 animate-pulse dark:border-zinc-600 dark:bg-card/80"
            >
              <div className="h-4 bg-gray-300 rounded mb-2 dark:bg-zinc-600"></div>
              <div className="h-3 bg-gray-300 rounded w-3/4 mx-auto dark:bg-zinc-600"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mb-12">
        <h3 className="text-3xl font-bold text-gray-800 mb-8 dark:text-zinc-100">
          تصفح حسب الفئة
        </h3>
        <div className="text-center py-8">
          <p className="text-red-600 mb-4 dark:text-red-400">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="text-white px-6 py-2 rounded-lg"
            style={{ backgroundColor: '#873b6f' }}
          >
            إعادة المحاولة
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mb-12">
      <h3 className="text-3xl font-bold text-gray-800 mb-8 opacity-100 translate-y-0 transition-all duration-300 dark:text-zinc-100">
        تصفح حسب الفئة
      </h3>
      <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => onCategoryChange(category.id)}
            className={`p-3 rounded-lg border transition-all duration-200 hover:shadow-md hover:-translate-y-1 opacity-100 translate-y-0 ${
              selectedCategory === category.id
                ? "border-[#c44c6b] bg-gradient-to-br from-[#c44c6b]/20 to-[#ad445f]/20 text-[#c44c6b] shadow-lg shadow-[#c44c6b]/25"
                : "border-gray-200 bg-white/80 hover:border-[#c44c6b]/30 hover:bg-gradient-to-br hover:from-[#c44c6b]/5 hover:to-[#ad445f]/5 text-gray-700 hover:text-[#c44c6b] backdrop-blur-sm dark:border-zinc-600 dark:bg-card/80 dark:text-zinc-200 dark:hover:text-[#e891a8]"
            }`}
          >
            <h4 className="font-bold text-sm  text-center leading-tight" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 700, lineHeight: '1.4', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>
              {category.name}
            </h4>
          </button>
        ))}
      </div>
    </div>
  );
}
