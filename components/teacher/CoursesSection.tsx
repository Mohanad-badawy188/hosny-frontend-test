"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BarChart3, Loader2 } from "lucide-react";
import CourseCard from "./CourseCard";
import AddCourseCard from "./AddCourseCard";
import { Course } from "@/server-actions/teacher";

interface CoursesSectionProps {
  teacherCourses: Course[];
  onEdit: (course: Course) => void;
  onDelete: (courseId: number) => void;
  onSubmitForReview: (courseId: number) => void;
  onCreateCourse: () => void;
  isLoading?: boolean;
}

export default function CoursesSection({
  teacherCourses,
  onEdit,
  onDelete,
  onSubmitForReview,
  onCreateCourse,
  isLoading = false,
}: CoursesSectionProps) {
  const getCoursesByStatus = (status: string) => {
    return teacherCourses.filter((course) => course.status === status);
  };

  const getStatusDisplayName = (status: string) => {
    switch (status) {
      case "DRAFT":
        return "مسودة";
      case "PENDING_REVIEW":
        return "منشور-غير مؤكد";
      case "PUBLISHED":
        return "منشور-مؤكد";
      default:
        return status;
    }
  };

  if (isLoading) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mb-8"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-gray-800">دوراتي</h3>
          <Button variant="outline" disabled>
            <BarChart3 className="w-4 h-4 ml-2" />
            عرض التحليلات
          </Button>
        </div>

        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <Loader2 className="w-8 h-8 animate-spin text-pink-500 mx-auto mb-4" />
            <p className="text-gray-600">جاري تحميل الدورات...</p>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="mb-8"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold text-gray-800">دوراتي</h3>
        <Button variant="outline">
          <BarChart3 className="w-4 h-4 ml-2" />
          عرض التحليلات
        </Button>
      </div>

      <Tabs defaultValue="all" className="w-full" dir="rtl">
        <TabsList className="grid w-full grid-cols-4 mb-6">
          <TabsTrigger value="all">جميع الدورات</TabsTrigger>
          <TabsTrigger value="draft">مسودة</TabsTrigger>
          <TabsTrigger value="pending-review">منشور-غير مؤكد</TabsTrigger>
          <TabsTrigger value="published">منشور-مؤكد</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-0">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teacherCourses.map((course, index) => (
              <CourseCard
                key={course.id}
                course={course}
                index={index}
                onEdit={onEdit}
                onDelete={onDelete}
                onSubmitForReview={onSubmitForReview}
                statusDisplayName={getStatusDisplayName(course.status)}
              />
            ))}
            {teacherCourses.length === 0 && (
              <div className="col-span-full text-center py-12">
                <p className="text-gray-600 mb-4">لا توجد دورات بعد</p>
                <Button
                  onClick={onCreateCourse}
                  className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b] text-white"
                >
                  إنشاء دورة جديدة
                </Button>
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="draft" className="mt-0">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {getCoursesByStatus("DRAFT").map((course, index) => (
              <CourseCard
                key={course.id}
                course={course}
                index={index}
                onEdit={onEdit}
                onDelete={onDelete}
                onSubmitForReview={onSubmitForReview}
                statusDisplayName={getStatusDisplayName(course.status)}
              />
            ))}
            {getCoursesByStatus("DRAFT").length === 0 && (
              <div className="col-span-full text-center py-12">
                <p className="text-gray-600">لا توجد دورات في المسودة</p>
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="pending-review" className="mt-0">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {getCoursesByStatus("PENDING_REVIEW").map((course, index) => (
              <CourseCard
                key={course.id}
                course={course}
                index={index}
                onEdit={onEdit}
                onDelete={onDelete}
                onSubmitForReview={onSubmitForReview}
                statusDisplayName={getStatusDisplayName(course.status)}
              />
            ))}
            <AddCourseCard onClick={onCreateCourse} />
            {getCoursesByStatus("PENDING_REVIEW").length === 0 && (
              <div className="col-span-full text-center py-12">
                <p className="text-gray-600">
                  لا توجد دورات في انتظار المراجعة
                </p>
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="published" className="mt-0">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {getCoursesByStatus("PUBLISHED").map((course, index) => (
              <CourseCard
                key={course.id}
                course={course}
                index={index}
                onEdit={onEdit}
                onDelete={onDelete}
                onSubmitForReview={onSubmitForReview}
                statusDisplayName={getStatusDisplayName(course.status)}
              />
            ))}
            {getCoursesByStatus("PUBLISHED").length === 0 && (
              <div className="col-span-full text-center py-12">
                <p className="text-gray-600">لا توجد دورات منشورة</p>
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}
