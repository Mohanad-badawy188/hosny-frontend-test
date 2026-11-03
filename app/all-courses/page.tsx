"use client";

import {
  useState,
  useEffect,
  useMemo,
  useCallback,
  Suspense,
  lazy,
} from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  getCourses,
  getCategories,
  getPublicUniversities,
  PublicUniversity,
  SearchCoursesParams,
} from "@/server-actions/course";
import { Course, Category } from "@/types/course";
import { CoursesGrid } from "@/components/course";
import Navbar from "@/components/navbar";
import { Input } from "@/components/ui/input";
import { Building2, GraduationCap, Search, X } from "lucide-react";

// Lazy load footer like in homepage
const Footer = lazy(() => import("@/components/footer"));

// Loading component for lazy-loaded sections (same as homepage)
const SectionLoader = () => (
  <div className="py-20">
    <div className="container mx-auto px-6">
      <div className="animate-pulse">
        <div className="mb-4 h-8 rounded bg-gray-200 dark:bg-zinc-700"></div>
        <div className="mb-2 h-4 rounded bg-gray-200 dark:bg-zinc-700"></div>
        <div className="h-4 w-3/4 rounded bg-gray-200 dark:bg-zinc-700"></div>
      </div>
    </div>
  </div>
);

function AllCoursesContent() {
  const searchParams = useSearchParams();

  const [searchQuery, setSearchQuery] = useState("");
  /** Local value for search field; debounced into `searchQuery` for API calls */
  const [searchInput, setSearchInput] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedLevel, setSelectedLevel] = useState("all");
  const [sortBy, setSortBy] = useState("popular");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  // University and Field filter states
  const [universities, setUniversities] = useState<PublicUniversity[]>([]);
  const [selectedUniversityId, setSelectedUniversityId] = useState<
    string | null
  >(null);
  const [selectedFieldId, setSelectedFieldId] = useState<string | null>(null);
  const [universitiesLoading, setUniversitiesLoading] = useState(false);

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

  // Read URL params on mount
  useEffect(() => {
    const universityIdFromUrl = searchParams.get("universityId");
    const fieldIdFromUrl = searchParams.get("fieldId");

    if (universityIdFromUrl) {
      setSelectedUniversityId(universityIdFromUrl);
    }
    if (fieldIdFromUrl) {
      setSelectedFieldId(fieldIdFromUrl);
    }
  }, [searchParams]);

  // Debounce name search before updating query used by getCourses
  useEffect(() => {
    const delayMs = searchInput ? 400 : 0;
    const id = setTimeout(() => {
      setSearchQuery(searchInput);
    }, delayMs);
    return () => clearTimeout(id);
  }, [searchInput]);

  // Fetch universities on mount
  useEffect(() => {
    const fetchUniversities = async () => {
      try {
        setUniversitiesLoading(true);
        const response = await getPublicUniversities();
        setUniversities(response.universities);
      } catch (err) {
        console.error("Error fetching universities:", err);
      } finally {
        setUniversitiesLoading(false);
      }
    };

    fetchUniversities();
  }, []);

  // Get available fields based on selected university
  const availableFields = useMemo(() => {
    if (!selectedUniversityId) return [];
    const university = universities.find((u) => u.id === selectedUniversityId);
    return university?.fields || [];
  }, [selectedUniversityId, universities]);

  // Get selected university name for display
  const selectedUniversityName = useMemo(() => {
    if (!selectedUniversityId) return null;
    return (
      universities.find((u) => u.id === selectedUniversityId)?.name || null
    );
  }, [selectedUniversityId, universities]);

  // Get selected field name for display
  const selectedFieldName = useMemo(() => {
    if (!selectedFieldId || !selectedUniversityId) return null;
    const university = universities.find((u) => u.id === selectedUniversityId);
    return (
      university?.fields.find((f) => f.id === selectedFieldId)?.name || null
    );
  }, [selectedFieldId, selectedUniversityId, universities]);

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
  }, [
    searchQuery,
    selectedCategory,
    selectedLevel,
    sortBy,
    selectedUniversityId,
    selectedFieldId,
  ]);

  // Reset field when university changes
  useEffect(() => {
    if (!selectedUniversityId) {
      setSelectedFieldId(null);
    }
  }, [selectedUniversityId]);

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

        // Add university and field filters
        if (selectedUniversityId) {
          params.universityId = selectedUniversityId;
        }

        if (selectedFieldId) {
          params.fieldId = selectedFieldId;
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
    [
      searchQuery,
      selectedCategory,
      selectedLevel,
      sortBy,
      selectedUniversityId,
      selectedFieldId,
    ],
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
    <div className="min-h-screen w-full" dir="rtl">
      {/* Navbar */}
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-6 sm:pb-8 pt-[var(--header-offset-20)] sm:pt-[var(--header-offset-24)] relative z-10">
        {/* University and Field Filters */}
        {universities.length > 0 && (
          <div className="mb-10 sm:mb-16">
            <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center justify-center gap-2 leading-relaxed pt-1 dark:text-zinc-100">
              <Building2 className="w-6 h-6 text-[#873b6f]" />
              <span className="font-extrabold">تصفح حسب الجامعة والتصنيف</span>
            </h3>

            <div className="relative mb-6 group max-w-2xl mx-auto">
              <Search
                className="w-5 h-5 absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none group-focus-within:text-[#873b6f] transition-colors"
                aria-hidden
              />
              <Input
                type="search"
                placeholder="ابحث عن الدورة التي تريدها..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="pr-12 h-12 w-full border-gray-300 bg-white dark:border-border dark:bg-card dark:text-zinc-100 focus-visible:ring-[#873b6f]/30 focus-visible:border-[#873b6f]"
                style={{
                  fontFamily: "Makdessi, Arial, Helvetica, sans-serif",
                  fontWeight: 500,
                  lineHeight: "1.6",
                  wordBreak: "keep-all",
                  overflowWrap: "break-word",
                  WebkitFontSmoothing: "antialiased",
                  textRendering: "optimizeLegibility",
                  unicodeBidi: "embed",
                  fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1',
                }}
                autoComplete="off"
                aria-label="البحث عن دورة بالاسم"
              />
            </div>

            {/* Active Filters Display */}
            {(selectedUniversityName || selectedFieldName) && (
              <div className="flex flex-wrap gap-2 mb-4">
                {selectedUniversityName && (
                  <span
                    className="inline-flex max-w-full min-w-0 items-center gap-1 px-3 py-1 rounded-full text-xs sm:text-sm font-medium bg-[#873b6f]/10 text-[#873b6f] border border-[#873b6f]/20 break-words"
                    style={{
                      fontFamily: "Makdessi, Arial, Helvetica, sans-serif",
                      fontWeight: 500,
                      lineHeight: "1.6",
                      wordBreak: "keep-all",
                      overflowWrap: "break-word",
                      WebkitFontSmoothing: "antialiased",
                      textRendering: "optimizeLegibility",
                      unicodeBidi: "embed",
                      fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1',
                    }}
                  >
                    <Building2 className="w-4 h-4" />
                    <span className="max-w-[10rem] truncate sm:max-w-none sm:whitespace-normal">
                      {selectedUniversityName}
                    </span>
                    <button
                      onClick={() => {
                        setSelectedUniversityId(null);
                        setSelectedFieldId(null);
                      }}
                      className="mr-1 hover:bg-[#873b6f]/20 rounded-full p-0.5"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {selectedFieldName && (
                  <span
                    className="inline-flex max-w-full min-w-0 items-center gap-1 px-3 py-1 rounded-full text-xs sm:text-sm font-medium bg-[#873b6f]/10 text-[#873b6f] border border-[#873b6f]/20 break-words"
                    style={{
                      fontFamily: "Makdessi, Arial, Helvetica, sans-serif",
                      fontWeight: 500,
                      lineHeight: "1.6",
                      wordBreak: "keep-all",
                      overflowWrap: "break-word",
                      WebkitFontSmoothing: "antialiased",
                      textRendering: "optimizeLegibility",
                      unicodeBidi: "embed",
                      fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1',
                    }}
                  >
                    <GraduationCap className="w-4 h-4" />
                    <span className="max-w-[10rem] truncate sm:max-w-none sm:whitespace-normal">
                      {selectedFieldName}
                    </span>
                    <button
                      onClick={() => setSelectedFieldId(null)}
                      className="mr-1 hover:bg-[#873b6f]/20 rounded-full p-0.5"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* University Filter */}
              <div>
                <label
                  className="block text-sm font-medium text-gray-700 mb-2 dark:text-zinc-300"
                  style={{
                    fontFamily: "Makdessi, Arial, Helvetica, sans-serif",
                    fontWeight: 500,
                    lineHeight: "1.6",
                    wordBreak: "keep-all",
                    overflowWrap: "break-word",
                    WebkitFontSmoothing: "antialiased",
                    textRendering: "optimizeLegibility",
                    unicodeBidi: "embed",
                    fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1',
                  }}
                >
                  الجامعة
                </label>
                <select
                  value={selectedUniversityId || ""}
                  onChange={(e) =>
                    setSelectedUniversityId(e.target.value || null)
                  }
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#873b6f] focus:border-[#873b6f] bg-white transition-all font-medium dark:border-border dark:bg-card dark:text-zinc-100"
                  style={{
                    fontFamily: "Makdessi, Arial, Helvetica, sans-serif",
                    fontWeight: 500,
                    lineHeight: "1.6",
                    wordBreak: "keep-all",
                    overflowWrap: "break-word",
                    WebkitFontSmoothing: "antialiased",
                    textRendering: "optimizeLegibility",
                    unicodeBidi: "embed",
                    fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1',
                  }}
                  disabled={universitiesLoading}
                >
                  <option value="">جميع الجامعات</option>
                  {universities.map((university) => (
                    <option key={university.id} value={university.id}>
                      {university.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Field Filter */}
              <div>
                <label
                  className="block text-sm font-medium text-gray-700 mb-2 dark:text-zinc-300"
                  style={{
                    fontFamily: "Makdessi, Arial, Helvetica, sans-serif",
                    fontWeight: 500,
                    lineHeight: "1.6",
                    wordBreak: "keep-all",
                    overflowWrap: "break-word",
                    WebkitFontSmoothing: "antialiased",
                    textRendering: "optimizeLegibility",
                    unicodeBidi: "embed",
                    fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1',
                  }}
                >
                  التصنيف
                </label>
                <select
                  value={selectedFieldId || ""}
                  onChange={(e) => setSelectedFieldId(e.target.value || null)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#873b6f] focus:border-[#873b6f] bg-white transition-all disabled:bg-gray-100 disabled:cursor-not-allowed font-medium dark:border-border dark:bg-card dark:text-zinc-100 dark:disabled:bg-muted"
                  style={{
                    fontFamily: "Makdessi, Arial, Helvetica, sans-serif",
                    fontWeight: 500,
                    lineHeight: "1.6",
                    wordBreak: "keep-all",
                    overflowWrap: "break-word",
                    WebkitFontSmoothing: "antialiased",
                    textRendering: "optimizeLegibility",
                    unicodeBidi: "embed",
                    fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1',
                  }}
                  disabled={
                    !selectedUniversityId || availableFields.length === 0
                  }
                >
                  <option value="">
                    {!selectedUniversityId
                      ? "اختر الجامعة أولاً"
                      : availableFields.length === 0
                        ? "لا توجد تصنيفات"
                        : "جميع التصنيفات"}
                  </option>
                  {availableFields.map((field) => (
                    <option key={field.id} value={field.id}>
                      {field.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Courses Grid - Separate loading state */}
        <div className="mt-8">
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
      </div>

      {/* Footer - Lazy loaded like homepage */}
      <Suspense fallback={<SectionLoader />}>
        <Footer />
      </Suspense>
    </div>
  );
}

export default function AllCoursesPage() {
  return (
    <Suspense fallback={<SectionLoader />}>
      <AllCoursesContent />
    </Suspense>
  );
}
//gadaou.ai
//gadaou
