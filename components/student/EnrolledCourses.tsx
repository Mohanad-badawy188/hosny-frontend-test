"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Eye, Play } from "lucide-react";
import { useRouter } from "next/navigation";
import { EnrolledCourse } from "@/server-actions/student";

interface EnrolledCoursesProps {
  courses: EnrolledCourse[];
}

export default function EnrolledCourses({ courses }: EnrolledCoursesProps) {
  const router = useRouter();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="mb-8"
    >
      <h3 className="text-2xl font-bold text-gray-800 mb-6">دوراتي</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {courses.map((course, index) => (
          <motion.div
            key={course.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 + index * 0.1 }}
            whileHover={{ scale: 1.02 }}
          >
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
              <div className="relative">
                <img
                  src={course.course.thumbnail || "/placeholder.svg"}
                  alt={course.course.title}
                  className="w-full h-48 object-contain"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1">
                  <span className="text-sm font-bold text-[#c44c6b]">
                    {course.progress}%
                  </span>
                </div>
              </div>
              <CardContent className="p-6">
                <h4 className="text-xl font-bold text-gray-800 mb-2">
                  {course.course.title}
                </h4>
                <p className="text-gray-600 mb-4">
                  {course.course.teacher.firstName}{" "}
                  {course.course.teacher.lastName}
                </p>

                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex justify-between text-sm text-gray-600 mb-2">
                    <span>
                      {course.course.totalCompletedLessons} من{" "}
                      {course.course.totalLessons} دروس
                    </span>
                    <span>{course.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] h-2 rounded-full transition-all duration-300"
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    className="w-full bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b]"
                    onClick={() =>
                      router.push(`/student/course/${course.courseId}`)
                    }
                  >
                    <Play className="w-4 h-4 ml-2" />
                    متابعة التعلم
                  </Button>
                  <Button
                    className="w-full bg-gradient-to-r from-[#8b5cf6] to-[#7c3aed] hover:from-[#7c3aed] hover:to-[#8b5cf6]"
                    onClick={() => router.push(`/course/${course.courseId}`)}
                  >
                    <Eye className="w-4 h-4 ml-2" />
                    عرض الدورة
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
