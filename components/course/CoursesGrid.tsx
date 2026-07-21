"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CourseCard, BundleCard, SuggestCourseCard } from "./index";
import { Course, Category } from "@/types/course";
import { Loader2 } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { LoginPromptModal } from "../modals/LoginPromptModal";

interface CoursesGridProps {
  courses: Course[];
  categories: Category[];
  viewMode: "grid" | "list";
  loading?: boolean;
  error?: string | null;
  hasMore?: boolean;
  onLoadMore?: () => void;
}

export default function CoursesGrid({
  courses,
  categories,
  viewMode,
  loading = false,
  error = null,
  hasMore = false,
  onLoadMore,
}: CoursesGridProps) {
  const { addToCart } = useCart();
  const [showLoginModal, setShowLoginModal] = useState(false);

  const handleAddToCart = async (courseId: string) => {
    try {
      // Let CartContext handle authentication and errors
      await addToCart(courseId);
    } catch (error) {
      // Error handling is done in CartContext with toast notifications
      // Only show login modal if user is not authenticated (CartContext will redirect)
      // This catch is mainly for any unexpected errors
      console.error("Error in handleAddToCart:", error);
    }
  };

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 mb-4 dark:text-red-400">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="text-white px-6 py-2 rounded-lg"
          style={{ backgroundColor: '#873b6f' }}
        >
          إعادة المحاولة
        </button>
      </div>
    );
  }

  if (courses.length === 0 && !loading) {
    return (
      <div className="flex flex-col items-center py-12">
        <p className="text-gray-600 text-lg font-medium mb-8 dark:text-zinc-300" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>لا توجد دورات متاحة</p>
        <div className="w-full max-w-sm">
          <SuggestCourseCard />
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Courses Grid/List */}
      <div
        className={`${
          viewMode === "grid"
            ? "grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8 sm:gap-y-16"
            : "space-y-16"
        }`}
      >
        {/* Special Bundle Card - Always First */}
        {/* <BundleCard categories={categories} viewMode={viewMode} /> */}

        {/* Regular Course Cards */}
        {courses.map((course, index) => (
          <CourseCard
            key={course.id}
            course={course}
            categories={categories}
            viewMode={viewMode}
            index={index}
            isInView={true}
            onAddToCartClick={handleAddToCart}
            isHomePage={true}
            fastEntrance={true}
          />
        ))}

        {/* Suggest a Course Card - shown once all courses are loaded */}
        {!hasMore && !loading && (
          <SuggestCourseCard index={courses.length} />
        )}
      </div>

      {/* Loading indicator for infinite scroll */}
      {loading && (
        <div className="text-center mt-8">
          <div className="flex items-center justify-center space-x-2 space-x-reverse">
            <Loader2 className="w-6 h-6 animate-spin text-[#c44c6b]" />
            <span className="text-gray-600 dark:text-zinc-300">
              جاري تحميل المزيد من الدورات...
            </span>
          </div>
        </div>
      )}

      {/* Load More Button (optional, for manual loading) */}
      {hasMore && !loading && onLoadMore && (
        <div className="text-center mt-16 opacity-100 translate-y-0 transition-all duration-300">
          <Button
            onClick={onLoadMore}
            variant="outline"
            size="lg"
            className="border-gray-300 bg-transparent hover:bg-gradient-to-r hover:from-[#c44c6b] hover:to-[#ad445f] text-gray-600 hover:text-white hover:border-transparent transition-all duration-300 px-12 py-4 text-lg font-semibold dark:border-zinc-600 dark:text-zinc-300"
          >
            تحميل المزيد من الدورات
          </Button>
        </div>
      )}

      {/* End of results message */}
      {!hasMore && courses.length > 0 && (
        <div className="text-center mt-8 py-4">
          <p className="text-gray-500 dark:text-zinc-400">تم عرض جميع الدورات المتاحة</p>
        </div>
      )}

      {/* Login Prompt Modal */}
      <LoginPromptModal
        open={showLoginModal}
        onOpenChange={setShowLoginModal}
      />
    </>
  );
}
