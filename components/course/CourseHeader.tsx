"use client";

import { Course } from "@/types/course";

interface CourseHeaderProps {
  course: Course;
}

export default function CourseHeader({ course }: CourseHeaderProps) {

  return (
    <header className="bg-white shadow-sm border-b dark:border-border dark:bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-6">
          <div className="flex items-center">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center overflow-hidden">
              <img
                src="/logoo.png"
                alt="Logo"
                className="w-full h-full object-cover scale-150"
              />
            </div>
            <div className="mr-4">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-zinc-100">
                {course.title}
              </h1>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
