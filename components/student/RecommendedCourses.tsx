"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Search,
  Filter,
  Loader2,
} from "lucide-react";
import { useState, useEffect, useCallback } from "react";
import { Course } from "@/types/course";
import FilterModal, { FilterOptions } from "./FilterModal";
import {
  getRecommendedCourses,
  RecommendedCourse,
} from "@/server-actions/student";
import { toast } from "react-toastify";
import { CourseCard } from "@/components/course";
import { useCart } from "@/contexts/CartContext";

export default function RecommendedCourses() {
  const { addToCart } = useCart();
  const [recommendedCourses, setRecommendedCourses] = useState<
    RecommendedCourse[]
  >([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [studentYear, setStudentYear] = useState("");
  const [enrolledCategories, setEnrolledCategories] = useState<string[]>([]);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [currentFilters, setCurrentFilters] = useState<FilterOptions>({
    categories: [],
    dateRange: { from: "", to: "" },
    priceRange: { min: 0, max: 1000 },
    level: "",
    minRating: 0,
  });

  const fetchRecommendedCourses = useCallback(
    async (filters?: FilterOptions) => {
      try {
        setIsLoading(true);

        // Use the passed filters or current filters, and always use current searchQuery
        const activeFilters = filters || currentFilters;

        // Convert FilterOptions to API parameters
        const rawParams = {
          search: searchQuery || undefined,
          categories: activeFilters.categories,
          level:
            activeFilters.level === "جميع المستويات"
              ? undefined
              : activeFilters.level,
          minPrice: activeFilters.priceRange.min,
          maxPrice: activeFilters.priceRange.max,
          minRating: activeFilters.minRating,
          sortBy: "rating" as const,
          sortOrder: "desc" as const,
          page: 1,
          limit: 20,
          excludeEnrolled: true,
        };

        // Filter out falsy values and empty arrays
        const apiParams = Object.fromEntries(
          Object.entries(rawParams).filter(([key, value]) => {
            if (value === undefined || value === null || value === "")
              return false;
            if (Array.isArray(value) && value.length === 0) return false;
            if (
              typeof value === "number" &&
              value === 0 &&
              key !== "page" &&
              key !== "limit"
            )
              return false;
            return true;
          })
        );

        console.log("Fetching with params:", apiParams);

        const response = await getRecommendedCourses(apiParams);
        console.log("Response:", response);
        setRecommendedCourses(response.courses);
      } catch (error) {
        console.error("Error fetching recommended courses:", error);
        toast.error("حدث خطأ أثناء جلب الدورات الموصى بها");
      } finally {
        setIsLoading(false);
      }
    },
    [searchQuery, currentFilters]
  );

  // Fetch courses when filters or search query changes
  useEffect(() => {
    const timeoutId = setTimeout(
      () => {
        fetchRecommendedCourses();
      },
      searchQuery ? 500 : 0
    ); // Only debounce for search queries

    return () => clearTimeout(timeoutId);
  }, [fetchRecommendedCourses]); // Include fetchRecommendedCourses in dependencies

  const handleApplyFilters = (filters: FilterOptions) => {
    setCurrentFilters(filters);
    // The useEffect will automatically trigger a re-fetch when currentFilters changes
  };

  const handleAddToCart = async (courseId: string) => {
    try {
      // Let CartContext handle authentication and errors
      await addToCart(courseId);
    } catch (error) {
      // Error handling is done in CartContext with toast notifications
      console.error("Error in handleAddToCart:", error);
    }
  };

  const filteredCourses = recommendedCourses.filter((course) => {
    // Apply date filter client-side since API might not support it yet
    if (currentFilters.dateRange.from || currentFilters.dateRange.to) {
      const courseDate = new Date(course.createdAt);
      if (currentFilters.dateRange.from) {
        const fromDate = new Date(currentFilters.dateRange.from);
        if (courseDate < fromDate) return false;
      }
      if (currentFilters.dateRange.to) {
        const toDate = new Date(currentFilters.dateRange.to);
        if (courseDate > toDate) return false;
      }
    }

    return true;
  });

  console.log(filteredCourses);
  return (
    <div>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-16 gap-4">
        <h3 className="text-3xl font-bold text-gray-900 dark:text-zinc-100">
          الدورات الموصى بها
        </h3>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:flex-initial">
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 dark:text-zinc-500" />
            <Input
              placeholder="البحث عن دورة..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pr-10 w-full sm:w-64 border-gray-300 focus:border-[#873b6f] focus:ring-[#873b6f] dark:border-border dark:bg-card dark:text-zinc-100"
            />
          </div>
          <Button 
            variant="outline" 
            onClick={() => setIsFilterModalOpen(true)}
            className="border-gray-300 hover:bg-gray-50 hover:border-[#873b6f] dark:border-zinc-600 dark:hover:bg-zinc-800 dark:hover:border-[#d4a5cf]"
          >
            <Filter className="w-4 h-4 ml-2" />
            تصفية
          </Button>
        </div>
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center h-64">
          <Loader2 className="animate-spin h-8 w-8 text-[#c44c6b]" />
        </div>
      ) : filteredCourses.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg font-medium dark:text-zinc-400" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>لا توجد دورات موصى بها</p>
          <p className="text-gray-400 text-sm mt-2 font-medium dark:text-zinc-500" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>
            جرب تغيير معايير البحث أو التصفية
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 gap-y-16">
          {filteredCourses.map((course, index) => (
            <CourseCard
              key={course.id}
              course={course}
              categories={[]}
              viewMode="grid"
              index={1 + index}
              isInView={true}
              onAddToCartClick={handleAddToCart}
              isHomePage={true}
            />
          ))}
        </div>
      )}

      <FilterModal
        isOpen={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
        onApplyFilters={handleApplyFilters}
        currentFilters={currentFilters}
      />
    </div>
  );
}
