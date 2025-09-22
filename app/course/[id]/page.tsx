"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import {
  CourseOverview,
  CourseTabs,
  CoursePreviewCard,
  CourseHeader,
  RelatedCourses,
} from "@/components/course";
import { getCourse, getCourses } from "@/server-actions/course";
import { Course } from "@/types/course";
import { toast } from "sonner";

import { handlePayment, handleTabbyPayment } from "@/server-actions/payment";

export default function CourseOverviewPage() {
  const router = useRouter();
  const params = useParams();
  const courseId = params.id as string;

  const [course, setCourse] = useState<Course | null>(null);
  const [relatedCourses, setRelatedCourses] = useState<Course[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Mock data for modules and reviews (in real app, these would come from API)

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        setIsLoading(true);
        const courseData = await getCourse(courseId);
        setCourse(courseData);
        console.log(courseData);

        // Fetch related courses based on categories
        if (courseData.categories && courseData.categories.length > 0) {
          const categoryIds = courseData.categories.map((cat) => cat.id);
          const relatedCoursesData = await getCourses({
            categories: categoryIds,
            limit: 3,
            sortBy: "rating",
            sortOrder: "desc",
          });

          // Filter out the current course and take only 3 courses
          const filteredRelatedCourses = relatedCoursesData.courses
            .filter((c) => c.id !== courseId)
            .slice(0, 3);

          setRelatedCourses(filteredRelatedCourses);
        }
      } catch (err) {
        console.error("Error fetching course:", err);
        setError("حدث خطأ في تحميل بيانات الدورة");
        toast.error("حدث خطأ في تحميل بيانات الدورة");
      } finally {
        setIsLoading(false);
      }
    };

    if (courseId) {
      fetchCourse();
    }
  }, [courseId]);
  const handleEnrollNow = async () => {
    // Don't allow enrollment if user is already enrolled or is the owner
    if (course?.isEnrolled || course?.isOwner) {
      return;
    }

    try {
      const { transactionUrl } = await handlePayment(courseId);
      console.log(transactionUrl);
      if (transactionUrl) {
        window.location.href = transactionUrl;
      } else {
        router.push(`/student/course/${courseId}`);
      }
    } catch (err) {
      console.error("Error enrolling in course:", err);
      toast.error("حدث خطأ في التسجيل في الدورة");
    }
  };

  const handleEnrollWithTabby = async () => {
    // Don't allow enrollment if user is already enrolled or is the owner
    if (course?.isEnrolled || course?.isOwner) {
      return;
    }

    try {
      const { checkout_url } = await handleTabbyPayment(courseId);
      console.log(checkout_url);
      window.location.href = checkout_url;
    } catch (err) {
      console.error("Error enrolling in course with Tabby:", err);
      toast.error("حدث خطأ في التسجيل في الدورة");
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#c44c6b]/5 via-white to-[#ad445f]/5 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-[#c44c6b] mx-auto"></div>
          <p className="mt-4 text-gray-600">جاري تحميل الدورة...</p>
        </div>
      </div>
    );
  }

  if (error || !course) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#c44c6b]/5 via-white to-[#ad445f]/5 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">حدث خطأ</h2>
          <p className="text-gray-600 mb-4">
            {error || "لم يتم العثور على الدورة"}
          </p>
          <button
            onClick={() => router.back()}
            className="bg-[#c44c6b] text-white px-6 py-2 rounded-lg hover:bg-[#ad445f] transition-colors"
          >
            العودة للدورات
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-[#c44c6b]/5 via-white to-[#ad445f]/5"
      dir="rtl"
    >
      {/* Subtle Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-[#c44c6b]/20 to-[#ad445f]/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-[#ad445f]/20 to-[#c44c6b]/20 rounded-full blur-3xl"></div>
      </div>

      {/* Header */}
      <CourseHeader course={course} />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8 relative z-10">
        {/* Main Layout Grid */}
        <div className="grid lg:grid-cols-3 gap-4 sm:gap-8 items-start">
          <div className="lg:col-span-1 order-1 lg:order-1">
            <CoursePreviewCard
              course={course}
              onEnroll={handleEnrollNow}
              onEnrollWithTabby={handleEnrollWithTabby}
              isEnrolled={course.isEnrolled}
              isOwner={course.isOwner}
            />
          </div>
          {/* Left Column - Course Overview and Tabs */}
          <div className="lg:col-span-2 order-2 lg:order-1">
            {/* Course Overview */}
            <CourseOverview course={course} />

            {/* Course Tabs - Directly under overview */}
            <div className="mt-8">
              <CourseTabs course={course} />
            </div>
          </div>

          {/* Right Column - Course Preview Card */}
        </div>

        {/* Related Courses */}
        {relatedCourses.length > 0 && (
          <section className="mt-12">
            <RelatedCourses courses={relatedCourses} />
          </section>
        )}
      </div>
    </div>
  );
}
