"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Star, Clock, Users, Play, ShoppingCart } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { getCourses } from "@/server-actions/course";
import { Course } from "@/types/course";
import {
  formatMoney,
  formatPriceWithDiscountPercentage,
} from "@/components/helpers/formatMoney";
import { useCart } from "@/contexts/CartContext";
import { getUser } from "@/server-actions/auth";
import { LoginPromptModal } from "@/components/modals/LoginPromptModal";

// Background component for gradient effects
function CoursesBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Top-left corner fade - curved */}
      <div
        className="absolute top-0 left-0 w-64 sm:w-80 lg:w-96 h-64 sm:h-80 lg:h-96"
        style={{
          background: `radial-gradient(circle at 0% 0%, #c44c6b 0%, #c44c6b 30%, transparent 50%)`,
          opacity: 0.18,
        }}
      />

      {/* Top-right corner fade - curved */}
      <div
        className="absolute top-0 right-0 w-64 sm:w-80 lg:w-96 h-64 sm:h-80 lg:h-96"
        style={{
          background: `radial-gradient(circle at 100% 0%, #ad445f 0%, #ad445f 30%, transparent 50%)`,
          opacity: 0.18,
        }}
      />

      {/* Bottom-left corner fade - curved */}
      <div
        className="absolute bottom-0 left-0 w-64 sm:w-80 lg:w-96 h-64 sm:h-80 lg:h-96"
        style={{
          background: `radial-gradient(circle at 0% 100%, #ad445f 0%, #ad445f 25%, transparent 45%)`,
          opacity: 0.15,
        }}
      />

      {/* Bottom-right corner fade - curved */}
      <div
        className="absolute bottom-0 right-0 w-64 sm:w-80 lg:w-96 h-64 sm:h-80 lg:h-96"
        style={{
          background: `radial-gradient(circle at 100% 100%, #c44c6b 0%, #c44c6b 25%, transparent 45%)`,
          opacity: 0.15,
        }}
      />
    </div>
  );
}

// Course card component
function CourseCard({
  course,
  index,
  isInView,
  onAddToCartClick,
}: {
  course: Course;
  index: number;
  isInView: boolean;
  onAddToCartClick: (courseId: string) => void;
}) {
  const { addToCart, isInCart } = useCart();
  const router = useRouter();
  const [isSafari, setIsSafari] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Detect Safari browser
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const userAgent = navigator.userAgent.toLowerCase();
      setIsSafari(/safari/.test(userAgent) && !/chrome/.test(userAgent));
    }
  }, []);

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    if (hours === 0) {
      return `${remainingMinutes} دقيقة`;
    } else if (remainingMinutes === 0) {
      return `${hours} ساعة`;
    } else {
      return `${hours} ساعة ${remainingMinutes} دقيقة`;
    }
  };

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
      <Card className="overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-500 transform-gpu bg-white/80 backdrop-blur-sm h-full flex flex-col">
        <CardHeader className="p-0 relative overflow-hidden">
          <motion.div
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden"
          >
            <img
              src={course.thumbnail || "/placeholder.svg"}
              alt={course.title}
              className="w-full h-56 object-cover"
              width={400}
              height={224}
              loading={isSafari || index < 3 ? "eager" : "lazy"}
              decoding="async"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                if (!target.src.endsWith('/placeholder.svg')) {
                  target.src = '/placeholder.svg';
                  target.onerror = null; // Prevent infinite loop
                }
              }}
              style={{
                display: 'block',
                maxWidth: '100%',
              }}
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
          </motion.div>

          {/* Discount Badge - Moved to left corner */}
          {course.price && course.discountPercentage && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: index * 0.2 + 0.7 }}
              className="absolute top-4 left-4"
            >
              <Badge className="bg-gradient-to-r from-red-600 to-pink-600 text-white font-bold text-xs">
                {
                  formatPriceWithDiscountPercentage(
                    course.price,
                    course.discountPercentage
                  ).discountText
                }
              </Badge>
            </motion.div>
          )}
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
                    <span className="text-xl font-bold text-[#c44c6b]">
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
                  <span className="text-xl font-bold text-[#c44c6b]">
                    {formatMoney(course.price)}
                  </span>
                  <img src="/SAR.svg" alt="SAR" className="w-5 h-5" />
                </div>
              )}
            </div>
          </div>

          {/* Teacher Name */}
          <p className="text-sm text-gray-600 mb-1 font-medium">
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
            <Badge className="bg-gradient-to-r from-[#c44c6b]/5 to-[#ad445f]/5 text-white border border-[#c44c6b]/20 text-xs px-2 py-1">
              {course.level}
            </Badge>
            <Badge className="bg-gradient-to-r from-[#c44c6b]/5 to-[#ad445f]/5 text-white border border-[#c44c6b]/20 text-xs px-2 py-1">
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
              className="w-full bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:opacity-90 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
              onClick={(e) => {
                e.stopPropagation();
                onAddToCartClick(course.id);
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

export default function CoursesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const router = useRouter();
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showLoginModal, setShowLoginModal] = useState(false);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);
        const fetchedCourses = await getCourses({
          sortBy: "rating",
          sortOrder: "desc",
          limit: 10,
        });
        setCourses(fetchedCourses.courses);
      } catch (err) {
        setError("فشل في تحميل الدورات");
        console.error("Error fetching courses:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  const { addToCart } = useCart();

  const handleAddToCart = async (courseId: string) => {
    try {
      const user = await getUser();
      if (!user) {
        setShowLoginModal(true);
        return;
      }
      await addToCart(courseId);
    } catch (error) {
      console.error("Error:", error);
    }
  };

  if (loading) {
    return (
      <section
        id="courses-section"
        ref={ref}
        dir="rtl"
        className="py-8 bg-white"
      >
        <div className="container mx-auto px-4">
          <div className="text-right mb-16">
            <h2
              className="text-4xl md:text-5xl font-bold text-black mb-2 flex items-center gap-2 ml-auto"
              dir="rtl"
              style={{
                lineHeight: "1.4",
                paddingTop: "0",
                paddingBottom: "0.1rem",
              }}
            >
              <Image
                src="/favi.png"
                alt="Bullet point"
                width={80}
                height={80}
                className="object-contain transition-all duration-300 hover:scale-110 hover:rotate-12 hover:drop-shadow-lg cursor-pointer"
              />
              <span
                style={{
                  lineHeight: "1.4",
                  paddingTop: "0.5rem",
                  paddingBottom: "0.5rem",
                  display: "inline-block",
                }}
              >
                <span
                  className="bg-gradient-to-r from-[#c44c6b] to-black bg-clip-text text-transparent"
                  style={{
                    lineHeight: "1.4",
                    display: "inline-block",
                    paddingBottom: "0.2rem",
                  }}
                >
                  الدورات الأكثر تقييماً
                </span>
              </span>
            </h2>
            <p
              className="text-xl text-black text-right"
              style={{ marginLeft: "auto", maxWidth: "fit-content" }}
            >
              جاري التحميل...
            </p>
          </div>
          <div className="flex gap-8 overflow-x-auto pb-6 scrollbar-hide">
            {[...Array(4)].map((_, index) => (
              <div key={index} className="flex-shrink-0 w-96">
                <Card className="overflow-hidden border-0 shadow-xl bg-white/80 backdrop-blur-sm">
                  <div className="h-56 bg-gray-200 animate-pulse"></div>
                  <CardContent className="p-6">
                    <div className="h-6 bg-gray-200 animate-pulse mb-3"></div>
                    <div className="h-4 bg-gray-200 animate-pulse mb-4"></div>
                    <div className="h-8 bg-gray-200 animate-pulse"></div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section
        id="courses-section"
        ref={ref}
        dir="rtl"
        className="py-8 bg-white"
      >
        <div className="container mx-auto px-4">
          <div className="text-right">
            <h2
              className="text-4xl md:text-5xl font-bold text-black mb-2 flex items-center gap-2 ml-auto"
              dir="rtl"
              style={{
                lineHeight: "1.4",
                paddingTop: "0",
                paddingBottom: "0.1rem",
              }}
            >
              <Image
                src="/favi.png"
                alt="Bullet point"
                width={80}
                height={80}
                className="object-contain transition-all duration-300 hover:scale-110 hover:rotate-12 hover:drop-shadow-lg cursor-pointer"
              />
              <span
                style={{
                  lineHeight: "1.4",
                  paddingTop: "0.5rem",
                  paddingBottom: "0.5rem",
                  display: "inline-block",
                }}
              >
                <span
                  className="bg-gradient-to-r from-[#c44c6b] to-black bg-clip-text text-transparent"
                  style={{
                    lineHeight: "1.4",
                    display: "inline-block",
                    paddingBottom: "0.2rem",
                  }}
                >
                  الدورات الأكثر تقييماً
                </span>
              </span>
            </h2>
            <p
              className="text-xl text-black text-right"
              style={{ marginLeft: "auto", maxWidth: "fit-content" }}
            >
              {error}
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="courses-section" ref={ref} dir="rtl" className="py-8 bg-white">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="text-right mb-16 px-4"
      >
        <h2
          className="text-4xl md:text-5xl font-bold text-black mb-2 flex items-center gap-2 ml-auto"
          dir="rtl"
          style={{
            lineHeight: "1.4",
            paddingTop: "0",
            paddingBottom: "0.1rem",
          }}
        >
          <Image
            src="/favi.png"
            alt="Bullet point"
            width={80}
            height={80}
            className="object-contain transition-all duration-300 hover:scale-110 hover:rotate-12 hover:drop-shadow-lg cursor-pointer"
          />
          <span
            style={{
              lineHeight: "1.4",
              paddingTop: "0.5rem",
              paddingBottom: "0.5rem",
              display: "inline-block",
            }}
          >
            <span
              className="bg-gradient-to-r from-[#c44c6b] to-black bg-clip-text text-transparent"
              style={{
                lineHeight: "1.4",
                display: "inline-block",
                paddingBottom: "0.2rem",
              }}
            >
              الدورات الأكثر تقييماً
            </span>
          </span>
        </h2>
        <p
          className="text-xl text-black text-right"
          style={{ marginLeft: "auto", maxWidth: "fit-content" }}
        >
          اكتشف مجموعة من أفضل الدورات التدريبية المصممة خصيصاً لتطوير مهاراتك
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="mb-16 px-4"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {courses.slice(0, 6).map((course, index) => (
            <CourseCard
              key={course.id}
              course={course}
              index={index}
              isInView={isInView}
              onAddToCartClick={handleAddToCart}
            />
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 1 }}
        className="text-center px-4"
      >
        <motion.button
          onClick={() => router.push("/all-courses")}
          whileHover={{
            scale: 1.05,
            boxShadow: "0 20px 40px rgba(196, 76, 107, 0.3)",
          }}
          whileTap={{ scale: 0.95 }}
          className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] text-white px-8 py-4 rounded-full font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer"
        >
          اعرض المزيد
        </motion.button>
      </motion.div>

      {/* Luxury Separator Line */}
      <div className="relative mt-16 mb-8">
        <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-black to-transparent"></div>
      </div>

      {/* Login Prompt Modal */}
      <LoginPromptModal
        open={showLoginModal}
        onOpenChange={setShowLoginModal}
      />
    </section>
  );
}
//gadaou.ai
