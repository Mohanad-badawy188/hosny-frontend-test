"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BarChart3, Loader2 } from "lucide-react";
import CourseCard from "./CourseCard";
import AddCourseCard from "./AddCourseCard";
import { Course } from "@/types/course";

interface CoursesSectionProps {
  teacherCourses: Course[];
  onEdit: (course: Course) => void;
  onDelete: (courseId: string) => void;
  onCreateCourse: () => void;
  isLoading?: boolean;
  isLoadingMore?: boolean;
  lastCourseElementRef?: (node: HTMLDivElement | null) => void;
  hasMore?: boolean;
  onStatusChange?: (
    status: "ALL" | "DRAFT" | "PENDING_REVIEW" | "PUBLISHED"
  ) => void;
  currentStatus?: "ALL" | "DRAFT" | "PENDING_REVIEW" | "PUBLISHED";
  refetch: () => void;
}

export default function CoursesSection({
  teacherCourses,
  onEdit,
  onDelete,
  onCreateCourse,
  isLoading = false,
  isLoadingMore = false,
  lastCourseElementRef,
  hasMore = false,
  refetch,
  onStatusChange,
  currentStatus = "ALL",
}: CoursesSectionProps) {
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
        </div>

        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4" style={{ color: '#873b6f' }} />
            <p className="text-gray-600 font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>جاري تحميل الدورات...</p>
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
        <button
          onClick={onCreateCourse}
          className="text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 shadow-lg hover:shadow-xl flex items-center gap-2"
          style={{ backgroundColor: '#873b6f' }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#6d2f5a';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#873b6f';
          }}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          إنشاء دورة جديدة
        </button>
      </div>

      <Tabs
        value={
          currentStatus === "ALL"
            ? "all"
            : currentStatus === "PENDING_REVIEW"
            ? "pendingReview"
            : currentStatus.toLowerCase()
        }
        onValueChange={(value) => {
          const statusMap = {
            all: "ALL" as const,
            draft: "DRAFT" as const,
            pendingReview: "PENDING_REVIEW" as const,
            published: "PUBLISHED" as const,
          };
          onStatusChange?.(statusMap[value as keyof typeof statusMap]);
        }}
        className="w-full"
        dir="rtl"
      >
        <TabsList className="grid w-full grid-cols-4 mb-6">
          <TabsTrigger value="all">جميع الدورات</TabsTrigger>
          <TabsTrigger value="draft">مسودة</TabsTrigger>
          <TabsTrigger value="pendingReview">منشور-غير مؤكد</TabsTrigger>
          <TabsTrigger value="published">منشور-مؤكد</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-0">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teacherCourses.map((course, index) => (
              <div
                key={course.id}
                ref={
                  index === teacherCourses.length - 1
                    ? lastCourseElementRef
                    : null
                }
              >
                <CourseCard
                  course={course}
                  index={index}
                  onEdit={onEdit}
                  onDelete={onDelete}
                  statusDisplayName={getStatusDisplayName(course.status)}
                  refetch={refetch}
                />
              </div>
            ))}
            {teacherCourses.length === 0 && (
              <div className="col-span-full text-center py-12">
                <p className="text-gray-600 mb-4 font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>لا توجد دورات بعد</p>
                <Button
                  onClick={onCreateCourse}
                  className="text-white"
                  style={{ backgroundColor: '#873b6f' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#6d2f5a';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#873b6f';
                  }}
                >
                  إنشاء دورة جديدة
                </Button>
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="draft" className="mt-0">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teacherCourses.map((course, index) => (
              <div
                key={course.id}
                ref={
                  index === teacherCourses.length - 1
                    ? lastCourseElementRef
                    : null
                }
              >
                <CourseCard
                  course={course}
                  index={index}
                  onEdit={onEdit}
                  onDelete={onDelete}
                  statusDisplayName={getStatusDisplayName(course.status)}
                  refetch={refetch}
                />
              </div>
            ))}
            {teacherCourses.length === 0 && (
              <div className="col-span-full text-center py-12">
                <p className="text-gray-600 font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>لا توجد دورات في المسودة</p>
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="pendingReview" className="mt-0">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teacherCourses.map((course, index) => (
              <div
                key={course.id}
                ref={
                  index === teacherCourses.length - 1
                    ? lastCourseElementRef
                    : null
                }
              >
                <CourseCard
                  course={course}
                  index={index}
                  onEdit={onEdit}
                  onDelete={onDelete}
                  statusDisplayName={getStatusDisplayName(course.status)}
                  refetch={refetch}
                />
              </div>
            ))}
            {teacherCourses.length === 0 && (
              <div className="col-span-full text-center py-12">
                <p className="text-gray-600 font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>
                  لا توجد دورات في انتظار المراجعة
                </p>
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="published" className="mt-0">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teacherCourses.map((course, index) => (
              <div
                key={course.id}
                ref={
                  index === teacherCourses.length - 1
                    ? lastCourseElementRef
                    : null
                }
              >
                <CourseCard
                  course={course}
                  index={index}
                  onEdit={onEdit}
                  onDelete={onDelete}
                  statusDisplayName={getStatusDisplayName(course.status)}
                  refetch={refetch}
                />
              </div>
            ))}
            {teacherCourses.length === 0 && (
              <div className="col-span-full text-center py-12">
                <p className="text-gray-600 font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>لا توجد دورات منشورة</p>
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>

      {/* Loader for infinite scroll */}
      {isLoadingMore && (
        <div className="flex justify-center py-6">
          <Loader2 className="w-8 h-8 animate-spin" style={{ color: '#873b6f' }} />
        </div>
      )}
    </motion.div>
  );
}
