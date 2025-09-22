"use client";

import { useEffect, useState } from "react";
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
import Image from "next/image";
import {
  formatMoney,
  formatPriceWithDiscountPercentage,
} from "../helpers/formatMoney";
import { formatDate } from "../helpers/formatDate";
import { formatLessonDuration } from "../helpers/formatHours";
import CourseMediaDisplay from "./CourseMediaDisplay";
import { getUser, User } from "@/server-actions/auth";
import { TabbyPromo } from "@/components/payment";

interface CoursePreviewCardProps {
  course: Course;
  onEnroll: () => void;
  onEnrollWithTabby: () => void;
  isEnrolled?: boolean;
  isOwner?: boolean;
}

export default function CoursePreviewCard({
  course,
  onEnroll,
  onEnrollWithTabby,
  isEnrolled = false,
  isOwner = false,
}: CoursePreviewCardProps) {
  const [user, setUser] = useState<User | null>(null);
  useEffect(() => {
    const fetchUser = async () => {
      const user = await getUser();
      setUser(user);
    };
    fetchUser();
  }, []);
  return (
    <div>
      <Card className="shadow-xl border-gray-200 bg-white">
        <div className="relative">
          {/* Preview Image/Video */}
          <div className="aspect-video bg-gray-100 rounded-t-lg group">
            <CourseMediaDisplay
              thumbnail={course.thumbnail}
              introVideo={course.introVideo}
              videoDuration={course.introVideoDuration}
              courseId={course.id}
              className="w-full h-full"
            />
            {isOwner ? (
              <div className="absolute top-2 sm:top-4 left-2 sm:left-4 bg-blue-600 text-white px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium shadow-sm">
                <Shield className="w-3 h-3 inline ml-1" />
                مالك الدورة
              </div>
            ) : null}
            {isEnrolled && !isOwner ? (
              <div className="absolute top-2 sm:top-4 left-2 sm:left-4 bg-green-600 text-white px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium shadow-sm">
                <Certificate className="w-3 h-3 inline ml-1" />
                مسجل في الدورة
              </div>
            ) : null}
          </div>

          <CardContent className="p-4 sm:p-6">
            {/* Price */}
            <div className="flex items-center justify-between">
              {!isOwner && !isEnrolled && (
                // Regular User View - Show price
                <>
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
                </>
              )}
            </div>

            {/* CTA Buttons */}
            <div className="space-y-3 mb-4 sm:mb-6">
              {isOwner ? (
                // Teacher/Owner View
                <Button
                  onClick={() =>
                    (window.location.href = `/teacher/course/${course.id}`)
                  }
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-2 sm:py-3 text-base sm:text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  <Play className="w-4 h-4 ml-2" />
                  إدارة الدورة
                </Button>
              ) : isEnrolled ? (
                // Enrolled Student View
                <Button
                  onClick={() =>
                    (window.location.href = `/student/course/${course.id}`)
                  }
                  className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white py-2 sm:py-3 text-base sm:text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  <Play className="w-4 h-4 ml-2" />
                  استمر في التعلم
                </Button>
              ) : user ? (
                // Logged in User View - Enroll Buttons
                <div className="space-y-3">
                  <Button
                    onClick={onEnroll}
                    className="w-full bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b] text-white py-2 sm:py-3 text-base sm:text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  >
                    <Zap className="w-4 h-4 ml-2" />
                    اشترك الآن
                  </Button>
                  <Button
                    onClick={onEnrollWithTabby}
                    className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-2 sm:py-3 text-base sm:text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  >
                    <Gift className="w-4 h-4 ml-2" />
                    اشترك مع تابي
                  </Button>

                  {/* Tabby Promo */}
                  {course.price && (
                    <div className="mt-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
                      <TabbyPromo
                        price={
                          course.discountPercentage
                            ? course.price -
                              (course.price * course.discountPercentage) / 100
                            : course.price
                        }
                        currency="SAR"
                        lang="ar"
                        className="w-full"
                        publicKey={
                          process.env.NEXT_PUBLIC_TABBY_PUBLIC_KEY || ""
                        }
                        merchantCode={
                          process.env.NEXT_PUBLIC_TABBY_MERCHANT_CODE || ""
                        }
                      />
                    </div>
                  )}
                </div>
              ) : (
                // Not logged in User View - Login to Enroll Button
                <Button
                  onClick={() => (window.location.href = "/login")}
                  className="w-full bg-gradient-to-r from-[#c44c6b] my-6 to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b] text-white py-2 sm:py-3 text-base sm:text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  <Zap className="w-4 h-4 ml-2" />
                  سجل الدخول للتسجيل
                </Button>
              )}
            </div>

            {/* Course Features */}
            <div className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
              {isOwner ? (
                // Teacher/Owner View - Show management features
                <>
                  <div className="flex items-center space-x-2 space-x-reverse text-gray-700">
                    <Play className="w-4 h-4 text-blue-600" />
                    <span>إدارة المحتوى والدروس</span>
                  </div>
                  <div className="flex items-center space-x-2 space-x-reverse text-gray-700">
                    <Certificate className="w-4 h-4 text-blue-600" />
                    <span>عرض إحصائيات الطلاب</span>
                  </div>
                  <div className="flex items-center space-x-2 space-x-reverse text-gray-700">
                    <Shield className="w-4 h-4 text-blue-600" />
                    <span>تعديل إعدادات الدورة</span>
                  </div>
                  <div className="flex items-center space-x-2 space-x-reverse text-gray-700">
                    <Smartphone className="w-4 h-4 text-blue-600" />
                    <span>إدارة التعليقات والمراجعات</span>
                  </div>
                </>
              ) : isEnrolled ? (
                // Enrolled Student View - Show learning features
                <>
                  <div className="flex items-center space-x-2 space-x-reverse text-gray-700">
                    <Play className="w-4 h-4 text-green-600" />
                    <span>وصول كامل للمحتوى</span>
                  </div>
                  <div className="flex items-center space-x-2 space-x-reverse text-gray-700">
                    <Certificate className="w-4 h-4 text-green-600" />
                    <span>شهادة إتمام معتمدة</span>
                  </div>
                  <div className="flex items-center space-x-2 space-x-reverse text-gray-700">
                    <Shield className="w-4 h-4 text-green-600" />
                    <span>تتبع التقدم الشخصي</span>
                  </div>
                  <div className="flex items-center space-x-2 space-x-reverse text-gray-700">
                    <Smartphone className="w-4 h-4 text-green-600" />
                    <span>متاح على جميع الأجهزة</span>
                  </div>
                </>
              ) : (
                // Regular User View - Show enrollment features
                <>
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
                    <span>ضمان استرداد المال لمدة 3 ايام</span>
                  </div>
                </>
              )}
            </div>
          </CardContent>
        </div>
      </Card>

      {/* Additional Course Cards */}
      <div className="mt-6 sm:mt-8 space-y-4 sm:space-y-6">
        {/* Course Features */}
        {course.features && course.features.length > 0 && (
          <Card className="shadow-lg border-gray-200 bg-white">
            <CardContent className="p-3 sm:p-4 space-y-3 sm:space-y-4">
              <h3 className="text-base sm:text-lg font-bold text-gray-900 text-center mb-3 sm:mb-4">
                مميزات الدورة
              </h3>
              {course.features && course.features.length > 0 ? (
                course.features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-2 space-x-reverse text-xs sm:text-sm text-gray-700 hover:text-gray-900 transition-colors duration-300"
                  >
                    <div className="w-2 h-2 bg-[#c44c6b] rounded-full flex-shrink-0"></div>
                    <span>{feature}</span>
                  </div>
                ))
              ) : (
                <div className="text-gray-500 text-center text-sm">
                  لا توجد مميزات متاحة
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Course Info */}
        <Card className="shadow-lg border-gray-200 bg-white">
          <CardContent className="p-3 sm:p-4 space-y-3 sm:space-y-4">
            <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-3 sm:mb-4">
              معلومات الدورة
            </h3>
            <div className="space-y-3 sm:space-y-4 text-xs sm:text-sm">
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
                <span className="font-medium">
                  {course.totalLessons || 0} دروس
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">المدة الإجمالية</span>
                <span className="font-medium">
                  {formatLessonDuration(course.duration)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">آخر تحديث</span>
                <span className="font-medium">
                  {formatDate(course.updatedAt)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">تاريخ الإنشاء</span>
                <span className="font-medium">
                  {formatDate(course.createdAt)}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tags */}
        <Card className="shadow-lg border-gray-200 bg-white">
          <CardContent className="p-3 sm:p-4">
            <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-3 sm:mb-4">
              التصنيفات
            </h3>
            <div className="flex flex-wrap gap-2">
              {course.categories?.map((c, index) => (
                <Badge
                  key={index}
                  variant="outline"
                  className="border-gray-300 hover:bg-gray-50 transition-colors duration-300 text-xs"
                >
                  {c.name}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
