"use client";

import { useState, useEffect, useMemo, useCallback, Suspense, lazy } from "react";
import { motion } from "framer-motion";
import {
  getCourses,
  getCategories,
  SearchCoursesParams,
} from "@/server-actions/course";
import { Course, Category } from "@/types/course";
import {
  CategoryFilter,
  CoursesGrid,
} from "@/components/course";
import Navbar from "@/components/navbar";

// Lazy load footer like in homepage
const Footer = lazy(() => import("@/components/footer"));

// Loading component for lazy-loaded sections (same as homepage)
const SectionLoader = () => (
  <div className="py-20">
    <div className="container mx-auto px-6">
      <div className="animate-pulse">
        <div className="h-8 bg-gray-200 rounded mb-4"></div>
        <div className="h-4 bg-gray-200 rounded mb-2"></div>
        <div className="h-4 bg-gray-200 rounded w-3/4"></div>
      </div>
    </div>
  </div>
);

export default function AllCoursesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedLevel, setSelectedLevel] = useState("all");
  const [sortBy, setSortBy] = useState("popular");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  // Separate states for different sections
  const [categories, setCategories] = useState<Category[]>([]);
  const [categoriesLoading, setCategoriesLoading] = useState(false);
  const [categoriesError, setCategoriesError] = useState<string | null>(null);

  const [courses, setCourses] = useState<Course[]>([]);
  const [coursesLoading, setCoursesLoading] = useState(false);
  const [coursesError, setCoursesError] = useState<string | null>(null);

  // Infinite scroll states
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [totalCourses, setTotalCourses] = useState(0);

  // Fetch categories on component mount
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setCategoriesLoading(true);
        setCategoriesError(null);
        const categoriesData = await getCategories();
        setCategories(categoriesData);
      } catch (err) {
        console.error("Error fetching categories:", err);
        setCategoriesError("حدث خطأ في تحميل الفئات");
      } finally {
        setCategoriesLoading(false);
      }
    };

    fetchCategories();
  }, []);

  // Reset pagination when filters change
  useEffect(() => {
    setCurrentPage(1);
    setCourses([]);
    setHasMore(true);
  }, [searchQuery, selectedCategory, selectedLevel, sortBy]);

  // Fetch courses with infinite scroll
  const fetchCourses = useCallback(
    async (page: number = 1, append: boolean = false) => {
      try {
        setCoursesLoading(true);
        setCoursesError(null);

        const params: SearchCoursesParams = {
          page,
          limit: 12, // Load 12 courses per page
        };

        if (searchQuery) {
          params.search = searchQuery;
        }

        if (selectedCategory !== "all") {
          params.categories = [selectedCategory];
        }

        if (selectedLevel !== "all") {
          params.level = selectedLevel;
        }

        if (sortBy !== "popular") {
          // Map UI sort options to API sort options
          switch (sortBy) {
            case "rating":
              params.sortBy = "rating";
              params.sortOrder = "desc";
              break;
            case "price-low":
              params.sortBy = "price";
              params.sortOrder = "asc";
              break;
            case "price-high":
              params.sortBy = "price";
              params.sortOrder = "desc";
              break;
            case "newest":
              params.sortBy = "createdAt";
              params.sortOrder = "desc";
              break;
            default:
              // For "popular", we'll sort by students count on client side
              break;
          }
        }

        const coursesData = await getCourses(params);

        if (append) {
          setCourses((prev) => [...prev, ...coursesData.courses]);
        } else {
          setCourses(coursesData.courses);
        }

        setTotalCourses(coursesData.total);
        setHasMore(coursesData.courses.length === 12); // If we got less than 12, we've reached the end
      } catch (err) {
        console.error("Error fetching courses:", err);
        setCoursesError("حدث خطأ في تحميل الدورات");
      } finally {
        setCoursesLoading(false);
      }
    },
    [searchQuery, selectedCategory, selectedLevel, sortBy]
  );

  // Initial courses fetch
  useEffect(() => {
    fetchCourses(1, false);
  }, [fetchCourses]);

  // Load more courses function
  const loadMoreCourses = useCallback(() => {
    if (!coursesLoading && hasMore) {
      const nextPage = currentPage + 1;
      setCurrentPage(nextPage);
      fetchCourses(nextPage, true);
    }
  }, [coursesLoading, hasMore, currentPage, fetchCourses]);

  // Infinite scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + document.documentElement.scrollTop >=
        document.documentElement.offsetHeight - 1000 // Load more when 1000px from bottom
      ) {
        loadMoreCourses();
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [loadMoreCourses]);

  // Memoize sorted courses for better performance
  const sortedCourses = useMemo(() => {
    if (sortBy === "popular") {
      // Sort by students count (popularity) on client side
      return [...courses].sort((a, b) => (b.students || 0) - (a.students || 0));
    }
    return courses;
  }, [courses, sortBy]);

  // Add "all" category to the beginning of categories array
  const allCategories = useMemo(() => {
    const allCategory: Category = {
      id: "all",
      name: "جميع الفئات",
      description: "جميع الدورات",
      image: "",
      icon: "📚",
      count: totalCourses,
      createdAt: "",
      updatedAt: "",
    };
    return [allCategory, ...categories];
  }, [categories, totalCourses]);

  return (
    <div
      className="min-h-screen bg-white"
      dir="rtl"
    >
      {/* Navbar */}
      <Navbar />



      <div className="max-w-7xl mx-auto px-6 py-8 pt-24 relative z-10">
        {/* Categories - Separate loading state */}
        <CategoryFilter
          categories={allCategories}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          loading={categoriesLoading}
          error={categoriesError}
        />


        {/* Courses Grid - Separate loading state */}
        <CoursesGrid
          courses={sortedCourses}
          categories={categories}
          viewMode={viewMode}
          loading={coursesLoading}
          error={coursesError}
          hasMore={hasMore}
          onLoadMore={loadMoreCourses}
        />
      </div>

      {/* Footer - Lazy loaded like homepage */}
      <Suspense fallback={<SectionLoader />}>
        <Footer />
      </Suspense>
    </div>
  );
}
//gadaou.ai
//gadaou