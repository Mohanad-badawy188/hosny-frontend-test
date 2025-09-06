"use client";

import { ArrowRight, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Course, EnrolledCourse } from "@/types/course";

interface VideoHeaderProps {
  course?: Course;
  courseId: string;
  enrolledCourse?: EnrolledCourse;
  onBackToCourse: () => void;
  onLogout: () => void;
}

export default function VideoHeader({
  course,
  courseId,
  onBackToCourse,
  enrolledCourse,
  onLogout,
}: VideoHeaderProps) {
  console.log(course);
  return (
    <div className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-6">
          <div className="flex items-center">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center overflow-hidden">
              <img
                src="/logoo.png"
                alt="Logo"
                className="w-full h-full object-contain scale-150"
              />
            </div>
            <div className="mr-4">
              <h1 className="text-2xl font-bold text-gray-900">
                {course ? course.title : enrolledCourse?.course.title}
              </h1>
              <p className="text-sm text-gray-600">
                بواسطة{" "}
                {course
                  ? course.teacher.firstName
                  : enrolledCourse?.course.teacher.firstName}{" "}
                {course
                  ? course.teacher.lastName
                  : enrolledCourse?.course.teacher.lastName}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {enrolledCourse && (
              <>
                <div className="text-center mr-4">
                  <div className="text-sm font-medium text-gray-900">
                    {enrolledCourse?.progress || 0}%
                  </div>
                  <div className="text-xs text-gray-600">مكتمل</div>
                </div>
                <Progress
                  value={enrolledCourse?.progress || 0}
                  className="w-24"
                  indicatorClassName="bg-gradient-to-r from-[#c44c6b] to-[#ad445f]"
                  rtl={true}
                />
              </>
            )}
            <Button
              variant="outline"
              className="text-gray-600 border-gray-600 hover:bg-gray-50"
              onClick={onBackToCourse}
            >
              <ArrowRight className="w-4 h-4 mr-2" />
              العودة للدورة
            </Button>
            <Button
              variant="outline"
              className="text-red-600 border-red-600 hover:bg-red-50"
              onClick={onLogout}
            >
              <LogOut className="w-4 h-4 mr-2" />
              تسجيل الخروج
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
