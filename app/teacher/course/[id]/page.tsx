"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter, useParams } from "next/navigation";

import CourseHeader from "@/components/course/CourseHeader";
import CourseBanner from "@/components/course/CourseBanner";
import CourseInfoCards from "@/components/course/CourseInfoCards";
import CourseStatistics from "@/components/course/CourseStatistics";
import CourseContentSection from "@/components/course/CourseContentSection";
import {
  getCourse,
  updateCourse,
  enrollStudent,
} from "@/server-actions/teacher";
import { Course, EditCourseData } from "@/types/course";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import EnrollStudentModal from "@/components/modals/EnrollStudentModal";
import { toast } from "react-toastify";
import { Suspense } from "react";

export default function CoursePage() {
  const router = useRouter();
  const paramsPromise = useParams();

  const [courseId, setCourseId] = useState<string | null>(null);
  const [courseData, setCourseData] = useState<Course | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isEnrollModalOpen, setIsEnrollModalOpen] = useState(false);
  const [isEnrolling, setIsEnrolling] = useState(false);

  // Handle async params
  useEffect(() => {
    const getParams = async () => {
      try {
        const params = await Promise.resolve(paramsPromise);
        const id = params.id as string;
        setCourseId(id);
      } catch (error) {
        console.error("Error getting params:", error);
        router.push("/teacher/dashboard");
      }
    };

    getParams();
  }, [paramsPromise, router]);

  const fetchCourse = useCallback(async () => {
    if (!courseId) return;

    try {
      setIsLoading(true);
      const course = await getCourse(courseId);
      if (course) {
        setCourseData(course);
      } else {
        router.push("/teacher/dashboard");
      }
    } catch (error) {
      console.error("Error fetching course:", error);
      router.push("/teacher/dashboard");
    } finally {
      setIsLoading(false);
    }
  }, [courseId, router]);

  // get course by id
  useEffect(() => {
    if (courseId) {
      fetchCourse();
    }
  }, [fetchCourse, courseId]);

  // handle enroll student
  const handleEnrollStudent = async (email: string) => {
    if (!courseId) {
      console.error("handleEnrollStudent: No courseId available");
      return;
    }

    console.log(
      "handleEnrollStudent: Starting enrollment for",
      email,
      "in course",
      courseId
    );

    try {
      setIsEnrolling(true);
      const result = await enrollStudent({
        email,
        courseId,
      });

      console.log("handleEnrollStudent: Received result:", result);

      // Check if the enrollment was successful
      if (result.success) {
        toast.success(result.message);
        fetchCourse();
      } else {
        // Handle server-side error response
        const errorMessage = result.message || "حدث خطأ أثناء تسجيل الطالب";
        console.error(
          "handleEnrollStudent: Server returned error:",
          errorMessage
        );
        toast.error(errorMessage);
        throw new Error(errorMessage);
      }
    } catch (error: any) {
      console.error("handleEnrollStudent: Caught error:", {
        message: error?.message,
        name: error?.name,
        stack: error?.stack,
        email,
        courseId,
      });

      // Extract meaningful error message
      let errorMessage = "حدث خطأ أثناء تسجيل الطالب";

      if (error?.message) {
        errorMessage = error.message;
      } else if (typeof error === "string") {
        errorMessage = error;
      } else if (error?.response?.data?.message) {
        errorMessage = error.response.data.message;
      }

      // Show error toast
      toast.error(errorMessage);

      // Re-throw with meaningful message for the modal
      throw new Error(errorMessage);
    } finally {
      setIsEnrolling(false);
    }
  };

  // handle edit course

  if (isLoading && !courseData) {
    return (
      <div
        className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 flex items-center justify-center dark:bg-none dark:bg-background dark:text-foreground"
        dir="rtl"
      >
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500 mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>جاري تحميل الدورة...</p>
        </div>
      </div>
    );
  }
  if (!courseData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 flex items-center justify-center dark:bg-none dark:bg-background dark:text-foreground">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800">Course not found</h1>
        </div>
      </div>
    );
  }
  return (
    <div
      className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 dark:bg-none dark:bg-background dark:text-foreground"
      dir="rtl"
    >
      {/* Navbar */}
      <Navbar />
      {/* Course Banner */}
      <CourseBanner course={courseData} />

      {/* Action Buttons */}
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex justify-end gap-3">
          <button
            onClick={() => setIsEnrollModalOpen(true)}
            className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors font-medium flex items-center gap-2"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"
              />
            </svg>
            تسجيل طالب
          </button>
          <button
            onClick={() => router.push(`/teacher/course/${courseId}/students`)}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center gap-2"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"
              />
            </svg>
            عرض الطلاب
          </button>
          <button
            onClick={() => router.push(`/course/${courseId}`)}
            className="bg-[#c44c6b] text-white px-6 py-3 rounded-lg hover:bg-[#ad445f] transition-colors font-medium flex items-center gap-2"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
              />
            </svg>
            عرض الدورة
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Course Info */}
        <CourseInfoCards course={courseData} />
        {/* Course Statistics */}
        {/* <CourseStatistics /> */}
        {/* Course Content Section */}
        <CourseContentSection
          modules={courseData?.modules}
          courseId={courseId!}
          refetchCourse={fetchCourse}
        />
      </div>

      {/* Enroll Student Modal */}
      <EnrollStudentModal
        isOpen={isEnrollModalOpen}
        onClose={() => setIsEnrollModalOpen(false)}
        onEnroll={handleEnrollStudent}
        isEnrolling={isEnrolling}
      />

      {/* Footer */}
      <Suspense fallback={<div className="h-32 bg-gray-900"></div>}>
        <Footer />
      </Suspense>
    </div>
  );
}
