"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Star, Play, ShoppingCart } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Course } from "@/types/course";
import {
  formatMoney,
  formatPriceWithDiscountPercentage,
} from "../helpers/formatMoney";
import { useCart } from "@/contexts/CartContext";
import { LoginPromptModal } from "../modals/LoginPromptModal";

interface RelatedCoursesProps {
  courses: Course[];
}

export default function RelatedCourses({ courses }: RelatedCoursesProps) {
  const router = useRouter();
  const { addToCart, isInCart, isCourseLoading } = useCart();
  const [showLoginModal, setShowLoginModal] = useState(false);

  const handleAddToCart = async (courseId: string) => {
    // Prevent multiple clicks
    if (isCourseLoading(courseId) || isInCart(courseId)) {
      return;
    }

    try {
      // Let CartContext handle authentication and errors
      await addToCart(courseId);
    } catch (error) {
      // Error handling is done in CartContext with toast notifications
      console.error("Error in handleAddToCart:", error);
    }
  };

  return (
    <section className="mt-16">
      <h2 className="text-3xl font-bold text-gray-900 mb-12">دورات ذات صلة</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {courses.map((course, index) => (
          <motion.div
            key={course.id}
            initial={{ opacity: 0, y: 50, rotateY: -15 }}
            animate={{
              opacity: 1,
              y: 0,
              rotateY: 0,
            }}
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
                    src={course.thumbnail || course.image || "/placeholder.svg"}
                    alt={course.title}
                    className="w-full h-56 object-cover"
                  />
                  <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity duration-300" style={{ backgroundColor: '#873b6f' }} />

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
                  {course.price && course.discountPercentage && (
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
                  )}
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
                  <div className="flex flex-col items-end ml-4 mt-1">
                    {course.discountPercentage && course.price ? (
                      <>
                        <div className="flex items-center gap-1">
                          <span className="text-xl font-bold" style={{ color: '#873b6f' }}>
                            {
                              formatPriceWithDiscountPercentage(
                                course.price,
                                course.discountPercentage
                              ).currentPrice
                            }
                          </span>
                          <img src="/SAR.svg" alt="SAR" className="w-5 h-5" />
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
                        <span className="text-xl font-bold" style={{ color: '#873b6f' }}>
                          {formatMoney(course.price)}
                        </span>
                        <img src="/SAR.svg" alt="SAR" className="w-5 h-5" />
                      </div>
                    )}
                  </div>
                </div>

                {/* Teacher Name */}
                <p className="text-sm text-gray-600 mb-1 font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>
                  {course.teacher?.firstName} {course.teacher?.lastName}
                </p>

                <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    <span>{course.rating.toFixed(1)}</span>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-2">
                  <Badge
                    className="bg-[#dbe1e3] text-gray-900 text-xs px-2 py-1 hover:text-white transition-all duration-300 cursor-pointer"
                    style={{ backgroundColor: "#dbe1e3" }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = "#873b6f";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = "#dbe1e3";
                    }}
                  >
                    {course.level}
                  </Badge>
                  <Badge
                    className="bg-[#dbe1e3] text-gray-900 text-xs px-2 py-1 hover:text-white transition-all duration-300 cursor-pointer"
                    style={{ backgroundColor: "#dbe1e3" }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = "#873b6f";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = "#dbe1e3";
                    }}
                  >
                    {course.lessonsCount || course._count?.lessons || 0} درس
                  </Badge>
                </div>
              </CardContent>

              <CardFooter className="p-6 pt-0">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full"
                >
                  <Button
                    className="w-full hover:opacity-90 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                    style={{ backgroundColor: '#873b6f' }}
                    onMouseEnter={(e) => {
                      if (!isInCart(course.id) && !isCourseLoading(course.id)) {
                        e.currentTarget.style.backgroundColor = '#6d2f5a';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isInCart(course.id) && !isCourseLoading(course.id)) {
                        e.currentTarget.style.backgroundColor = '#873b6f';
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
                </motion.div>
              </CardFooter>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Login Prompt Modal */}
      <LoginPromptModal
        open={showLoginModal}
        onOpenChange={setShowLoginModal}
      />
    </section>
  );
}
