"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { CourseOverview, CourseTabs } from "@/components/course";
import { getCourse, getMyCourses } from "@/server-actions/teacher";
import { Course } from "@/types/course";
import { toast } from "sonner";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import {
  formatMoney,
  formatPriceWithDiscountPercentage,
} from "@/components/helpers/formatMoney";
import { Suspense } from "react";

export default function TeacherCourseViewPage() {
  const router = useRouter();
  const params = useParams();
  const courseId = params.id as string;

  const [course, setCourse] = useState<Course | null>(null);
  const [relatedCourses, setRelatedCourses] = useState<Course[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        setIsLoading(true);
        const courseData = await getCourse(courseId);
        setCourse(courseData);

        // Fetch related courses from teacher's own courses
        if (courseData.categories && courseData.categories.length > 0) {
          const categoryIds = courseData.categories.map((cat) => cat.id);
          const relatedCoursesData = await getMyCourses({
            category: categoryIds[0], // Use first category for filtering
            limit: 3,
            sortBy: "createdAt",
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

  const handleEditCourse = () => {
    router.push(`/teacher/course/${courseId}`);
  };

  const handleManageContent = () => {
    router.push(`/teacher/course/${courseId}`);
  };
  console.log(course);
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#c44c6b]/5 via-white to-[#ad445f]/5 flex items-center justify-center dark:bg-none dark:bg-background dark:text-foreground">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-[#c44c6b] mx-auto"></div>
          <p className="mt-4 text-gray-600 font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>جاري تحميل الدورة...</p>
        </div>
      </div>
    );
  }

  if (error || !course) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#c44c6b]/5 via-white to-[#ad445f]/5 flex items-center justify-center dark:bg-none dark:bg-background dark:text-foreground">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>حدث خطأ</h2>
          <p className="text-gray-600 mb-4 font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>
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
      className="min-h-screen bg-gradient-to-br from-[#c44c6b]/5 via-white to-[#ad445f]/5 dark:bg-none dark:bg-background dark:text-foreground"
      dir="rtl"
    >
      {/* Subtle Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -right-20 sm:-top-40 sm:-right-40 w-40 h-40 sm:w-80 sm:h-80 bg-gradient-to-br from-[#c44c6b]/20 to-[#ad445f]/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-20 -left-20 sm:-bottom-40 sm:-left-40 w-40 h-40 sm:w-80 sm:h-80 bg-gradient-to-br from-[#ad445f]/20 to-[#c44c6b]/20 rounded-full blur-3xl"></div>
      </div>

      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8 relative z-10">
        {/* Main Layout Grid */}
        <div className="grid lg:grid-cols-3 gap-4 sm:gap-8 items-start">
          {/* Left Column - Course Overview and Tabs */}
          <div className="lg:col-span-2 order-2 lg:order-1">
            {/* Course Overview */}
            <CourseOverview course={course} />

            {/* Course Tabs - Directly under overview */}
            <div className="mt-8">
              <CourseTabs course={course} />
            </div>
          </div>

          {/* Right Column - Teacher Course Preview Card */}
          <div className="lg:col-span-1 order-1 lg:order-2">
            <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 sticky top-8">
              <div className="text-center mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  إدارة الدورة
                </h3>
                <p className="text-gray-600 text-sm">
                  عرض الدورة كما يراها الطلاب
                </p>
              </div>

              {/* Course Status */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">
                    حالة الدورة:
                  </span>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      course.status === "PUBLISHED"
                        ? "bg-green-100 text-green-800"
                        : course.status === "PENDING_REVIEW"
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    {course.status === "PUBLISHED"
                      ? "منشورة"
                      : course.status === "PENDING_REVIEW"
                      ? "قيد المراجعة"
                      : "مسودة"}
                  </span>
                </div>
              </div>

              {/* Course Stats */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">عدد الطلاب:</span>
                  <span className="font-medium">
                    {course._count?.enrollments || course.students || 0}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">التقييم:</span>
                  <span className="font-medium flex items-center gap-1">
                    {(course.rating || 0).toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">عدد الدروس:</span>
                  <span className="font-medium">
                    {course.modules?.reduce(
                      (total, module) => total + (module.lessons?.length || 0),
                      0
                    ) || 0}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <button
                  onClick={handleEditCourse}
                  className="w-full bg-[#c44c6b] text-white py-3 px-4 rounded-lg hover:bg-[#ad445f] transition-colors font-medium"
                >
                  تعديل الدورة
                </button>
                <button
                  onClick={handleManageContent}
                  className="w-full bg-white border border-[#c44c6b] text-[#c44c6b] py-3 px-4 rounded-lg hover:bg-[#c44c6b] hover:text-white transition-colors font-medium"
                >
                  إدارة المحتوى
                </button>
                <button
                  onClick={() =>
                    router.push(`/teacher/course/${courseId}/video`)
                  }
                  className="w-full bg-gray-100 text-gray-700 py-3 px-4 rounded-lg hover:bg-gray-200 transition-colors font-medium"
                >
                  عرض الفيديوهات
                </button>
              </div>

              {/* Course Info */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">السعر:</span>
                    <div className="flex items-center gap-1">
                      <span className="font-bold text-lg text-[#c44c6b]">
                        {formatMoney(course.price)}
                      </span>
                      <img src="/SAR.svg" alt="SAR" className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">الخصم:</span>
                    <span className="font-medium flex items-center gap-1">
                      {
                        formatPriceWithDiscountPercentage(
                          course.price,
                          course.discountPercentage || 0,
                          false
                        ).discountText
                      }
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">
                      السعر بعد الخصم:
                    </span>
                    <span className="font-medium">
                      {
                        formatPriceWithDiscountPercentage(
                          course.price,
                          course.discountPercentage || 0,
                          true
                        ).currentPrice
                      }
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">المستوى:</span>
                    <span className="font-medium">{course.level}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">اللغة:</span>
                    <span className="font-medium">{course.language}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Courses */}
        {relatedCourses.length > 0 && (
          <section className="mt-12">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                دورات أخرى لك
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedCourses.map((relatedCourse) => (
                <div
                  key={relatedCourse.id}
                  className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow cursor-pointer"
                  onClick={() =>
                    router.push(`/teacher/course/${relatedCourse.id}/view`)
                  }
                >
                  <div className="aspect-video bg-gray-200 relative">
                    {relatedCourse.thumbnail && (
                      <img
                        src={relatedCourse.thumbnail}
                        alt={relatedCourse.title}
                        className="w-full h-full object-contain"
                      />
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-lg text-gray-900 mb-2 line-clamp-2">
                      {relatedCourse.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                      {relatedCourse.description}
                    </p>
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-[#c44c6b]">
                        {relatedCourse.price} ريال
                      </span>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          relatedCourse.status === "PUBLISHED"
                            ? "bg-green-100 text-green-800"
                            : relatedCourse.status === "PENDING_REVIEW"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {relatedCourse.status === "PUBLISHED"
                          ? "منشورة"
                          : relatedCourse.status === "PENDING_REVIEW"
                          ? "قيد المراجعة"
                          : "مسودة"}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Footer */}
      <Suspense fallback={<div className="h-32 bg-gray-900"></div>}>
        <Footer />
      </Suspense>
    </div>
  );
}
