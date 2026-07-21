"use client";
// Deployment trigger

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Star, Clock, Play, ShoppingCart } from "lucide-react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Course, Category } from "@/types/course";
import { coursePublicPath } from "@/lib/course-url";
import Image from "next/image";
import { formatHours } from "../helpers/formatHours";
import {
  formatMoney,
  formatPriceWithDiscountPercentage,
} from "../helpers/formatMoney";
import { useCart } from "@/contexts/CartContext";
import { getPublicUniversities } from "@/server-actions/course";

let universityImageMapPromise: Promise<Map<string, string>> | null = null;

const getUniversityImageMap = async (): Promise<Map<string, string>> => {
  if (!universityImageMapPromise) {
    universityImageMapPromise = getPublicUniversities()
      .then((response) => {
        const map = new Map<string, string>();
        response.universities.forEach((university) => {
          if (university.image) {
            map.set(university.id, university.image);
          }
        });
        return map;
      })
      .catch(() => new Map<string, string>());
  }

  return universityImageMapPromise;
};

interface CourseCardProps {
  course: Course;
  categories: Category[];
  viewMode: "grid" | "list";
  index?: number;
  isInView?: boolean;
}

interface CourseCardWithModalProps extends CourseCardProps {
  onAddToCartClick?: (courseId: string) => void;
  isHomePage?: boolean;
  imageClassName?: string;
  fastEntrance?: boolean;
}

export default function CourseCard({
  course,
  categories,
  viewMode,
  index = 0,
  isInView = true,
  onAddToCartClick,
  isHomePage = false,
  imageClassName,
  fastEntrance = false,
}: CourseCardWithModalProps) {
  const { addToCart, isInCart, isCourseLoading } = useCart();
  const router = useRouter();
  const [resolvedUniversityImage, setResolvedUniversityImage] = useState<string | null>(
    course.university?.image || null
  );

  useEffect(() => {
    let isMounted = true;

    const resolveUniversityImage = async () => {
      if (course.university?.image) {
        setResolvedUniversityImage(course.university.image);
        return;
      }

      if (!course.universityId) {
        setResolvedUniversityImage(null);
        return;
      }

      const imageMap = await getUniversityImageMap();
      if (isMounted) {
        setResolvedUniversityImage(imageMap.get(course.universityId) || null);
      }
    };

    resolveUniversityImage();

    return () => {
      isMounted = false;
    };
  }, [course.university?.image, course.universityId]);

  const handleAddToCart = async (courseId: string) => {
    // Prevent multiple clicks
    if (isCourseLoading(courseId) || isInCart(courseId)) {
      return;
    }

    try {
      if (onAddToCartClick) {
        await onAddToCartClick(courseId);
      } else {
        await addToCart(courseId);
      }
    } catch (error) {
      // Error handling is done in CartContext, just log for debugging
      console.error("Error in handleAddToCart:", error);
    }
  };

  // Don't show the course if the student is enrolled
  if (course.isEnrolled) {
    return null;
  }

  return (
    <motion.div
      key={course.id}
      initial={{ opacity: 0, y: 50, rotateY: -15 }}
      animate={
        isInView
          ? {
              opacity: 1,
              y: 0,
              rotateY: 0,
            }
          : {}
      }
      transition={{
        duration: fastEntrance ? 0.35 : 0.8,
        delay: fastEntrance ? Math.min(index, 5) * 0.04 : index * 0.2,
        type: "spring",
        stiffness: 100,
      }}
      whileHover={{
        y: -15,
        rotateY: 5,
        boxShadow: "0 25px 50px rgba(0,0,0,0.15)",
      }}
      className="group cursor-pointer perspective-1000 h-full"
      onClick={() => router.push(coursePublicPath(course))}
    >
      <Card className="flex h-full transform-gpu flex-col overflow-visible rounded-2xl border-2 border-[#dbe1e3] bg-white/80 backdrop-blur-sm shadow-xl transition-all duration-500 hover:shadow-2xl dark:border-zinc-600 dark:bg-card/90">
        <CardHeader className="p-3 pb-0 relative">
          <motion.div
            whileHover={{ scale: 1.05, y: -5 }}
            transition={{ duration: 0.4 }}
            className="relative -mt-12 mb-2 -mx-2 transform translate-y-0"
            style={{
              boxShadow:
                "0 20px 40px rgba(0, 0, 0, 0.15), 0 0 0 1px rgba(255, 255, 255, 0.1)",
            }}
          >
            <img
              src={course.thumbnail}
              alt={course.title}
              className={`w-full h-36 rounded-lg ${imageClassName || "object-cover"}`}
            />

            {/* Play Button Overlay */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              whileHover={{ scale: 1, opacity: 1 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 shadow-lg dark:bg-zinc-900/90">
                <Play className="ml-1 w-6 h-6 text-gray-700 dark:text-zinc-200" />
              </div>
            </motion.div>

            {/* Discount Badge - Moved to left bottom corner */}
            {course.price && course.discountPercentage ? (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  delay: fastEntrance
                    ? Math.min(index, 5) * 0.04 + 0.25
                    : index * 0.2 + 0.7,
                }}
                className="absolute bottom-4 left-4"
              >
                <Badge className="bg-[#dbe1e3] text-xs font-bold text-gray-900 dark:bg-zinc-700 dark:text-zinc-100">
                  {
                    formatPriceWithDiscountPercentage(
                      course.price,
                      course.discountPercentage
                    ).discountText
                  }
                </Badge>
              </motion.div>
            ) : null}
          </motion.div>
        </CardHeader>

        <CardContent className="p-3 flex-1 flex flex-col gap-1.5">
          {/* Course Title and Price */}
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <motion.h3
              className="flex-1 text-base sm:text-lg font-bold text-gray-800 transition-colors group-hover:text-gray-900 dark:text-zinc-100 dark:group-hover:text-white"
              whileHover={{ scale: 1.02 }}
            >
              {course.title}
            </motion.h3>
            <div className="relative ml-0 sm:ml-1 mt-0 flex flex-col items-end self-end sm:self-auto">
              {course.discountPercentage && course.price ? (
                <>
                  <div className="flex items-center gap-1">
                    <span
                      className="text-xl sm:text-2xl font-bold"
                      style={{ color: "#fda04a" }}
                    >
                      {
                        formatPriceWithDiscountPercentage(
                          course.price,
                          course.discountPercentage
                        ).currentPrice
                      }
                    </span>
                    <img src="/SAR.svg" alt="SAR" className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-sm text-gray-500 line-through dark:text-zinc-400">
                      {
                        formatPriceWithDiscountPercentage(
                          course.price,
                          course.discountPercentage
                        ).originalPrice
                      }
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
                  <span
                    className="text-xl sm:text-2xl font-bold"
                    style={{ color: "#fda04a" }}
                  >
                    {formatMoney(course.price)}
                  </span>
                  <img src="/SAR.svg" alt="SAR" className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
              )}
              {resolvedUniversityImage && (
                <img
                  src={resolvedUniversityImage}
                  alt={course.university?.name || "University logo"}
                  className="hidden sm:block h-[124px] w-auto object-contain absolute right-0 top-[65%] pointer-events-none"
                />
              )}
            </div>
          </div>

          {/* Teacher Name */}
          <div
            onClick={(e) => {
              console.log("course.teacher", course.teacher);
              e.stopPropagation();
              if (course.teacher?.id) {
                router.push(`/teacher-profile/${course.teacher.id}`);
              }
            }}
          >
            <span className="inline-flex cursor-pointer items-center rounded-full border border-gray-200 bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-700 transition-all duration-300 group-hover:border-[#873b6f] group-hover:bg-[#873b6f] group-hover:text-white dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-200" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>
              {course.teacher?.firstName} {course.teacher?.lastName}
            </span>
          </div>

          <div className="flex items-center justify-between text-sm text-gray-600 dark:text-zinc-400">
            <div className="flex items-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.round(course.rating)
                      ? "fill-current"
                      : "text-gray-300 dark:text-zinc-600"
                  }`}
                  style={
                    i < Math.round(course.rating) ? { color: "#fda04a" } : {}
                  }
                />
              ))}
              <span className="mr-1">{course.rating.toFixed(1)}</span>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            <Badge
              className="cursor-pointer bg-[#dbe1e3] px-2 py-1 text-xs text-gray-900 transition-all duration-300 hover:text-white dark:bg-zinc-700 dark:text-zinc-100"
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#873b6f";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "";
              }}
            >
              {course.lessonsCount ||
                course._count?.lessons ||
                course?.totalLessons ||
                0}{" "}
              درس
            </Badge>
            {course.duration && (
              <Badge
                className="cursor-pointer bg-[#dbe1e3] px-2 py-1 text-xs text-gray-900 transition-all duration-300 hover:text-white dark:bg-zinc-700 dark:text-zinc-100"
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#873b6f";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "";
                }}
              >
                {Math.round(course.duration / 60)} ساعة
              </Badge>
            )}
          </div>
        </CardContent>

        <CardFooter className="p-3 pt-0">
          {isHomePage && !course.isOwned ? (
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full flex gap-2"
            >
              <Button
                className="flex-1 bg-[#dbe1e3] font-semibold text-gray-900 shadow-lg transition-all duration-300 hover:text-white hover:shadow-xl dark:bg-zinc-700 dark:text-zinc-100"
                onMouseEnter={(e) => {
                  if (!isInCart(course.id) && !isCourseLoading(course.id)) {
                    e.currentTarget.style.backgroundColor = "#873b6f";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isInCart(course.id) && !isCourseLoading(course.id)) {
                    e.currentTarget.style.backgroundColor = "";
                  }
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                  handleAddToCart(course.id);
                }}
                disabled={isInCart(course.id) || isCourseLoading(course.id)}
              >
                <ShoppingCart className="w-4 h-4 ml-2" />
                {isCourseLoading(course.id)
                  ? "جاري الإضافة..."
                  : isInCart(course.id)
                  ? "في السلة"
                  : "أضف إلى السلة"}
              </Button>
              <Button
                className="flex-1 bg-[#dbe1e3] font-semibold text-gray-900 shadow-lg transition-all duration-300 hover:text-white hover:shadow-xl dark:bg-zinc-700 dark:text-zinc-100"
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#873b6f";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "";
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  router.push(coursePublicPath(course));
                }}
              >
                <Play className="w-4 h-4 ml-2" />
                تصفح المادة
              </Button>
            </motion.div>
          ) : (
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full"
            >
              {course.isOwned ? (
                <Button
                  className="w-full bg-[#dbe1e3] font-semibold text-gray-900 shadow-lg transition-all duration-300 hover:text-white hover:shadow-xl dark:bg-zinc-700 dark:text-zinc-100"
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "#873b6f";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "";
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    router.push(coursePublicPath(course));
                  }}
                >
                  <Play className="w-4 h-4 ml-2" />
                  افتح الدورة
                </Button>
              ) : (
                <Button
                  className="w-full bg-[#dbe1e3] font-semibold text-gray-900 shadow-lg transition-all duration-300 hover:text-white hover:shadow-xl dark:bg-zinc-700 dark:text-zinc-100"
                  onMouseEnter={(e) => {
                    if (!isInCart(course.id) && !isCourseLoading(course.id)) {
                      e.currentTarget.style.backgroundColor = "#873b6f";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isInCart(course.id) && !isCourseLoading(course.id)) {
                      e.currentTarget.style.backgroundColor = "";
                    }
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    e.preventDefault();
                    handleAddToCart(course.id);
                  }}
                  disabled={isInCart(course.id) || isCourseLoading(course.id)}
                >
                  <ShoppingCart className="w-4 h-4 ml-2" />
                  {isCourseLoading(course.id)
                    ? "جاري الإضافة..."
                    : isInCart(course.id)
                    ? "في السلة"
                    : "أضف إلى السلة"}
                </Button>
              )}
            </motion.div>
          )}
        </CardFooter>
      </Card>
    </motion.div>
  );
}
