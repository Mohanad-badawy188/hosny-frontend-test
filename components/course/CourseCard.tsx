"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Star, Clock, Play } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Course, Category } from "@/types/course";
import Image from "next/image";
import { formatHours } from "../helpers/formatHours";
import {
  formatMoney,
  formatPriceWithDiscount,
  formatPriceWithDiscountPercentage,
} from "../helpers/formatMoney";

interface CourseCardProps {
  course: Course;
  categories: Category[];
  viewMode: "grid" | "list";
}

export default function CourseCard({
  course,
  categories,
  viewMode,
}: CourseCardProps) {
  const router = useRouter();
  const [isHovered, setIsHovered] = useState(false);
  console.log(course);
  return (
    <Card
      className={`group cursor-pointer border-gray-200/50 bg-white/90 backdrop-blur-xl overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-[#c44c6b]/25 opacity-100 translate-y-0 ${
        viewMode === "list" ? "flex" : ""
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => router.push(`/course/${course.id}`)}
    >
      <div
        className={`relative overflow-hidden ${
          viewMode === "list" ? "w-80 flex-shrink-0" : ""
        }`}
      >
        {/* Course Image */}
        <div
          className={`bg-gradient-to-br from-gray-100 to-gray-200 relative overflow-hidden ${
            viewMode === "list" ? "h-full" : "h-56"
          }`}
        >
          <Image
            height={300}
            width={300}
            src={course.thumbnail || "/placeholder.svg"}
            alt={course.title}
            className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-110"
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          {/* Play Button */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
            <div className="w-16 h-16 bg-gradient-to-r from-[#c44c6b] to-[#ad445f] rounded-full flex items-center justify-center backdrop-blur-sm hover:scale-110 transition-transform duration-300 shadow-2xl">
              <Play className="w-6 h-6 text-white mr-1" />
            </div>
          </div>

          {/* Level Badge */}
          <div className="absolute top-4 left-4">
            <Badge className="bg-white/90 text-gray-800 backdrop-blur-sm border border-gray-200">
              {course.level}
            </Badge>
          </div>
        </div>
      </div>

      <CardContent className={`p-8 ${viewMode === "list" ? "flex-1" : ""}`}>
        {/* Categories */}
        <div className="flex flex-wrap gap-2 mb-4">
          {course.categories.slice(0, 3).map((category) => (
            <Badge
              key={category.id}
              variant="secondary"
              className="bg-gradient-to-r from-[#c44c6b]/10 to-[#ad445f]/10 text-[#c44c6b] border border-[#c44c6b]/20 hover:from-[#c44c6b]/20 hover:to-[#ad445f]/20 transition-all duration-200 text-xs font-medium px-3 py-1"
            >
              {category.name}
            </Badge>
          ))}
          {course.categories.length > 3 && (
            <Badge
              variant="outline"
              className="text-gray-500 border-gray-300 text-xs font-medium px-3 py-1"
            >
              +{course.categories.length - 3} أكثر
            </Badge>
          )}
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-gray-800 mb-3 line-clamp-2 group-hover:text-[#c44c6b] transition-colors duration-300">
          {course.title}
        </h3>

        {/* Subtitle */}
        <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed">
          {course.description}
        </p>

        {/* Instructor */}
        <div className="flex items-center space-x-2 space-x-reverse mb-4">
          <Image
            height={30}
            width={30}
            src={course.teacher.profileImage || "/placeholder.svg"}
            alt={course.teacher.firstName}
            className="w-6 h-6 rounded-full"
          />
          <span className="text-sm text-gray-700 font-medium">
            {course.teacher.firstName} {course.teacher.lastName}
          </span>
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between mb-6 text-sm">
          <div className="flex items-center space-x-1 space-x-reverse bg-gradient-to-r from-amber-500/20 to-orange-500/20 px-3 py-1 rounded-full border border-amber-500/30">
            <Star className="w-4 h-4 text-amber-400 fill-current" />
            <span className="font-bold text-amber-600">
              {course.rating.toFixed(2)}
            </span>
            <span className="text-gray-600">
              ({course.ratingCount?.toLocaleString()})
            </span>
          </div>
          <div className="flex items-center space-x-1 space-x-reverse text-gray-600">
            <Clock className="w-4 h-4" />
            <span>{formatHours(course.duration)}</span>
          </div>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3 space-x-reverse">
            <span className="text-2xl font-black text-gray-800 bg-gradient-to-r from-[#c44c6b] to-[#ad445f] bg-clip-text text-transparent">
              {course.discountPercentage && course.price
                ? formatPriceWithDiscountPercentage(
                    course.price,
                    course.discountPercentage
                  ).currentPrice
                : formatMoney(course.price)}
            </span>
            {course.price && (
              <span className="text-sm text-gray-500 line-through">
                {formatMoney(course.price)}
              </span>
            )}
          </div>
          {course.price && course.discountPercentage && (
            <Badge className="bg-gradient-to-r from-red-600 to-pink-600 text-white font-bold">
              {
                formatPriceWithDiscountPercentage(
                  course.price,
                  course.discountPercentage
                ).discountText
              }
            </Badge>
          )}
        </div>

        {/* Hover Effect */}
        <div
          className={`mt-6 transform transition-all duration-300 ${
            isHovered ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          <Button className="w-full bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b] text-white font-bold py-3 shadow-lg hover:shadow-[#c44c6b]/25 transition-all duration-300">
            عرض التفاصيل
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
