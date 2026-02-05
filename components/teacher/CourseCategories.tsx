"use client";

import { useState, useEffect } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { X, Check } from "lucide-react";
import { getCategories } from "@/server-actions/course";
import { Category } from "@/types/course";

interface CourseCategoriesProps {
  selectedCategories: string[];
  setSelectedCategories: (categories: string[]) => void;
}

export default function CourseCategories({
  selectedCategories,
  setSelectedCategories,
}: CourseCategoriesProps) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch categories from API
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setIsLoading(true);
        const data = await getCategories();
        console.log(data);
        setCategories(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "حدث خطأ غير متوقع");
        // Don't set any fallback categories if API fails
        setCategories([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCategories();
  }, []);

  const toggleCategory = (categoryId: string) => {
    if (selectedCategories.includes(categoryId)) {
      setSelectedCategories(
        selectedCategories.filter((id) => id !== categoryId)
      );
    } else {
      setSelectedCategories([...selectedCategories, categoryId]);
    }
  };

  const getCategoryName = (categoryId: string) => {
    return categories.find((cat) => cat.id === categoryId)?.name || categoryId;
  };

  if (isLoading) {
    return (
      <div>
        <Label className="block text-sm font-medium text-gray-700 mb-2">
          تصنيفات الدورة *
        </Label>
        <div className="animate-pulse">
          <div className="h-10 bg-gray-200 rounded-lg mb-4"></div>
          <div className="flex flex-wrap gap-2">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-8 bg-gray-200 rounded-full w-20"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Label className="block text-sm font-medium text-gray-700 mb-2">
        تصنيفات الدورة *
      </Label>

      {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

      {/* Categories Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 mb-4">
        {categories.map((category) => (
          <button
            key={category.id}
            type="button"
            onClick={() => toggleCategory(category.id)}
            className={`p-3 border rounded-lg text-sm transition-all duration-200 flex items-center justify-between ${
              selectedCategories.includes(category.id)
                ? "border-pink-500 bg-pink-50 text-pink-700"
                : "border-gray-300 hover:border-pink-300 hover:bg-pink-50"
            }`}
          >
            <span>{category.name}</span>
            {selectedCategories.includes(category.id) && (
              <Check className="w-4 h-4" />
            )}
          </button>
        ))}
      </div>

      {/* Selected Categories Display */}
      {selectedCategories.length > 0 && (
        <div className="space-y-2">
          <Label className="block text-sm font-medium text-gray-600">
            التصنيفات المختارة:
          </Label>
          <div className="flex flex-wrap gap-2">
            {selectedCategories.map((categoryId) => (
              <Badge
                key={categoryId}
                variant="secondary"
                className="bg-pink-100 text-pink-800 border border-pink-200 px-3 py-1"
              >
                <span>{getCategoryName(categoryId)}</span>
                <button
                  type="button"
                  onClick={() => toggleCategory(categoryId)}
                  className="mr-2 text-pink-600 hover:text-pink-800"
                >
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            ))}
          </div>
        </div>
      )}

      {selectedCategories.length === 0 && categories.length > 0 && (
        <p className="text-gray-500 text-sm">
          اختر تصنيف واحد على الأقل للدورة
        </p>
      )}

      {categories.length === 0 && !isLoading && !error && (
        <p className="text-gray-500 text-sm font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>لا توجد تصنيفات متاحة حالياً</p>
      )}
    </div>
  );
}
