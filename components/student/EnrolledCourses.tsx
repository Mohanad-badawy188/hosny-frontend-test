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
    <div className="mb-8">
      <h3 className="text-2xl font-bold text-gray-800 mb-16">دوراتي</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
            <Card className="overflow-visible border-2 border-[#dbe1e3] shadow-xl hover:shadow-2xl transition-all duration-500 transform-gpu bg-white/80 backdrop-blur-sm h-full flex flex-col rounded-2xl">
              <CardHeader className="p-4 pb-0 relative">
                <motion.div
                  whileHover={{ scale: 1.05, y: -5 }}
                  transition={{ duration: 0.4 }}
                  className="relative -mt-12 mb-4 -mx-2 rounded-xl overflow-hidden shadow-2xl transform translate-y-0"
                  style={{
                    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15), 0 0 0 1px rgba(255, 255, 255, 0.1)',
                  }}
                >
                  <img
                    src={course.course.thumbnail || "/placeholder.svg"}
                    alt={course.course.title}
                    className="w-full h-56 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#873b6f] to-[#7a3563] opacity-20 group-hover:opacity-30 transition-opacity duration-300" />
                  
                  {/* Progress Badge */}
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1">
                    <span className="text-sm font-bold text-[#873b6f]">
                      {course.progress}%
                    </span>
                  </div>
                </motion.div>
              </CardHeader>
              <CardContent className="p-5 flex-1">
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
                      className="bg-gradient-to-r from-[#873b6f] to-[#7a3563] h-2 rounded-full transition-all duration-300"
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    className="w-full bg-gradient-to-r from-[#873b6f] to-[#7a3563] hover:from-[#7a3563] hover:to-[#873b6f]"
                    onClick={() =>
                      router.push(`/student/course/${course.courseId}`)
                    }
                  >
                    <Play className="w-4 h-4 ml-2" />
                    متابعة التعلم
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
