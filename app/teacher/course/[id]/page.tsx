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
import EditCourseModal from "@/components/teacher/EditCourseModal";
import { toast } from "react-toastify";

export default function CoursePage() {
  const router = useRouter();
  const params = useParams();
  const courseId = params.id as string;

  const [courseData, setCourseData] = useState<Course | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);

  const [showEditCourse, setShowEditCourse] = useState(false);

  const fetchCourse = useCallback(async () => {
    try {
      setIsLoading(true);
      const course = await getCourse(courseId, "ALL");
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
  }, [courseId]);

  // get course by id
  useEffect(() => {
    fetchCourse();
  }, [fetchCourse]);

  // handle edit course

  const handleEditCourse = async (data: EditCourseData) => {
    if (!data || !courseId) return;
    setIsEditing(true);
    try {
      const updateData = {
        title: data.title,
        description: data.description,
        categories: data.categories,
        price: data.price,
        level: data.level,
        duration: data.duration,
      };
      const updatedCourse = await updateCourse(
        courseId,
        updateData,
        data.thumbnail
      );
      setCourseData(updatedCourse);
      setIsEditing(false);
      setShowEditCourse(false);
      toast.success("تم تحديث الدورة بنجاح");
    } catch (error) {
      console.error("Error updating course:", error);
      toast.error("حدث خطأ أثناء تحديث الدورة");
    } finally {
      setIsEditing(false);
    }
  };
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
      <CourseHeader onEditCourse={() => setShowEditCourse(true)} />
      {/* Course Banner */}
      <CourseBanner course={courseData} />
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Course Info */}
        <CourseInfoCards course={courseData} />
        {/* Course Statistics */}
        {/* <CourseStatistics /> */}
        {/* Course Content Section */}
        <CourseContentSection
          modules={courseData?.modules}
          courseId={courseId}
          refetchCourse={fetchCourse}
        />
      </div>

      {/* Edit Course Modal */}
      <EditCourseModal
        isOpen={showEditCourse}
        onClose={() => setShowEditCourse(false)}
        courseData={courseData}
        onSave={handleEditCourse}
        isSaving={isEditing}
      />
    </div>
  );
}
