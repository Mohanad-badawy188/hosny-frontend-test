"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Star, Clock, Play, ShoppingCart, User } from "lucide-react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Course, Category } from "@/types/course";
import Image from "next/image";
import { formatHours } from "../helpers/formatHours";
import {
  formatMoney,
  formatPriceWithDiscountPercentage,
} from "../helpers/formatMoney";
import { useCart } from "@/contexts/CartContext";

interface CourseCardProps {
  course: Course;
  categories: Category[];
  viewMode: "grid" | "list";
  index?: number;
  isInView?: boolean;
}

interface CourseCardWithModalProps extends CourseCardProps {
  onAddToCartClick?: (courseId: string) => void;
}

export default function CourseCard({
  course,
  categories,
  viewMode,
  index = 0,
  isInView = true,
  onAddToCartClick,
}: CourseCardWithModalProps) {
  const { addToCart, isInCart } = useCart();
  const router = useRouter();

  const handleAddToCart = async (courseId: string) => {
    if (onAddToCartClick) {
      onAddToCartClick(courseId);
    } else {
      await addToCart(courseId);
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
        duration: 0.8,
        delay: index * 0.2,
        type: "spring",
        stiffness: 100,
      }}
      whileHover={{
        y: -15,
        rotateY: 5,
        boxShadow: "0 25px 50px rgba(0,0,0,0.15)",
      }}
      className="group cursor-pointer perspective-1000 h-full"
      onClick={() => router.push(`/course/${course.id}`)}
    >
      <Card className="overflow-visible border-2 border-[#dbe1e3] shadow-xl hover:shadow-2xl transition-all duration-500 transform-gpu bg-white/80 backdrop-blur-sm h-full flex flex-col rounded-2xl">
        <CardHeader className="p-4 pb-0 relative">
          <motion.div
            whileHover={{ scale: 1.05, y: -5 }}
            transition={{ duration: 0.4 }}
            className="relative -mt-12 mb-4 -mx-2 rounded-xl overflow-hidden shadow-2xl transform translate-y-0"
            style={{
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15), 0 0 0 1px rgba(255, 255, 255, 0.1)',
            }}
          >
            <img
              src={course.thumbnail || "/placeholder.svg"}
              alt={course.title}
              className="w-full h-56 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#c44c6b] to-[#ad445f] opacity-20 group-hover:opacity-30 transition-opacity duration-300" />

            {/* Play Button Overlay */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              whileHover={{ scale: 1, opacity: 1 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center shadow-lg">
                <Play className="w-6 h-6 text-gray-700 ml-1" />
              </div>
            </motion.div>

            {/* Discount Badge - Moved to left bottom corner */}
            {course.price && course.discountPercentage ? (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: index * 0.2 + 0.7 }}
                className="absolute bottom-4 left-4"
              >
                <Badge className="bg-[#dbe1e3] text-gray-900 font-bold text-xs">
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

        <CardContent className="p-5 flex-1">
          {/* Course Title and Price */}
          <div className="flex items-start justify-between mb-1">
            <motion.h3
              className="text-xl font-bold text-gray-800 group-hover:text-gray-900 transition-colors flex-1"
              whileHover={{ scale: 1.02 }}
            >
              {course.title}
            </motion.h3>
            <div className="flex flex-col items-end ml-1 mt-0">
              {course.discountPercentage && course.price ? (
                <>
                  <div className="flex items-center gap-1">
                    <span className="text-2xl font-bold" style={{ color: '#fda04a' }}>
                      {
                        formatPriceWithDiscountPercentage(
                          course.price,
                          course.discountPercentage
                        ).currentPrice
                      }
                    </span>
                    <img src="/SAR.svg" alt="SAR" className="w-6 h-6" />
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-sm text-gray-500 line-through">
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
                  <span className="text-2xl font-bold" style={{ color: '#fda04a' }}>
                    {formatMoney(course.price)}
                  </span>
                  <img src="/SAR.svg" alt="SAR" className="w-6 h-6" />
                </div>
              )}
            </div>
          </div>

          {/* Teacher Name */}
          <div 
            className="flex items-center gap-2 text-base text-gray-600 mb-3 font-medium -mt-4 cursor-pointer hover:text-[#c44c6b] transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              if (course.teacher?.id) {
                router.push(`/teacher-profile/${course.teacher.id}`);
              }
            }}
          >
            <User className="w-4 h-4" />
            <p>
              {course.teacher?.firstName} {course.teacher?.lastName}
            </p>
          </div>

          <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
            <div className="flex items-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.round(course.rating)
                      ? "fill-current"
                      : "text-gray-300"
                  }`}
                  style={i < Math.round(course.rating) ? { color: '#fda04a' } : {}}
                />
              ))}
              <span className="mr-1">{course.rating.toFixed(1)}</span>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-2">
            <Badge 
              className="bg-[#dbe1e3] text-gray-900 text-xs px-2 py-1 hover:text-white transition-all duration-300 cursor-pointer" 
              style={{ backgroundColor: '#dbe1e3' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#873b6f';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#dbe1e3';
              }}
            >
              {course.level}
            </Badge>
            <Badge 
              className="bg-[#dbe1e3] text-gray-900 text-xs px-2 py-1 hover:text-white transition-all duration-300 cursor-pointer" 
              style={{ backgroundColor: '#dbe1e3' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#873b6f';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#dbe1e3';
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
                className="bg-[#dbe1e3] text-gray-900 text-xs px-2 py-1 hover:text-white transition-all duration-300 cursor-pointer" 
                style={{ backgroundColor: '#dbe1e3' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#873b6f';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#dbe1e3';
                }}
              >
                {Math.round(course.duration / 60)} ساعة
              </Badge>
            )}
          </div>
        </CardContent>

        <CardFooter className="p-6 pt-0">
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full"
          >
            <Button
              className="w-full bg-[#dbe1e3] text-gray-900 font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:text-white"
              style={{ backgroundColor: '#dbe1e3' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#873b6f';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#dbe1e3';
              }}
              onClick={(e) => {
                e.stopPropagation();
                handleAddToCart(course.id);
              }}
              disabled={isInCart(course.id)}
            >
              <ShoppingCart className="w-4 h-4 ml-2" />
              {isInCart(course.id) ? "في السلة" : "أضف إلى السلة"}
            </Button>
          </motion.div>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
