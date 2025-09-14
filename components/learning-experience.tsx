"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Play,
  CheckCircle,
  Users,
  Star,
  BookOpen,
  TrendingUp,
  Award,
  Brain,
  Zap,
  Target,
  Heart,
} from "lucide-react";

// Optimized Animated Text Component with reduced motion
const AnimatedText = ({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);

// Optimized Floating Element Component
const FloatingElement = ({
  src,
  className,
  duration = 8,
  delay = 0,
}: {
  src: string;
  className: string;
  duration?: number;
  delay?: number;
}) => (
  <motion.img
    src={src}
    alt="float"
    className={className}
    animate={{
      y: [-8, 8, -8],
      x: [-4, 4, -4],
      rotate: [0, 3, 0],
    }}
    transition={{
      duration,
      repeat: Infinity,
      ease: "easeInOut",
      delay,
    }}
  />
);

export default function LearningExperience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [isLoaded, setIsLoaded] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // Load animations immediately when component mounts
    const timer = setTimeout(() => setIsLoaded(true), 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="learning-experience-section"
      ref={ref}
      dir="rtl"
      className="relative py-20 bg-white overflow-hidden"
    >
      {/* Corner Gradient Fades */}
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

      {/* Optimized Floating Background Elements - Reduced to 2 instead of 3 */}
      {isLoaded && (
        <>
          <FloatingElement
            src="/float.png"
            className="absolute top-16 left-16 w-24 opacity-15 pointer-events-none select-none"
            duration={10}
          />
          <FloatingElement
            src="/float.png"
            className="absolute bottom-12 right-1/4 w-32 opacity-10 pointer-events-none select-none"
            duration={12}
            delay={2}
          />
        </>
      )}

      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <AnimatedText>
            <div>
              <Badge className="mb-6 bg-gradient-to-r from-[#c44c6b] to-[#ad445f] text-white px-4 py-2">
                تجربة مجانية
              </Badge>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
                تعلم مع أفضل المعلمين والمدربين
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                تعلم ببناء مع نخبة المعلمين والمدربين عبر محتوى تعليمي تفاعلي
                يقدم لك تجربة تعلم ممتعة ومميزة
              </p>

              <div className="space-y-4 mb-8">
                {[
                  "640K+ طالب نشط",
                  "خبراء متخصصون في كل مجال",
                  "محتوى تفاعلي ومحدث باستمرار",
                  "دعم فني على مدار الساعة",
                ].map((item, index) => (
                  <div
                    key={item}
                    className="flex items-center space-x-3 space-x-reverse"
                  >
                    <div className="w-6 h-6 rounded-full bg-gradient-to-r from-[#c44c6b] to-[#ad445f] flex items-center justify-center">
                      <Star className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-gray-600">{item}</span>
                  </div>
                ))}
              </div>

              <motion.button
                onClick={() => {
                  // Navigate to all-courses page
                  router.push("/all-courses");
                }}
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 20px 40px rgba(196, 76, 107, 0.3)",
                }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b] text-white px-8 py-4 rounded-full font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer relative z-20"
              >
                <Heart className="w-5 h-5 ml-2 inline" />
                ابدأ رحلتك
              </motion.button>
            </div>
          </AnimatedText>

          <AnimatedText delay={200}>
            <div className="relative">
              {/* Optimized Grade Progress Illustration - Reduced backdrop blur and simplified animations */}
              <div className="h-[500px] rounded-2xl overflow-hidden bg-gradient-to-br from-slate-900 to-slate-800 border border-white/20 p-8">
                <div className="h-full flex flex-col justify-center">
                  {/* Title */}
                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold text-white mb-2">
                      رحلة تحسن الدرجات
                    </h3>
                    <p className="text-gray-300 text-sm">
                      شاهد كيف تتحسن درجاتك مع دوراتنا
                    </p>
                  </div>

                  {/* Optimized Progress Chart - Simplified animations */}
                  <div className="relative flex-1 flex items-end justify-center space-x-4 space-x-reverse px-4">
                    {/* Before Course */}
                    <div className="flex flex-col items-center">
                      <div className="relative mb-4">
                        {/* Simplified Bar Animation */}
                        {isLoaded && (
                          <motion.div
                            className="w-16 bg-gradient-to-t from-red-500 to-red-400 rounded-t-lg"
                            initial={{ height: "60px" }}
                            animate={{ height: "70px" }}
                            transition={{ duration: 2, ease: "easeOut" }}
                          />
                        )}
                        {/* Grade Label */}
                        <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-red-500 text-white px-2 py-1 rounded text-sm font-bold">
                          65%
                        </div>
                      </div>
                      <div className="text-center">
                        <div className="text-white font-semibold text-sm">
                          قبل الدورة
                        </div>
                        <div className="text-gray-400 text-xs">
                          😔 درجات منخفضة
                        </div>
                      </div>
                    </div>

                    {/* Simplified Arrow */}
                    <div className="flex flex-col items-center justify-center h-32">
                      <div className="relative">
                        {isLoaded && (
                          <motion.div
                            className="text-pink-500 text-3xl"
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 1, delay: 0.5 }}
                          >
                            ➜
                          </motion.div>
                        )}
                        <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-pink-400 text-xs whitespace-nowrap">
                          انضم للدورة
                        </div>
                      </div>
                    </div>

                    {/* After Course */}
                    <div className="flex flex-col items-center">
                      <div className="relative mb-4">
                        {/* Simplified Bar Animation */}
                        {isLoaded && (
                          <motion.div
                            className="w-16 bg-gradient-to-t from-[#c44c6b] to-[#ad445f] rounded-t-lg"
                            initial={{ height: "140px" }}
                            animate={{ height: "150px" }}
                            transition={{
                              duration: 2,
                              delay: 0.5,
                              ease: "easeOut",
                            }}
                          />
                        )}
                        {/* Grade Label */}
                        <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-[#c44c6b] to-[#ad445f] text-white px-2 py-1 rounded text-sm font-bold">
                          95%
                        </div>
                        {/* Simplified Success Sparkles */}
                        {isLoaded && (
                          <motion.div
                            className="absolute -top-4 -right-2 text-yellow-400 text-lg"
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.8, delay: 1 }}
                          >
                            ✨
                          </motion.div>
                        )}
                      </div>
                      <div className="text-center">
                        <div className="text-white font-semibold text-sm">
                          بعد الدورة
                        </div>
                        <div className="text-gray-400 text-xs">
                          ✨ درجات ممتازة
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Stats Cards */}
                  <div className="flex justify-center space-x-4 space-x-reverse mt-8">
                    {[
                      { value: "+30%", label: "تحسن الدرجات" },
                      { value: "97%", label: "معدل النجاح" },
                      { value: "2x", label: "سرعة التعلم" },
                    ].map((stat, index) => (
                      <motion.div
                        key={stat.label}
                        className="bg-slate-800/50 rounded-lg p-3 text-center border border-white/10"
                        initial={{ opacity: 0, y: 20 }}
                        animate={isLoaded ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6, delay: 1.2 + index * 0.1 }}
                      >
                        <div className="text-white font-bold text-lg">
                          {stat.value}
                        </div>
                        <div className="text-gray-400 text-xs">
                          {stat.label}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </AnimatedText>
        </div>
      </div>
    </section>
  );
}
