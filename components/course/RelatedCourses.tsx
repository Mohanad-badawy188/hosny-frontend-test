"use client";

import { Course } from "@/types/course";
import CourseCard from "./CourseCard";
import { useCart } from "@/contexts/CartContext";

interface RelatedCoursesProps {
  courses: Course[];
}

export default function RelatedCourses({ courses }: RelatedCoursesProps) {
  const { addToCart, isInCart, isCourseLoading } = useCart();

  const handleAddToCart = async (courseId: string) => {
    // Prevent multiple clicks
    if (isCourseLoading(courseId) || isInCart(courseId)) {
      return;
    }

    try {
      // Let CartContext handle authentication and errors
      await addToCart(courseId);
    } catch (error) {
      // Error handling is done in CartContext with toast notifications
      console.error("Error in handleAddToCart:", error);
    }
  };

  return (
    <section className="mt-12 sm:mt-16">
      <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8 sm:mb-12 dark:text-zinc-100">دورات ذات صلة</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 sm:gap-y-16">
        {courses.map((course, index) => (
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
    </section>
  );
}
