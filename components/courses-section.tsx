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
        className="absolute top-0 left-0 w-64 sm:w-80 lg:w-96 h-64 sm:h-80 lg:h-96"
        style={{
          background: `radial-gradient(circle at 0% 0%, #873b6f 0%, #873b6f 30%, transparent 50%)`,
          opacity: 0.18,
        }}
      />

      {/* Top-right corner fade - curved */}
      <div
        className="absolute top-0 right-0 w-64 sm:w-80 lg:w-96 h-64 sm:h-80 lg:h-96"
        style={{
          background: `radial-gradient(circle at 100% 0%, #873b6f 0%, #873b6f 30%, transparent 50%)`,
          opacity: 0.18,
        }}
      />

      {/* Bottom-left corner fade - curved */}
      <div
        className="absolute bottom-0 left-0 w-64 sm:w-80 lg:w-96 h-64 sm:h-80 lg:h-96"
        style={{
          background: `radial-gradient(circle at 0% 100%, #873b6f 0%, #873b6f 25%, transparent 45%)`,
          opacity: 0.15,
        }}
      />

      {/* Bottom-right corner fade - curved */}
      <div
        className="absolute bottom-0 right-0 w-64 sm:w-80 lg:w-96 h-64 sm:h-80 lg:h-96"
        style={{
          background: `radial-gradient(circle at 100% 100%, #873b6f 0%, #873b6f 25%, transparent 45%)`,
          opacity: 0.15,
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
                  className="bg-gradient-to-r from-[#873b6f] to-black bg-clip-text text-transparent"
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
              className="text-xl text-black text-right font-medium"
              style={{ marginLeft: "auto", maxWidth: "fit-content", fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1' }}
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
                  className="bg-gradient-to-r from-[#873b6f] to-black bg-clip-text text-transparent"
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
              className="text-xl text-black text-right font-medium"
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
              className="bg-gradient-to-r from-[#873b6f] to-black bg-clip-text text-transparent"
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
          className="text-xl text-black text-right font-medium"
          style={{ marginLeft: "auto", maxWidth: "fit-content", fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1' }}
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
          className="bg-gradient-to-r from-[#873b6f] to-[#873b6f] text-white px-8 py-4 rounded-full font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer"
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
