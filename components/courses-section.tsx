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
import { Star, Clock, Users, Play } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { getCourses } from "@/server-actions/course";
import { Course } from "@/types/course";
import {
  formatMoney,
  formatPriceWithDiscountPercentage,
} from "@/components/helpers/formatMoney";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  Autoplay,
  Mousewheel,
  FreeMode,
  EffectCoverflow,
} from "swiper/modules";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/effect-coverflow";

// Custom styles for Swiper
const swiperStyles = `
  .courses-swiper {
    padding: 0 0 20px 0;
    overflow: visible;
    width: 100%;
  }
  
  .courses-swiper .swiper-wrapper {
    align-items: stretch;
    transition-timing-function: linear;
  }
  
  .courses-swiper .swiper-slide {
    height: auto;
    display: flex;
    width: 384px !important; /* 24rem = 384px for w-96 */
    flex-shrink: 0;
  }
  
  .courses-swiper .swiper-slide-active {
    transform: scale(1.02);
    transition: transform 0.3s ease;
  }
  
  .courses-swiper .swiper-slide:hover {
    transform: scale(1.05);
    transition: transform 0.3s ease;
  }
  
  /* Enhanced card styling for bigger cards */
  .courses-swiper .swiper-slide .group {
    width: 100%;
    height: 100%;
  }
  
  /* Smooth infinite scroll animation */
  .courses-swiper .swiper-wrapper {
    transition-timing-function: cubic-bezier(0.25, 0.46, 0.45, 0.94);
    transform: translate3d(0, 0, 0);
  }
  
  /* Better slide positioning for immediate visibility */
  .courses-swiper {
    overflow: visible !important;
  }
  
  .courses-swiper .swiper-container {
    overflow: visible !important;
  }
  
  /* Hide scrollbar for webkit browsers */
  .courses-swiper::-webkit-scrollbar {
    display: none;
  }
  
  /* Hide scrollbar for Firefox */
  .courses-swiper {
    scrollbar-width: none;
  }
  
  /* Responsive adjustments for larger cards */
  @media (max-width: 640px) {
    .courses-swiper .swiper-slide {
      width: 320px !important; /* Smaller on mobile */
    }
  }
  
  @media (min-width: 641px) and (max-width: 768px) {
    .courses-swiper .swiper-slide {
      width: 352px !important;
    }
  }
`;

// Background component for gradient effects
function CoursesBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Top-left corner fade - curved */}
      <div
        className="absolute top-0 left-0 w-96 h-96"
        style={{
          background: `radial-gradient(circle at 0% 0%, #c44c6b 0%, #c44c6b 30%, transparent 50%)`,
          opacity: 0.18,
        }}
      />

      {/* Top-right corner fade - curved */}
      <div
        className="absolute top-0 right-0 w-96 h-96"
        style={{
          background: `radial-gradient(circle at 100% 0%, #ad445f 0%, #ad445f 30%, transparent 50%)`,
          opacity: 0.18,
        }}
      />

      {/* Bottom-left corner fade - curved */}
      <div
        className="absolute bottom-0 left-0 w-96 h-96"
        style={{
          background: `radial-gradient(circle at 0% 100%, #ad445f 0%, #ad445f 25%, transparent 45%)`,
          opacity: 0.15,
        }}
      />

      {/* Bottom-right corner fade - curved */}
      <div
        className="absolute bottom-0 right-0 w-96 h-96"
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
}: {
  course: Course;
  index: number;
  isInView: boolean;
}) {
  const router = useRouter();

  const formatStudents = (count: number) => {
    if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}k`;
    }
    return count.toString();
  };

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
            className="relative"
          >
            <img
              src={course.thumbnail || "/placeholder.svg"}
              alt={course.title}
              className="w-full h-56 object-contain"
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

          {/* Price Badge */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: index * 0.2 + 0.5 }}
            className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm rounded-full px-3 py-1 shadow-lg"
          >
            <span className="text-sm font-bold text-pink-600">
              {course.discountPercentage && course.price
                ? formatPriceWithDiscountPercentage(
                    course.price,
                    course.discountPercentage
                  ).currentPrice
                : formatMoney(course.price)}
            </span>
          </motion.div>

          {/* Discount Badge */}
          {course.price && course.discountPercentage && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: index * 0.2 + 0.7 }}
              className="absolute bottom-4 right-4"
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

        <CardContent className="p-6 flex-1">
          <motion.h3
            className="text-xl font-bold mb-3 text-gray-800 group-hover:text-gray-900 transition-colors"
            whileHover={{ scale: 1.02 }}
          >
            {course.title}
          </motion.h3>

          <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4 text-yellow-500 fill-current" />
              <span>{course.rating.toFixed(1)}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Users className="w-4 h-4" />
              <span>{formatStudents(course._count?.enrollments || 0)}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>{formatDuration(course.duration)}</span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="w-full flex flex-row-reverse items-baseline gap-2 justify-end">
              {course.discountPercentage && course.price ? (
                <div className="flex flex-col items-end">
                  <span className="text-2xl font-bold text-[#c44c6b]">
                    {
                      formatPriceWithDiscountPercentage(
                        course.price,
                        course.discountPercentage
                      ).currentPrice
                    }
                  </span>
                  <span className="text-lg text-gray-500 line-through">
                    {
                      formatPriceWithDiscountPercentage(
                        course.price,
                        course.discountPercentage
                      ).originalPrice
                    }
                  </span>
                </div>
              ) : (
                <span className="text-2xl font-bold text-[#c44c6b]">
                  {formatMoney(course.price)}
                </span>
              )}
            </div>
          </div>
        </CardContent>

        <CardFooter className="p-6 pt-0">
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full"
          >
            <Button className="w-full bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:opacity-90 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300">
              التسجيل الآن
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
            <h2 className="text-4xl md:text-5xl font-bold text-black mb-2 flex items-center gap-2 ml-auto" dir="rtl" style={{lineHeight: '1.4', paddingTop: '0', paddingBottom: '0.1rem'}}>
              <Image
                src="/favi.png"
                alt="Bullet point"
                width={80}
                height={80}
                className="object-contain transition-all duration-300 hover:scale-110 hover:rotate-12 hover:drop-shadow-lg cursor-pointer"
              />
              <span style={{lineHeight: '1.4', paddingTop: '0.5rem', paddingBottom: '0.5rem', display: 'inline-block'}}>
                <span className="bg-gradient-to-r from-[#c44c6b] to-black bg-clip-text text-transparent" style={{lineHeight: '1.4', display: 'inline-block', paddingBottom: '0.2rem'}}>الدورات الأكثر تقييماً</span>
              </span>
            </h2>
            <p className="text-xl text-black text-right" style={{marginLeft: 'auto', maxWidth: 'fit-content'}}>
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
            <h2 className="text-4xl md:text-5xl font-bold text-black mb-2 flex items-center gap-2 ml-auto" dir="rtl" style={{lineHeight: '1.4', paddingTop: '0', paddingBottom: '0.1rem'}}>
              <Image
                src="/favi.png"
                alt="Bullet point"
                width={80}
                height={80}
                className="object-contain transition-all duration-300 hover:scale-110 hover:rotate-12 hover:drop-shadow-lg cursor-pointer"
              />
              <span style={{lineHeight: '1.4', paddingTop: '0.5rem', paddingBottom: '0.5rem', display: 'inline-block'}}>
                <span className="bg-gradient-to-r from-[#c44c6b] to-black bg-clip-text text-transparent" style={{lineHeight: '1.4', display: 'inline-block', paddingBottom: '0.2rem'}}>الدورات الأكثر تقييماً</span>
              </span>
            </h2>
            <p className="text-xl text-black text-right" style={{marginLeft: 'auto', maxWidth: 'fit-content'}}>{error}</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="courses-section"
      ref={ref}
      dir="rtl"
      className="py-8 bg-white"
    >
      <style dangerouslySetInnerHTML={{ __html: swiperStyles }} />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-right mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-2 flex items-center gap-2 ml-auto" dir="rtl" style={{lineHeight: '1.4', paddingTop: '0', paddingBottom: '0.1rem'}}>
            <Image
              src="/favi.png"
              alt="Bullet point"
              width={80}
              height={80}
              className="object-contain transition-all duration-300 hover:scale-110 hover:rotate-12 hover:drop-shadow-lg cursor-pointer"
            />
            <span style={{lineHeight: '1.4', paddingTop: '0.5rem', paddingBottom: '0.5rem', display: 'inline-block'}}>
              <span className="bg-gradient-to-r from-[#c44c6b] to-black bg-clip-text text-transparent" style={{lineHeight: '1.4', display: 'inline-block', paddingBottom: '0.2rem'}}>الدورات الأكثر تقييماً</span>
            </span>
          </h2>
          <p className="text-xl text-black text-right" style={{marginLeft: 'auto', maxWidth: 'fit-content'}}>
            اكتشف مجموعة من أفضل الدورات التدريبية المصممة خصيصاً لتطوير مهاراتك
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-16"
        >
          <Swiper
            modules={[Autoplay, Mousewheel, FreeMode, EffectCoverflow]}
            spaceBetween={32}
            slidesPerView="auto"
            dir="rtl"
            freeMode={{
              enabled: true,
              sticky: false,
              momentum: true,
              momentumRatio: 0.25,
              momentumBounce: false,
            }}
            loop={true}
            mousewheel={{
              forceToAxis: true,
              sensitivity: 2,
              releaseOnEdges: true,
            }}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            speed={800}
            breakpoints={{
              320: {
                slidesPerView: 1.3,
                spaceBetween: 16,
              },
              640: {
                slidesPerView: 2.2,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 2.8,
                spaceBetween: 24,
              },
              1024: {
                slidesPerView: 3.5,
                spaceBetween: 28,
              },
              1280: {
                slidesPerView: 4.2,
                spaceBetween: 32,
              },
            }}
            className="courses-swiper"
          >
            {courses.map((course, index) => (
              <SwiperSlide key={course.id} className="!w-96">
                <CourseCard course={course} index={index} isInView={isInView} />
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-center"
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
      </div>

      {/* Luxury Separator Line */}
      <div className="relative mt-16 mb-8">
        <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-black to-transparent"></div>
      </div>
    </section>
  );
}
//gadaou.ai