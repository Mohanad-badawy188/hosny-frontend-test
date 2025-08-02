"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ArrowRight, Heart, Share2 } from "lucide-react";
import { Course } from "@/types/course";

interface CourseHeaderProps {
  course: Course;
  isWishlisted: boolean;
  onAddToWishlist: () => void;
}

export default function CourseHeader({
  course,
  isWishlisted,
  onAddToWishlist,
}: CourseHeaderProps) {
  const router = useRouter();

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-6">
          <div className="flex items-center">
            <Button
              onClick={() => router.back()}
              variant="ghost"
              size="sm"
              className="hover:bg-gray-100 text-gray-700 transition-all duration-300 ml-4"
            >
              <ArrowRight className="w-4 h-4 ml-1" />
              العودة للدورات
            </Button>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center overflow-hidden">
              <img
                src="/logoo.png"
                alt="Logo"
                className="w-full h-full object-cover scale-150"
              />
            </div>
            <div className="mr-4">
              <h1 className="text-2xl font-bold text-gray-900">
                {course.title}
              </h1>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button
              onClick={onAddToWishlist}
              variant="outline"
              className={`border-gray-300 transition-all duration-300 ${
                isWishlisted
                  ? "bg-red-50 text-red-600 border-red-300 shadow-sm"
                  : "bg-white hover:bg-gray-50"
              }`}
            >
              <Heart
                className={`w-4 h-4 ml-2 ${isWishlisted ? "fill-current" : ""}`}
              />
              {isWishlisted ? "إزالة من المفضلة" : "إضافة للمفضلة"}
            </Button>
            <Button
              variant="outline"
              className="border-gray-300 bg-white hover:bg-gray-50 transition-all duration-300"
            >
              <Share2 className="w-4 h-4 ml-2" />
              مشاركة
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
