"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Play } from "lucide-react";
import { useRouter } from "next/navigation";
import { EnrolledCourse } from "@/server-actions/student";
import { motion } from "framer-motion";

interface EnrolledCoursesProps {
  courses: EnrolledCourse[];
}

export default function EnrolledCourses({ courses }: EnrolledCoursesProps) {
  const router = useRouter();

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-12">
        <h3 className="text-3xl font-bold text-gray-900">دوراتي</h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
        {courses.map((course, index) => (
          <motion.div
            key={course.id}
            initial={{ opacity: 0, y: 50, rotateY: -15 }}
            animate={{
              opacity: 1,
              y: 0,
              rotateY: 0,
            }}
            transition={{
              duration: 0.8,
              delay: index * 0.2,
              type: "spring",
              stiffness: 100,
            }}
            whileHover={{
              y: -15,
              rotateY: 5,
              boxShadow: "0 25px 50px rgba(0,0,0,0.15)",
            }}
            className="group cursor-pointer perspective-1000 h-full"
          >
            <Card className="overflow-visible border-2 border-[#dbe1e3] shadow-xl hover:shadow-2xl transition-all duration-500 transform-gpu bg-white/80 backdrop-blur-sm h-full flex flex-col rounded-2xl group">
              <CardHeader className="p-3 pb-0 relative">
                <motion.div
                  whileHover={{ scale: 1.05, y: -5 }}
                  transition={{ duration: 0.4 }}
                  className="relative -mt-12 mb-2 -mx-2 rounded-xl overflow-hidden shadow-2xl transform translate-y-0"
                  style={{
                    boxShadow:
                      "0 20px 40px rgba(0, 0, 0, 0.15), 0 0 0 1px rgba(255, 255, 255, 0.1)",
                  }}
                >
                  <img
                    src={course.course.thumbnail || "/placeholder.svg"}
                    alt={course.course.title}
                    className="w-full h-40 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#c44c6b] to-[#ad445f] opacity-20 group-hover:opacity-30 transition-opacity duration-300" />

                  {/* Play Button Overlay */}
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    whileHover={{ scale: 1, opacity: 1 }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center shadow-lg">
                      <Play className="w-6 h-6 text-gray-700 ml-1" />
                    </div>
                  </motion.div>

                  {/* Progress Badge */}
                  <div className="absolute top-4 right-4 bg-white rounded-full px-4 py-1.5 shadow-lg">
                    <span className="text-sm font-bold text-[#873b6f]">
                      {course.progress}%
                    </span>
                  </div>
                </motion.div>
              </CardHeader>
              <CardContent className="p-3 flex-1 flex flex-col gap-1">
                <h4 className="text-base font-bold text-gray-900 line-clamp-2">
                  {course.course.title}
                </h4>
                <div
                  onClick={(e) => {
                    e.stopPropagation();
                    if (course.course.teacher?.id) {
                      router.push(
                        `/teacher-profile/${course.course.teacher.id}`
                      );
                    }
                  }}
                >
                  <span className="inline-flex items-center bg-gray-100 text-gray-700 text-xs font-medium px-3 py-1.5 rounded-full border border-gray-200 transition-all duration-300 group-hover:bg-[#873b6f] group-hover:text-white group-hover:border-[#873b6f]">
                    {course.course.teacher.firstName}{" "}
                    {course.course.teacher.lastName}
                  </span>
                </div>

                {/* Circular Progress Bar */}
                <div className="flex-1 flex items-center gap-3 -mt-3 mb-0">
                  {/* Text Content */}
                  <div className="flex-1 mt-3">
                    <span className="text-xs font-medium text-gray-600">
                      {course.course.totalCompletedLessons} من{" "}
                      {course.course.totalLessons} دروس
                    </span>
                  </div>

                  {/* Circular Progress Indicator */}
                  <div className="relative w-16 h-16 flex-shrink-0 -mt-3">
                    <svg
                      className="w-16 h-16 transform -rotate-90"
                      viewBox="0 0 100 100"
                    >
                      {/* Background circle */}
                      <circle
                        cx="50"
                        cy="50"
                        r="42"
                        fill="none"
                        stroke="#e5e7eb"
                        strokeWidth="10"
                      />
                      <defs>
                        <linearGradient
                          id={`gradient-${course.id}`}
                          x1="0%"
                          y1="0%"
                          x2="100%"
                          y2="0%"
                        >
                          <stop offset="0%" stopColor="#873b6f" />
                          <stop offset="100%" stopColor="#7a3563" />
                        </linearGradient>
                      </defs>
                      {/* Progress circle */}
                      <circle
                        cx="50"
                        cy="50"
                        r="42"
                        fill="none"
                        stroke={`url(#gradient-${course.id})`}
                        strokeWidth="10"
                        strokeLinecap="round"
                        strokeDasharray={`${2 * Math.PI * 42}`}
                        strokeDashoffset={`${
                          2 * Math.PI * 42 * (1 - course.progress / 100)
                        }`}
                        className="transition-all duration-500"
                      />
                    </svg>
                    {/* Percentage in center */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-sm font-bold text-[#873b6f]">
                        {course.progress}%
                      </span>
                    </div>
                  </div>
                </div>
                <Button
                  className="w-full bg-gradient-to-r from-[#873b6f] to-[#7a3563] hover:from-[#7a3563] hover:to-[#873b6f] text-white font-semibold shadow-md hover:shadow-lg transition-all duration-300 mt-1"
                  onClick={() =>
                    router.push(`/student/course/${course.courseId}`)
                  }
                >
                  <Play className="w-4 h-4 ml-2" />
                  متابعة التعلم
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
