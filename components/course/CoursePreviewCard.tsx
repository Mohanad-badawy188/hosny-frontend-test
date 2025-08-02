"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Play,
  Heart,
  Sparkles,
  Gift,
  Zap,
  Infinity,
  Smartphone,
  BadgeIcon as Certificate,
  Shield,
} from "lucide-react";
import { Course } from "@/types/course";

interface CoursePreviewCardProps {
  course: Course;
  onEnroll: () => void;
  onAddToWishlist: () => void;
  isWishlisted: boolean;
}

export default function CoursePreviewCard({
  course,
  onEnroll,
  onAddToWishlist,
  isWishlisted,
}: CoursePreviewCardProps) {
  const handlePreview = () => {
    console.log("Playing course preview");
  };

  return (
    <div>
      <Card className="sticky top-24 shadow-xl border-gray-200 bg-white">
        <div className="relative">
          {/* Preview Image/Video */}
          <div
            className="aspect-video bg-gray-100 rounded-t-lg overflow-hidden relative group cursor-pointer"
            onClick={handlePreview}
          >
            <img
              src={course.image || "/placeholder.svg"}
              alt={course.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/50 transition-colors">
              <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-lg">
                <Play className="w-6 h-6 text-gray-800 ml-1" />
              </div>
            </div>
            <div className="absolute top-4 right-4 bg-emerald-500 text-white px-3 py-1 rounded-full text-sm font-medium shadow-sm">
              <Sparkles className="w-3 h-3 inline ml-1" />
              معاينة مجانية
            </div>
          </div>

          <CardContent className="p-6">
            {/* Price */}
            <div className="mb-6">
              <div className="flex items-center space-x-3 space-x-reverse mb-2">
                <span className="text-3xl font-bold text-gray-900">
                  {course.price} ريال
                </span>
                {course.originalPrice && (
                  <span className="text-lg text-gray-500 line-through">
                    {course.originalPrice} ريال
                  </span>
                )}
              </div>
              {course.discount && (
                <div className="flex items-center space-x-2 space-x-reverse">
                  <Badge className="bg-red-100 text-red-700 border-red-200">
                    <Gift className="w-3 h-3 ml-1" />
                    خصم {course.discount}%
                  </Badge>
                  <span className="text-sm text-emerald-600 font-medium">
                    وفر {course.originalPrice! - course.price} ريال
                  </span>
                </div>
              )}
            </div>

            {/* CTA Buttons */}
            <div className="space-y-3 mb-6">
              <Button
                onClick={onEnroll}
                className="w-full bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b] text-white py-3 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <Zap className="w-4 h-4 ml-2" />
                اشترك الآن
              </Button>
              <Button
                variant="outline"
                className="w-full border-gray-300 hover:bg-gray-50 transition-all duration-300 bg-transparent"
                onClick={onAddToWishlist}
              >
                <Heart
                  className={`w-4 h-4 ml-2 ${
                    isWishlisted ? "fill-current text-red-500" : ""
                  }`}
                />
                {isWishlisted ? "إزالة من المفضلة" : "إضافة للمفضلة"}
              </Button>
            </div>

            {/* Course Features */}
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-2 space-x-reverse text-gray-700">
                <Infinity className="w-4 h-4 text-[#c44c6b]" />
                <span>وصول مدى الحياة</span>
              </div>
              <div className="flex items-center space-x-2 space-x-reverse text-gray-700">
                <Smartphone className="w-4 h-4 text-[#ad445f]" />
                <span>متاح على الجوال والكمبيوتر</span>
              </div>
              <div className="flex items-center space-x-2 space-x-reverse text-gray-700">
                <Certificate className="w-4 h-4 text-[#c44c6b]" />
                <span>شهادة إتمام معتمدة</span>
              </div>
              <div className="flex items-center space-x-2 space-x-reverse text-gray-700">
                <Shield className="w-4 h-4 text-[#ad445f]" />
                <span>ضمان استرداد المال لمدة 30 يوم</span>
              </div>
            </div>
          </CardContent>
        </div>
      </Card>

      {/* Additional Course Cards */}
      <div className="mt-8 space-y-6">
        {/* Course Features */}
        <Card className="shadow-lg border-gray-200 bg-white">
          <CardContent className="p-4 space-y-4">
            <h3 className="text-lg font-bold text-gray-900 text-center mb-4">
              مميزات الدورة
            </h3>
            {course.features && course.features.length > 0 ? (
              course.features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-2 space-x-reverse text-sm text-gray-700 hover:text-gray-900 transition-colors duration-300"
                >
                  <div className="w-2 h-2 bg-[#c44c6b] rounded-full flex-shrink-0"></div>
                  <span>{feature}</span>
                </div>
              ))
            ) : (
              <div className="text-gray-500 text-center">
                لا توجد مميزات متاحة
              </div>
            )}
          </CardContent>
        </Card>

        {/* Course Info */}
        <Card className="shadow-lg border-gray-200 bg-white">
          <CardContent className="p-4 space-y-4">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              معلومات الدورة
            </h3>
            <div className="space-y-4 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">المستوى</span>
                <span className="font-medium text-[#c44c6b]">
                  {course.level}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">اللغة</span>
                <span className="font-medium">{course.language}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">عدد الدروس</span>
                <span className="font-medium">{course.lessons} درس</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">المدة الإجمالية</span>
                <span className="font-medium">{course.duration}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">آخر تحديث</span>
                <span className="font-medium">{course.lastUpdated}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">تاريخ الإنشاء</span>
                <span className="font-medium">{course.createdDate}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tags */}
        <Card className="shadow-lg border-gray-200 bg-white">
          <CardContent className="p-4">
            <h3 className="text-lg font-bold text-gray-900 mb-4">العلامات</h3>
            <div className="flex flex-wrap gap-2">
              {course.tags?.map((tag, index) => (
                <Badge
                  key={index}
                  variant="outline"
                  className="border-gray-300 hover:bg-gray-50 transition-colors duration-300"
                >
                  {tag}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
