"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { getCourses } from "@/server-actions/course";
import { Course } from "@/types/course";
import { useCart } from "@/contexts/CartContext";
import { LoginPromptModal } from "@/components/modals/LoginPromptModal";
import { CourseCard } from "@/components/course";

// Background component for gradient effects
function CoursesBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Top-left corner fade - curved */}
      <div
        className="absolute top-0 left-0 h-64 w-64 opacity-[0.18] dark:opacity-[0.14] sm:h-80 sm:w-80 lg:h-96 lg:w-96"
        style={{
          background: `radial-gradient(circle at 0% 0%, #873b6f 0%, #873b6f 30%, transparent 50%)`,
        }}
      />

      {/* Top-right corner fade - curved */}
      <div
        className="absolute top-0 right-0 h-64 w-64 opacity-[0.18] dark:opacity-[0.14] sm:h-80 sm:w-80 lg:h-96 lg:w-96"
        style={{
          background: `radial-gradient(circle at 100% 0%, #873b6f 0%, #873b6f 30%, transparent 50%)`,
        }}
      />

      {/* Bottom-left corner fade - curved */}
      <div
        className="absolute bottom-0 left-0 h-64 w-64 opacity-[0.15] dark:opacity-[0.12] sm:h-80 sm:w-80 lg:h-96 lg:w-96"
        style={{
          background: `radial-gradient(circle at 0% 100%, #873b6f 0%, #873b6f 25%, transparent 45%)`,
        }}
      />

      {/* Bottom-right corner fade - curved */}
      <div
        className="absolute bottom-0 right-0 h-64 w-64 opacity-[0.15] dark:opacity-[0.12] sm:h-80 sm:w-80 lg:h-96 lg:w-96"
        style={{
          background: `radial-gradient(circle at 100% 100%, #873b6f 0%, #873b6f 25%, transparent 45%)`,
        }}
      />
    </div>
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
      // Let CartContext handle authentication and errors
      await addToCart(courseId);
    } catch (error) {
      // Error handling is done in CartContext with toast notifications
      console.error("Error in handleAddToCart:", error);
    }
  };

  if (loading) {
    return (
      <section
        id="courses-section"
        ref={ref}
        dir="rtl"
        className="bg-white pt-20 pb-2 dark:bg-background md:pt-24"
      >
        <div className="container mx-auto px-4">
          <div className="text-right mb-16">
            <h2
              className="mb-2 flex items-center gap-2 text-4xl font-bold text-black dark:text-zinc-100 md:text-5xl ml-auto"
              dir="rtl"
              style={{
                lineHeight: "1.4",
                paddingTop: "0",
                paddingBottom: "0.1rem",
              }}
            >
              <Image
                src="/icon2.png"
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
                  className="bg-gradient-to-r from-[#873b6f] to-black bg-clip-text text-transparent dark:from-[#d4a5cf] dark:to-zinc-300"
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
              className="text-right text-xl font-medium text-black dark:text-zinc-200"
              style={{ marginLeft: "auto", maxWidth: "fit-content", fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1' }}
            >
              جاري التحميل...
            </p>
          </div>
          <div className="flex gap-8 overflow-x-auto pb-6 scrollbar-hide">
            {[...Array(4)].map((_, index) => (
              <div key={index} className="flex-shrink-0 w-96">
                <Card className="overflow-hidden border-0 bg-white/80 shadow-xl backdrop-blur-sm dark:bg-card/80">
                  <div className="h-56 animate-pulse bg-gray-200 dark:bg-zinc-700"></div>
                  <CardContent className="p-6">
                    <div className="mb-3 h-6 animate-pulse bg-gray-200 dark:bg-zinc-700"></div>
                    <div className="mb-4 h-4 animate-pulse bg-gray-200 dark:bg-zinc-700"></div>
                    <div className="h-8 animate-pulse bg-gray-200 dark:bg-zinc-700"></div>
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
        className="bg-white pt-20 pb-2 dark:bg-background md:pt-24"
      >
        <div className="container mx-auto px-4">
          <div className="text-right">
            <h2
              className="mb-2 flex items-center gap-2 text-4xl font-bold text-black dark:text-zinc-100 md:text-5xl ml-auto"
              dir="rtl"
              style={{
                lineHeight: "1.4",
                paddingTop: "0",
                paddingBottom: "0.1rem",
              }}
            >
              <Image
                src="/icon2.png"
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
                  className="bg-gradient-to-r from-[#873b6f] to-black bg-clip-text text-transparent dark:from-[#d4a5cf] dark:to-zinc-300"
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
              className="text-right text-xl font-medium text-black dark:text-zinc-200"
              style={{ marginLeft: "auto", maxWidth: "fit-content", fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1' }}
            >
              {error}
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="courses-section" ref={ref} dir="rtl" className="bg-white pt-20 pb-2 dark:bg-background md:pt-24">
      {/* Header: title + subtitle right, orange pill button left */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="mx-auto mb-20 flex max-w-6xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:gap-8 md:mb-24"
      >
        <div className="min-w-0 flex-1 text-right">
          <h2
            className="mb-2 text-3xl font-bold text-[#6f2c6f] dark:text-[#d4a5cf] md:text-4xl"
            dir="rtl"
            style={{ lineHeight: 1.3 }}
          >
            الدورات الأكثر تقييماً
          </h2>
          <p
            className="text-base text-black dark:text-zinc-200"
            style={{ lineHeight: 1.6 }}
          >
            اكتشف مجموعة من أفضل الدورات التدريبية المصممة خصيصاً لتطوير مهاراتك
          </p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="mb-6 px-4"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 gap-y-16 max-w-6xl mx-auto">
          {courses.slice(0, 6).map((course, index) => (
            <CourseCard
              key={course.id}
              course={course}
              categories={[]}
              viewMode="grid"
              index={index}
              isInView={isInView}
              onAddToCartClick={handleAddToCart}
              isHomePage={true}
            />
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.45 }}
        className="flex justify-center px-4 pb-6"
      >
        <motion.button
          type="button"
          onClick={() => router.push("/all-courses")}
          className="w-full shrink-0 rounded-full px-7 py-3.5 text-base font-semibold text-white shadow-md transition-colors text-center sm:w-auto sm:text-right"
          style={{ backgroundColor: "#f9a249" }}
          whileHover={{ scale: 1.05, boxShadow: "0 6px 20px rgba(249, 162, 73, 0.4)" }}
          whileTap={{ scale: 0.98 }}
        >
          عرض كل المواد
        </motion.button>
      </motion.div>

      {/* Login Prompt Modal */}
      <LoginPromptModal
        open={showLoginModal}
        onOpenChange={setShowLoginModal}
      />
    </section>
  );
}
//gadaou.ai
