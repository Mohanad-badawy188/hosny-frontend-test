"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Edit, Trash2, Eye, Upload, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { Course } from "@/types/course";
import { submitCourseForReview } from "@/server-actions/teacher";
import { toast } from "react-toastify";
import { useState } from "react";
import { formatHours } from "../helpers/formatHours";

interface CourseCardProps {
  course: Course;
  index: number;
  onEdit: (course: Course) => void;
  onDelete: (courseId: string) => void;
  statusDisplayName: string;
  refetch: () => void;
}

export default function CourseCard({
  course,
  index,
  onEdit,
  onDelete,
  statusDisplayName,
  refetch,
}: CourseCardProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const getStatusColor = (status: string) => {
    switch (status) {
      case "DRAFT":
        return "bg-gradient-to-r from-[#e9e9e8] to-[#d1d1d0]";
      case "PENDING_REVIEW":
        return "bg-gradient-to-r from-[#a4a4ac] to-[#8a8a92]";
      case "PUBLISHED":
        return "bg-gradient-to-r from-[#c44c6b] to-[#ad445f]";
      default:
        return "bg-gray-500";
    }
  };

  // Mock data for display (since server doesn't provide these yet)
  const onSubmitForReview = async (courseId: string) => {
    try {
      setIsSubmitting(true);
      await submitCourseForReview(courseId);
      toast.success("تم إرسال الدورة للمراجعة");
      refetch();
    } catch (error) {
      console.error(error);
      toast.error("حدث خطأ أثناء إرسال الدورة للمراجعة");
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.6 + index * 0.1 }}
      whileHover={{ scale: 1.02 }}
      className="h-full"
    >
      <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden h-full flex flex-col">
        <div className="relative">
          <img
            src={course.thumbnail || "/placeholder.svg"}
            alt={course.title}
            className="w-full h-48 object-contain"
          />
          <div
            className={`absolute top-4 right-4 ${getStatusColor(
              course.status
            )} text-white rounded-full px-3 py-1 text-sm font-bold`}
          >
            {statusDisplayName}
          </div>
        </div>
        <CardContent className="p-6 flex-1 flex flex-col">
          <h4
            className="text-xl font-bold text-gray-800 mb-2 overflow-hidden text-ellipsis whitespace-nowrap"
            title={course.title}
          >
            {course.title}
          </h4>

          <p
            className="text-gray-600 text-sm mb-4 overflow-hidden text-ellipsis whitespace-nowrap"
            title={course.description}
            style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}
          >
            {course.description}
          </p>

          <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
            <div>
              <span className="text-gray-600">الطلاب: </span>
              <span className="font-bold">{course._count?.enrollments}</span>
            </div>
            <div>
              <span className="text-gray-600">المدة: </span>
              <span className="font-bold">{formatHours(course.duration)}</span>
            </div>
            <div>
              <span className="text-gray-600">التقييم: </span>
              <span className="font-bold">
                {course.rating ? course.rating.toFixed(2) : (0).toFixed(2)}
              </span>
            </div>
            <div>
              <span className="text-gray-600">السعر: </span>
              <span className="font-bold text-green-600">
                {course.price} ريال
              </span>
            </div>
          </div>

          <div className="space-y-2 mt-auto">
            {course.status === "DRAFT" && (
              <Button
                size="sm"
                className="w-full bg-gradient-to-r from-[#5c5c73] to-[#4a4a5c] hover:from-[#4a4a5c] hover:to-[#5c5c73] text-white"
                onClick={() => onSubmitForReview(course.id)}
                disabled={isSubmitting}
              >
                <Upload className="w-4 h-4 ml-1" />
                {isSubmitting ? (
                  <Loader2 className="w-4 h-4 ml-1 animate-spin" />
                ) : (
                  "إرسال للمراجعة"
                )}
              </Button>
            )}
            <div className="flex items-center space-x-2">
              <Button
                size="sm"
                variant="outline"
                className="flex-1"
                onClick={() => router.push(`/teacher/course/${course.id}`)}
              >
                <Eye className="w-4 h-4 ml-1" />
                عرض
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="flex-1"
                onClick={() => onEdit(course)}
              >
                <Edit className="w-4 h-4 ml-1" />
                تعديل
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="text-red-600 hover:text-red-700"
                onClick={() => onDelete(course.id)}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
