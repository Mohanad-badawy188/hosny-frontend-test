"use client";

import { Star, Users, Clock, BookOpen, Globe } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Award, TrendingUp } from "lucide-react";
import { Course } from "@/types/course";
import { formatHours } from "../helpers/formatHours";

interface CourseOverviewProps {
  course: Course;
}

export default function CourseOverview({ course }: CourseOverviewProps) {
  return (
    <div>
      {/* Breadcrumb */}
      <div className="flex items-center space-x-2 space-x-reverse text-sm text-gray-500 mb-4">
        <span>الدورات</span>
        <span>•</span>
        <div className="flex flex-wrap mx-2">
          {course.categories.map((item) => (
            <Badge
              key={item.id}
              variant="outline"
              className="border-[#c44c6b]/30 text-[#c44c6b] bg-[#c44c6b]/10 hover:bg-[#c44c6b]/20 transition-colors mr-2"
            >
              {item.name}
            </Badge>
          ))}
        </div>
      </div>

      {/* Badges */}
      <div className="flex flex-wrap gap-2 mb-6">
        <Badge className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] text-white px-3 py-1 shadow-sm">
          {course.level}
        </Badge>
      </div>

      {/* Title */}
      <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 leading-tight text-gray-900">
        {course.title}
      </h1>

      {/* Stats */}
      <div className="flex flex-wrap items-center gap-3 sm:gap-6 text-xs sm:text-sm mb-4 sm:mb-6">
        <div className="flex items-center space-x-1 space-x-reverse bg-gradient-to-r from-[#c44c6b]/10 to-[#ad445f]/10 px-2 sm:px-3 py-1 sm:py-2 rounded-full border border-[#c44c6b]/20">
          <Star className="w-3 h-3 sm:w-4 sm:h-4 text-[#c44c6b] fill-current" />
          <span className="font-bold text-[#c44c6b]">
            {course.rating.toFixed(2)}
          </span>
          <span className="text-[#ad445f]">({course.ratingCount} تقييم)</span>
        </div>
        <div className="flex items-center space-x-1 space-x-reverse text-gray-600">
          <Users className="w-3 h-3 sm:w-4 sm:h-4" />
          <span>{course._count?.enrollments || 0} طالب</span>
        </div>
        <div className="flex items-center space-x-1 space-x-reverse text-gray-600">
          <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
          <span>{formatHours(course.duration)}</span>
        </div>
        <div className="flex items-center space-x-1 space-x-reverse text-gray-600">
          <BookOpen className="w-3 h-3 sm:w-4 sm:h-4" />
          <span>{course._count?.lessons || 0} درس</span>
        </div>
        <div className="flex items-center space-x-1 space-x-reverse text-gray-600">
          <Globe className="w-3 h-3 sm:w-4 sm:h-4" />
          <span>{course.language}</span>
        </div>
      </div>

      {/* Instructor */}
      <div className="flex items-center space-x-3 space-x-reverse bg-white p-3 sm:p-4 rounded-xl border border-gray-200 shadow-sm">
        <Avatar className="w-10 h-10 sm:w-12 sm:h-12">
          <AvatarImage src={course.teacher?.profileImage} />
          <AvatarFallback className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] text-white">
            {course.teacher?.firstName?.charAt(0) || "د"}
          </AvatarFallback>
        </Avatar>
        <div>
          <p className="font-semibold text-gray-900 text-sm sm:text-base">
            {course.teacher?.firstName} {course.teacher?.lastName}
          </p>
        </div>
      </div>
    </div>
  );
}
