"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter, useParams } from "next/navigation";

import CourseHeader from "@/components/course/CourseHeader";
import CourseBanner from "@/components/course/CourseBanner";
import CourseInfoCards from "@/components/course/CourseInfoCards";
import CourseStatistics from "@/components/course/CourseStatistics";
import CourseContentSection from "@/components/course/CourseContentSection";
import { getCourse, updateCourse } from "@/server-actions/teacher";
import { Course, EditCourseData } from "@/types/course";
import TeacherHeader from "@/components/teacher/TeacherHeader";

export default function CoursePage() {
  const router = useRouter();
  const paramsPromise = useParams();

  const [courseId, setCourseId] = useState<string | null>(null);
  const [courseData, setCourseData] = useState<Course | null>(null);
  const [isLoading, setIsLoading] = useState(true);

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

  // handle edit course

  console.log(courseData);
  if (isLoading && !courseData) {
    return (
      <div
        className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 flex items-center justify-center"
        dir="rtl"
      >
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500 mx-auto mb-4"></div>
          <p className="text-gray-600">جاري تحميل الدورة...</p>
        </div>
      </div>
    );
  }
  if (!courseData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800">Course not found</h1>
        </div>
      </div>
    );
  }
  return (
    <div
      className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50"
      dir="rtl"
    >
      {/* Header */}
      <TeacherHeader
        onCreateCourse={() => {
          router.push("/teacher/create-course");
        }}
      />
      {/* Course Banner */}
      <CourseBanner course={courseData} />

      {/* View Course Button */}
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex justify-end">
          <button
            onClick={() => router.push(`/teacher/course/${courseId}/view`)}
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
    </div>
  );
}
