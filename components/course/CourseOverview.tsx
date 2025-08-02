"use client";

import { Star, Users, Clock, BookOpen, Globe } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Award, TrendingUp } from "lucide-react";
import { Course } from "@/types/course";

interface CourseOverviewProps {
  course: Course;
}

export default function CourseOverview({ course }: CourseOverviewProps) {
  return (
    <div className="lg:col-span-2">
      {/* Breadcrumb */}
      <div className="flex items-center space-x-2 space-x-reverse text-sm text-gray-500 mb-4">
        <span>الدورات</span>
        <span>•</span>
        <span className="text-blue-600">{course.category}</span>
        <span>•</span>
        <span className="text-purple-600">{course.level}</span>
      </div>

      {/* Badges */}
      <div className="flex flex-wrap gap-2 mb-6">
        {course.isBestseller && (
          <Badge className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] text-white px-3 py-1 shadow-sm animate-pulse">
            <Award className="w-3 h-3 ml-1" />
            الأكثر مبيعاً
          </Badge>
        )}
        {course.isPopular && (
          <Badge className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] text-white px-3 py-1 shadow-sm">
            <TrendingUp className="w-3 h-3 ml-1" />
            شائع
          </Badge>
        )}
        <Badge className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] text-white px-3 py-1 shadow-sm">
          {course.level}
        </Badge>
      </div>

      {/* Title */}
      <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight text-gray-900">
        {course.title}
      </h1>

      {/* Subtitle */}
      <p className="text-xl text-gray-600 mb-6 leading-relaxed">
        {course.subtitle}
      </p>

      {/* Stats */}
      <div className="flex flex-wrap items-center gap-6 text-sm mb-6">
        <div className="flex items-center space-x-1 space-x-reverse bg-gradient-to-r from-[#c44c6b]/10 to-[#ad445f]/10 px-3 py-2 rounded-full border border-[#c44c6b]/20">
          <Star className="w-4 h-4 text-[#c44c6b] fill-current" />
          <span className="font-bold text-[#c44c6b]">{course.rating}</span>
          <span className="text-[#ad445f]">
            ({course.reviewsCount?.toLocaleString()} تقييم)
          </span>
        </div>
        <div className="flex items-center space-x-1 space-x-reverse text-gray-600">
          <Users className="w-4 h-4" />
          <span>{course.students?.toLocaleString()} طالب</span>
        </div>
        <div className="flex items-center space-x-1 space-x-reverse text-gray-600">
          <Clock className="w-4 h-4" />
          <span>{course.duration}</span>
        </div>
        <div className="flex items-center space-x-1 space-x-reverse text-gray-600">
          <BookOpen className="w-4 h-4" />
          <span>{course.lessons} درس</span>
        </div>
        <div className="flex items-center space-x-1 space-x-reverse text-gray-600">
          <Globe className="w-4 h-4" />
          <span>{course.language}</span>
        </div>
      </div>

      {/* Instructor */}
      <div className="flex items-center space-x-3 space-x-reverse bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
        <Avatar className="w-12 h-12">
          <AvatarImage src={course.instructor?.avatar || "/placeholder.svg"} />
          <AvatarFallback className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] text-white">
            {course.instructor?.name?.charAt(0) || "د"}
          </AvatarFallback>
        </Avatar>
        <div>
          <p className="font-semibold text-gray-900">
            {course.instructor?.name}
          </p>
          <p className="text-sm text-gray-600">{course.instructor?.title}</p>
        </div>
      </div>
    </div>
  );
}
