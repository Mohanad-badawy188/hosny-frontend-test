"use client";

import { Grid3X3, List } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface CourseFiltersProps {
  selectedLevel: string;
  onLevelChange: (level: string) => void;
  sortBy: string;
  onSortChange: (sort: string) => void;
  viewMode: "grid" | "list";
  onViewModeChange: (mode: "grid" | "list") => void;
  coursesCount: number;
}

export default function CourseFilters({
  selectedLevel,
  onLevelChange,
  sortBy,
  onSortChange,
  viewMode,
  onViewModeChange,
  coursesCount,
}: CourseFiltersProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-6 mb-12 p-6 bg-white/80 backdrop-blur-xl rounded-2xl border border-gray-200/50 shadow-2xl opacity-100 translate-y-0 transition-all duration-300">
      <div className="flex items-center space-x-6 space-x-reverse">
        <Select value={selectedLevel} onValueChange={onLevelChange}>
          <SelectTrigger className="w-48 bg-white/80 border-gray-300 text-gray-700">
            <SelectValue placeholder="المستوى" />
          </SelectTrigger>
          <SelectContent className="bg-white border-gray-200">
            <SelectItem value="all">جميع المستويات</SelectItem>
            <SelectItem value="مبتدئ">مبتدئ</SelectItem>
            <SelectItem value="متوسط">متوسط</SelectItem>
            <SelectItem value="متقدم">متقدم</SelectItem>
          </SelectContent>
        </Select>

        <Select value={sortBy} onValueChange={onSortChange}>
          <SelectTrigger className="w-48 bg-white/80 border-gray-300 text-gray-700">
            <SelectValue placeholder="ترتيب حسب" />
          </SelectTrigger>
          <SelectContent className="bg-white border-gray-200">
            <SelectItem value="popular">الأكثر شعبية</SelectItem>
            <SelectItem value="rating">الأعلى تقييماً</SelectItem>
            <SelectItem value="newest">الأحدث</SelectItem>
            <SelectItem value="price-low">السعر: من الأقل</SelectItem>
            <SelectItem value="price-high">السعر: من الأعلى</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center space-x-4 space-x-reverse">
        <span className="text-gray-700 font-semibold">
          {coursesCount} دورة متاحة
        </span>
        <div className="flex border border-gray-300 rounded-xl overflow-hidden bg-white/50">
          <Button
            onClick={() => onViewModeChange("grid")}
            variant={viewMode === "grid" ? "default" : "ghost"}
            size="sm"
            className={`rounded-none ${
              viewMode === "grid"
                ? "bg-gradient-to-r from-[#c44c6b] to-[#ad445f] text-white"
                : "text-gray-600 hover:text-gray-800"
            }`}
          >
            <Grid3X3 className="w-4 h-4" />
          </Button>
          <Button
            onClick={() => onViewModeChange("list")}
            variant={viewMode === "list" ? "default" : "ghost"}
            size="sm"
            className={`rounded-none ${
              viewMode === "list"
                ? "bg-gradient-to-r from-[#c44c6b] to-[#ad445f] text-white"
                : "text-gray-600 hover:text-gray-800"
            }`}
          >
            <List className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
