"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Play,
  Heart,
  Sparkles,
  Gift,
  Zap,
  Smartphone,
  BadgeIcon as Certificate,
  Shield,
  ShoppingCart,
  Star,
  User as UserIcon,
  Users,
  FileVideo,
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
import { useCart } from "@/contexts/CartContext";
import { TabbyPromo } from "@/components/payment";

interface CoursePreviewCardProps {
  course: Course;
  onEnroll?: () => void;
  onEnrollWithTabby?: () => void;
  isEnrolled?: boolean;
  isOwner?: boolean;
  isTabbyEligible?: boolean;
  tabbyEligibilityLoading?: boolean;
}

export default function CoursePreviewCard({
  course,
  onEnroll,
  onEnrollWithTabby,
  isEnrolled = false,
  isOwner = false,
  isTabbyEligible = false,
  tabbyEligibilityLoading = false,
}: CoursePreviewCardProps) {
  const [user, setUser] = useState<User | null>(null);
  const { addToCart, isInCart, loading: cartLoading } = useCart();

  useEffect(() => {
    const fetchUser = async () => {
      const user = await getUser();
      setUser(user);
    };
    fetchUser();
  }, []);

  const handleAddToCart = async () => {
    try {
      await addToCart(course.id);
    } catch (error) {
      console.error("Error adding to cart:", error);
    }
  };

  const inCart = isInCart(course.id);
  return (
    <div>
      <Card className="overflow-visible border border-[#dbe1e3]/70 shadow-xl hover:shadow-2xl transition-all duration-500 transform-gpu bg-white h-full flex flex-col rounded-2xl">
        <div className="relative">
          {/* Preview Image/Video */}
          <div className="p-4 pb-0 relative">
            <motion.div
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ duration: 0.4 }}
              className="relative -mt-12 mb-4 -mx-2 rounded-xl overflow-hidden shadow-2xl transform translate-y-0 aspect-video bg-gray-100 group"
              style={{
                boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15), 0 0 0 1px rgba(255, 255, 255, 0.1)',
              }}
            >
              <CourseMediaDisplay
                thumbnail={course.thumbnail}
                introVideo={course.introVideo}
                videoDuration={course.introVideoDuration}
                courseId={course.id}
                className="w-full h-full absolute inset-0"
              />
              {isOwner ? (
                <div className="absolute top-2 sm:top-4 right-2 sm:right-4 bg-blue-600 text-white px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium shadow-sm">
                  <Shield className="w-3 h-3 inline ml-1" />
                  مالك الدورة
                </div>
              ) : null}
              {isEnrolled && !isOwner ? (
                <div className="absolute top-2 sm:top-4 right-2 sm:right-4 bg-green-600 text-white px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium shadow-sm">
                  <Certificate className="w-3 h-3 inline ml-1" />
                  مسجل في الدورة
                </div>
              ) : null}
              {/* Discount Badge - Left bottom corner */}
              {!isOwner && !isEnrolled && course.price && course.discountPercentage ? (
                <div className="absolute bottom-4 left-4">
                  <Badge className="bg-[#dbe1e3] text-gray-900 font-bold text-xs sm:text-sm">
                    {
                      formatPriceWithDiscountPercentage(
                        course.price,
                        course.discountPercentage
                      ).discountText
                    }
                </Badge>
              </div>
            ) : null}
            </motion.div>
          </div>

          <CardContent className="p-4 sm:p-6">
            {/* Course Name and Price Row */}
            <div className="flex items-start justify-between mb-4">
              {/* Course Name, Teacher, and Reviews - Left side */}
              <div className="flex-1 text-right -mr-2">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2">
                  {course.title}
                </h2>
                {/* Teacher Name */}
                {course.teacher && (
                  <div 
                    className="flex items-center gap-2 text-base text-gray-600 mb-2 cursor-pointer hover:text-[#c44c6b] transition-colors"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (course.teacher?.id) {
                        window.location.href = `/teacher-profile/${course.teacher.id}`;
                      }
                    }}
                  >
                    <UserIcon className="w-4 h-4" />
                    <p>
                      {course.teacher.firstName} {course.teacher.lastName}
                    </p>
                  </div>
                )}
                {/* Reviews */}
                <div className="flex items-center gap-2">
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.round(course.rating)
                            ? "text-yellow-500 fill-current"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">
                    {course.rating.toFixed(1)} ({course.ratingCount || 0})
                  </span>
                </div>
              </div>
              
              {/* Price - Right side, stacked */}
              {!isOwner && !isEnrolled && (
                <div className="flex flex-col items-end">
                  {course.discountPercentage && course.price ? (
                    <>
                      {/* Discounted price - above */}
                      <div className="flex items-center gap-1 mb-1">
                        <span className="text-2xl font-black" style={{ color: '#fbbf24' }}>
                          {formatPriceWithDiscountPercentage(
                            course.price,
                            course.discountPercentage
                          ).currentPrice}
                        </span>
                        <img src="/SAR.svg" alt="SAR" className="w-6 h-6" />
                      </div>
                      {/* Original price (crossed out) - below */}
                      <div className="flex items-center gap-1">
                        <span className="text-sm text-gray-500 line-through">
                          {formatMoney(course.price)}
                        </span>
                        <img
                          src="/SAR.svg"
                          alt="SAR"
                          className="w-4 h-4 opacity-50"
                        />
                      </div>
                    </>
                  ) : (
                    <div className="flex items-center gap-1">
                      <span className="text-2xl font-black" style={{ color: '#fbbf24' }}>
                        {formatMoney(course.price)}
                      </span>
                      <img src="/SAR.svg" alt="SAR" className="w-6 h-6" />
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* CTA Buttons */}
            <div className="space-y-3 mb-2">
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
                // Logged in User View - Add to Cart + Tabby
                <div className="space-y-3">
                  <Button
                    onClick={handleAddToCart}
                    disabled={inCart || cartLoading}
                    className="w-full text-white py-2 sm:py-3 text-base sm:text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                    style={{ backgroundColor: '#873b6f' }}
                    onMouseEnter={(e) => {
                      if (!inCart && !cartLoading) {
                        e.currentTarget.style.backgroundColor = '#6d2f5a';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!inCart && !cartLoading) {
                        e.currentTarget.style.backgroundColor = '#873b6f';
                      }
                    }}
                  >
                    <ShoppingCart className="w-4 h-4 ml-2" />
                    {inCart
                      ? "في السلة"
                      : cartLoading
                      ? "جاري الإضافة..."
                      : "أضف للسلة"}
                  </Button>

                  {isTabbyEligible && onEnrollWithTabby && (
                    <Button
                      onClick={onEnrollWithTabby}
                      className="w-full bg-gradient-to-r from-[#5AFEAE] to-[#4AE59E] hover:from-[#4AE59E] hover:to-[#3AD58E] text-black py-2 sm:py-3 text-base sm:text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                    >
                      <img
                        src="https://mintcdn.com/tabby-5f40add6/UqGv66SUQ3rizJwt/logo/dark.svg?fit=max&auto=format"
                        alt="Tabby"
                        className="h-5 w-auto ml-2 object-contain"
                      />
                      ادفع لاحقًا عبر تابي
                    </Button>
                  )}

                  {tabbyEligibilityLoading && (
                    <div className="w-full bg-gray-100 text-gray-500 py-2 sm:py-3 text-base sm:text-lg font-semibold rounded-lg flex items-center justify-center">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-500 ml-2" />
                      جاري التحقق من الأهلية...
                    </div>
                  )}

                  {course.price &&
                    isTabbyEligible &&
                    process.env.NEXT_PUBLIC_TABBY_PUBLIC_KEY &&
                    process.env.NEXT_PUBLIC_TABBY_MERCHANT_CODE && (
                      <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                        <TabbyPromo
                          price={
                            course.discountPercentage
                              ? course.price -
                                (course.price * course.discountPercentage) /
                                  100
                              : course.price
                          }
                          currency="SAR"
                          lang="ar"
                          source="product"
                          className="w-full"
                          publicKey={
                            process.env.NEXT_PUBLIC_TABBY_PUBLIC_KEY
                          }
                          merchantCode={
                            process.env.NEXT_PUBLIC_TABBY_MERCHANT_CODE
                          }
                        />
                      </div>
                    )}
                </div>
              ) : null}
            </div>

            {/* Course Features */}
            <div className="space-y-2 text-xs sm:text-sm">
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
                // Regular User View - Show cart features
                <>
                  <div className="flex items-center space-x-2 space-x-reverse text-gray-700">
                    <FileVideo className="w-4 h-4 text-[#873b6f]" />
                    <span>دروس واختبارات مسجلة</span>
                  </div>
                  <div className="flex items-center space-x-2 space-x-reverse text-gray-700">
                    <Users className="w-4 h-4 text-[#873b6f]" />
                    <span>قروب للنقاش والتواصل</span>
                  </div>
                  <div className="flex items-center space-x-2 space-x-reverse text-gray-700">
                    <Shield className="w-4 h-4 text-[#873b6f]" />
                    <span>3 أيام ضمان للاسترجاع بالكامل</span>
                  </div>
                </>
              )}
            </div>

            {/* Course Tags */}
            <div className="flex flex-wrap gap-2 mt-4">
              <Badge className="bg-[#dbe1e3] text-gray-900 text-xs px-2 py-1 hover:bg-gradient-to-r hover:from-[#c44c6b] hover:to-[#ad445f] hover:text-white transition-all duration-300 cursor-pointer">
                {course.lessonsCount ||
                  course._count?.lessons ||
                  course?.totalLessons ||
                  0}{" "}
                درس
              </Badge>
              {course.duration && (
                <Badge className="bg-[#dbe1e3] text-gray-900 text-xs px-2 py-1 hover:bg-gradient-to-r hover:from-[#c44c6b] hover:to-[#ad445f] hover:text-white transition-all duration-300 cursor-pointer">
                  {Math.round(course.duration / 60)} ساعة
                </Badge>
              )}
              <Badge className="bg-[#dbe1e3] text-gray-900 text-xs px-2 py-1 hover:bg-gradient-to-r hover:from-[#c44c6b] hover:to-[#ad445f] hover:text-white transition-all duration-300 cursor-pointer">
                جامعة
              </Badge>
            </div>

            {/* Login Button - After tags */}
            {!user && !isOwner && !isEnrolled && (
              <Button
                onClick={() => (window.location.href = "/login")}
                className="w-full text-white py-2 sm:py-3 text-base sm:text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 mt-4"
                style={{ backgroundColor: '#873b6f' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#6d2f5a';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#873b6f';
                }}
              >
                <ShoppingCart className="w-4 h-4 ml-2" />
                سجل الدخول لإضافة للسلة
              </Button>
            )}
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

      </div>
    </div>
  );
}
