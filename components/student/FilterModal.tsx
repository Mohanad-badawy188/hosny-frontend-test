"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { X, Filter, Star, Plus } from "lucide-react";

export interface FilterOptions {
  categories: string[];
  dateRange: {
    from: string;
    to: string;
  };
  priceRange: {
    min: number;
    max: number;
  };
  level: string;
  minRating: number;
}

interface FilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyFilters: (filters: FilterOptions) => void;
  currentFilters: FilterOptions;
}

const availableLevels = ["مبتدئ", "متوسط", "متقدم"];

export default function FilterModal({
  isOpen,
  onClose,
  onApplyFilters,
  currentFilters,
}: FilterModalProps) {
  const [filters, setFilters] = useState<FilterOptions>(currentFilters);
  const [newCategory, setNewCategory] = useState("");

  const handleCategoryToggle = (category: string) => {
    setFilters((prev) => ({
      ...prev,
      categories: prev.categories.includes(category)
        ? prev.categories.filter((c) => c !== category)
        : [...prev.categories, category],
    }));
  };

  const handleAddCategory = () => {
    if (
      newCategory.trim() &&
      !filters.categories.includes(newCategory.trim())
    ) {
      setFilters((prev) => ({
        ...prev,
        categories: [...prev.categories, newCategory.trim()],
      }));
      setNewCategory("");
    }
  };

  const handleRemoveCategory = (category: string) => {
    setFilters((prev) => ({
      ...prev,
      categories: prev.categories.filter((c) => c !== category),
    }));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddCategory();
    }
  };

  const handleApplyFilters = () => {
    onApplyFilters(filters);
    onClose();
  };

  const handleResetFilters = () => {
    const resetFilters: FilterOptions = {
      categories: [],
      dateRange: { from: "", to: "" },
      priceRange: { min: 0, max: 1000 },
      level: "",
      minRating: 0,
    };
    setFilters(resetFilters);
    onApplyFilters(resetFilters);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
              <CardTitle className="text-xl font-bold text-gray-800 flex items-center">
                <Filter className="w-5 h-5 ml-2" />
                تصفية متقدمة
              </CardTitle>
              <Button variant="ghost" size="sm" onClick={onClose}>
                <X className="w-4 h-4" />
              </Button>
            </CardHeader>

            <CardContent className="space-y-6">
              {/* Categories */}
              <div>
                <Label className="text-sm font-medium text-gray-700 mb-3 block">
                  التخصصات
                </Label>

                {/* Add Category Input */}
                <div className="flex gap-2 mb-3">
                  <Input
                    type="text"
                    placeholder="أضف تخصص جديد..."
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    onKeyPress={handleKeyPress}
                    className="flex-1"
                  />
                  <Button
                    type="button"
                    size="sm"
                    onClick={handleAddCategory}
                    disabled={!newCategory.trim()}
                    className="bg-[#c44c6b] hover:bg-[#ad445f]"
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>

                {/* Selected Categories */}
                <div className="flex flex-wrap gap-2">
                  {filters.categories.map((category) => (
                    <Badge
                      key={category}
                      variant="default"
                      className="bg-[#c44c6b] text-white cursor-pointer transition-colors hover:bg-[#ad445f]"
                      onClick={() => handleRemoveCategory(category)}
                    >
                      {category}
                      <X className="w-3 h-3 mr-1" />
                    </Badge>
                  ))}
                </div>

                {filters.categories.length === 0 && (
                  <p className="text-sm text-gray-500 mt-2">
                    لم يتم إضافة أي تخصصات بعد
                  </p>
                )}
              </div>

              {/* Price Range */}
              <div>
                <Label className="text-sm font-medium text-gray-700 mb-3  flex items-center">
                  نطاق السعر (ريال)
                </Label>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-xs text-gray-600">
                        الحد الأدنى
                      </Label>
                      <Input
                        type="number"
                        value={filters.priceRange.min}
                        onChange={(e) =>
                          setFilters((prev) => ({
                            ...prev,
                            priceRange: {
                              ...prev.priceRange,
                              min: Number(e.target.value),
                            },
                          }))
                        }
                        className="mt-1"
                        min="0"
                      />
                    </div>
                    <div>
                      <Label className="text-xs text-gray-600">
                        الحد الأقصى
                      </Label>
                      <Input
                        type="number"
                        value={filters.priceRange.max}
                        onChange={(e) =>
                          setFilters((prev) => ({
                            ...prev,
                            priceRange: {
                              ...prev.priceRange,
                              max: Number(e.target.value),
                            },
                          }))
                        }
                        className="mt-1"
                        min="0"
                      />
                    </div>
                  </div>
                  <Slider
                    dir="rtl"
                    value={[filters.priceRange.min, filters.priceRange.max]}
                    onValueChange={(value) =>
                      setFilters((prev) => ({
                        ...prev,
                        priceRange: { min: value[0], max: value[1] },
                      }))
                    }
                    max={filters.priceRange.max || 1000}
                    min={0}
                    step={10}
                    className="w-full"
                  />

                  <div className="flex justify-between text-xs text-gray-600">
                    <span>{filters.priceRange.min} ريال</span>
                    <span>{filters.priceRange.max} ريال</span>
                  </div>
                </div>
              </div>

              {/* Level */}
              <div>
                <Label className="text-sm font-medium text-gray-700 mb-3 block">
                  المستوى
                </Label>
                <Select
                  value={filters.level}
                  onValueChange={(value) =>
                    setFilters((prev) => ({ ...prev, level: value }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="اختر المستوى" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="جميع المستويات">
                      جميع المستويات
                    </SelectItem>
                    {availableLevels.map((level) => (
                      <SelectItem key={level} value={level}>
                        {level}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Rating */}
              <div>
                <Label className="text-sm font-medium text-gray-700 mb-3  flex items-center">
                  <Star className="w-4 h-4 ml-2" />
                  الحد الأدنى للتقييم
                </Label>
                <div className="space-y-4">
                  <Slider
                    dir="rtl"
                    value={[filters.minRating, 5]}
                    onValueChange={(value) =>
                      setFilters((prev) => ({ ...prev, minRating: value[0] }))
                    }
                    max={5}
                    min={0}
                    step={0.1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-gray-600">
                    <span>0</span>
                    <span className="flex items-center">
                      {filters.minRating}{" "}
                      <Star className="w-3 h-3 mr-1 fill-yellow-400 text-yellow-400" />
                    </span>
                    <span>5</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4 border-t">
                <Button
                  variant="outline"
                  onClick={handleResetFilters}
                  className="flex-1"
                >
                  إعادة تعيين
                </Button>
                <Button
                  onClick={handleApplyFilters}
                  className="flex-1 bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b]"
                >
                  تطبيق التصفية
                </Button>
              </div>
            </CardContent>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
