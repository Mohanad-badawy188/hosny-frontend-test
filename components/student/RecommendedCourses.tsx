"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  Filter,
  ShoppingCart,
  Star,
  Loader2,
  Eye,
  Play,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useEffect, useCallback } from "react";
import { Course } from "@/types/course";
import FilterModal, { FilterOptions } from "./FilterModal";
import {
  getRecommendedCourses,
  RecommendedCourse,
} from "@/server-actions/student";
import { toast } from "react-toastify";
import { formatLessonDuration } from "../helpers/formatHours";
import {
  formatMoney,
  formatPriceWithDiscountPercentage,
} from "../helpers/formatMoney";
import { handlePayment } from "@/server-actions/payment";

export default function RecommendedCourses() {
  const [recommendedCourses, setRecommendedCourses] = useState<
    RecommendedCourse[]
  >([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [studentYear, setStudentYear] = useState("");
  const [enrolledCategories, setEnrolledCategories] = useState<string[]>([]);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isEnrolling, setIsEnrolling] = useState(false);
  const [currentFilters, setCurrentFilters] = useState<FilterOptions>({
    categories: [],
    dateRange: { from: "", to: "" },
    priceRange: { min: 0, max: 1000 },
    level: "",
    minRating: 0,
  });

  const router = useRouter();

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

  const enrollCourse = async (courseId: string) => {
    // Don't allow enrollment if user is already enrolled or is the owner

    try {
      const { transactionUrl } = await handlePayment(courseId);
      console.log(transactionUrl);
      window.location.href = transactionUrl;
    } catch (err) {
      console.error("Error enrolling in course:", err);
      toast.error("حدث خطأ في التسجيل في الدورة");
    }
  };
  console.log(filteredCourses);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8 }}
    >
      <div className=" sm:flex items-center justify-between mb-6">
        <div>
          <h3 className="text-2xl font-bold text-gray-800 mb-5 lg:mb-0">
            الدورات الموصى بها
          </h3>
        </div>
        <div className="flex items-center justify-between sm:justify-start space-x-4">
          <div className="relative">
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              placeholder="البحث عن دورة..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pr-10 w-64"
            />
          </div>
          <Button variant="outline" onClick={() => setIsFilterModalOpen(true)}>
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
          <p className="text-gray-500 text-lg">لا توجد دورات موصى بها</p>
          <p className="text-gray-400 text-sm mt-2">
            جرب تغيير معايير البحث أو التصفية
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 + index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                <div className="relative">
                  <img
                    src={course.thumbnail || "/placeholder.svg"}
                    alt={course.title}
                    className="w-full h-48 object-contain"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1">
                    <div className="flex items-center gap-1">
                      <span className="text-base font-bold text-green-600">
                        {course.discountPercentage && course.price
                          ? formatPriceWithDiscountPercentage(
                              course.price,
                              course.discountPercentage
                            ).currentPrice
                          : formatMoney(course.price)}
                      </span>
                      <img src="/SAR.svg" alt="SAR" className="w-4 h-4" />
                    </div>
                  </div>
                  {/* Recommendation Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#595967f7] text-white text-xs px-2 py-1 rounded-full mt-1 block">
                      {course?.level || "عام"}
                    </span>
                  </div>
                  {/* Discount Badge */}
                  {course.price && course.discountPercentage && (
                    <div className="absolute bottom-4 right-4">
                      <Badge className="bg-gradient-to-r from-red-600 to-pink-600 text-white font-bold text-xs">
                        {
                          formatPriceWithDiscountPercentage(
                            course.price,
                            course.discountPercentage
                          ).discountText
                        }
                      </Badge>
                    </div>
                  )}
                </div>
                <CardContent className="p-6">
                  <h4 className="text-xl font-bold text-gray-800 mb-2">
                    {course.title}
                  </h4>
                  <p className="text-gray-600 mb-2">
                    {course.teacher.firstName} {course.teacher.lastName}
                  </p>
                  <div className="flex items-center space-x-2 space-x-reverse mb-4">
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                      {formatLessonDuration(course.totalDuration)}
                    </span>
                    {course.categories && course.categories.length > 0 && (
                      <>
                        {course.categories
                          .slice(0, 2)
                          .map((category, index) => (
                            <span
                              key={category.id}
                              className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
                            >
                              {category.name}
                            </span>
                          ))}
                        {course.categories.length > 2 && (
                          <span className="text-xs bg-gray-200 text-gray-500 px-2 py-1 rounded">
                            +{course.categories.length - 2} أكثر
                          </span>
                        )}
                      </>
                    )}
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span className="text-sm text-gray-600">
                        {course.rating?.toFixed(2) || (0).toFixed(2)}
                      </span>
                    </div>
                    <span className="text-sm text-gray-600">
                      {course._count?.enrollments || 0} طالب
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      disabled={isEnrolling}
                      className="w-full bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b]"
                      onClick={() => router.push(`/course/${course.id}`)}
                    >
                      {isEnrolling ? (
                        <Loader2 className="animate-spin h-4 w-4 ml-2" />
                      ) : (
                        <>
                          <Eye className="w-4 h-4 ml-2" />
                          عرض الدورة
                        </>
                      )}
                    </Button>
                    <Button
                      disabled={isEnrolling}
                      className="w-full bg-gradient-to-r from-[#8b5cf6] to-[#7c3aed] hover:from-[#7c3aed] hover:to-[#8b5cf6]"
                      onClick={() => enrollCourse(course.id)}
                    >
                      <ShoppingCart className="w-4 h-4 ml-2" />
                      شراء الدورة
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      <FilterModal
        isOpen={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
        onApplyFilters={handleApplyFilters}
        currentFilters={currentFilters}
      />
    </motion.div>
  );
}
