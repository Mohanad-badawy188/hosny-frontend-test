"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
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


export default function LearningExperience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [isLoaded, setIsLoaded] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // Load animations immediately when component mounts
    setIsLoaded(true);
  }, []);

  return (
    <section
      id="learning-experience-section"
      ref={ref}
      dir="rtl"
      className="py-8 bg-white"
    >

      <div className="px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <AnimatedText>
            <div>
              <div className="text-right mb-8">
                <h2 className="text-4xl md:text-5xl font-bold text-black mb-2 flex items-center gap-2 ml-auto" dir="rtl" style={{lineHeight: '1.4', paddingTop: '0', paddingBottom: '0.1rem'}}>
                  <Image
                    src="/icon2.png"
                    alt="Bullet point"
                    width={80}
                    height={80}
                    className="object-contain transition-all duration-300 hover:scale-110 hover:rotate-12 hover:drop-shadow-lg cursor-pointer"
                  />
                  <span style={{lineHeight: '1.4', paddingTop: '0.5rem', paddingBottom: '0.5rem', display: 'inline-block'}}>
                    <span className="text-black" style={{lineHeight: '1.4', display: 'inline-block', paddingBottom: '0.2rem'}}>تعلم مع أفضل المعلمين</span>
                  </span>
                </h2>
              </div>
              <p className="text-xl text-black mb-8 leading-relaxed font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>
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
                    className="flex items-center space-x-3 space-x-reverse group cursor-pointer"
                  >
                    <div className="w-6 h-6 rounded-full border-2 border-[#873b6f] flex items-center justify-center group-hover:bg-gradient-to-r group-hover:from-[#873b6f] group-hover:to-[#873b6f] group-hover:border-transparent transition-all duration-500">
                      <Star className="w-3 h-3 text-[#873b6f] group-hover:text-white transition-colors duration-500" strokeWidth={2.5} />
                    </div>
                    <span className="text-black group-hover:text-[#873b6f] transition-colors duration-500">{item}</span>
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
                className="bg-gradient-to-r from-[#873b6f] to-[#873b6f] hover:from-[#873b6f] hover:to-[#873b6f] text-white px-8 py-4 rounded-full font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer relative z-20"
              >
                <Heart className="w-5 h-5 ml-2 inline" />
                ابدأ رحلتك
              </motion.button>
            </div>
          </AnimatedText>

          <AnimatedText>
            <div className="relative">
              {/* Badge positioned on the top edge of the card with animation */}
              <motion.div
                className="absolute -top-3 -left-3 z-10"
                animate={{
                  y: [-2, 2, -2],
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Badge className="bg-gradient-to-r from-[#873b6f] to-[#873b6f] text-white px-4 py-2 shadow-lg">
                  تجربة مجانية
                </Badge>
              </motion.div>
              {/* Optimized Grade Progress Illustration - Normal black background */}
              <div className="h-[500px] rounded-2xl overflow-hidden bg-black border border-white/20 p-8 shadow-2xl">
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

                  {/* Optimized Progress Chart - Always visible with animations */}
                  <div className="relative flex-1 flex items-end justify-center space-x-4 space-x-reverse px-4">
                    {/* Before Course */}
                    <div className="flex flex-col items-center">
                      <div className="relative mb-4">
                        {/* Bar - Always visible */}
                        <motion.div
                          className="w-16 bg-gradient-to-t from-red-500 to-red-400 rounded-t-lg"
                          initial={{ height: "70px" }}
                          animate={{ height: "70px" }}
                        />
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

                    {/* Arrow */}
                    <div className="flex flex-col items-center justify-center h-32">
                      <div className="relative">
                        <motion.div
                          className="text-pink-500 text-3xl"
                          initial={{ scale: 1, opacity: 1 }}
                          animate={{ scale: 1, opacity: 1 }}
                        >
                          ←
                        </motion.div>
                        <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-pink-400 text-xs whitespace-nowrap">
                          انضم للدورة
                        </div>
                      </div>
                    </div>

                    {/* After Course */}
                    <div className="flex flex-col items-center">
                      <div className="relative mb-4">
                        {/* Bar - Animated */}
                        <motion.div
                          className="w-16 bg-gradient-to-t from-[#873b6f] to-[#873b6f] rounded-t-lg"
                          initial={{ height: "0px" }}
                          animate={{ height: "150px" }}
                          transition={{
                            duration: 2,
                            delay: 0.5,
                            ease: "easeOut",
                          }}
                        />
                        {/* Grade Label - Animated */}
                        <motion.div
                          className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-[#873b6f] to-[#873b6f] text-white px-2 py-1 rounded text-sm font-bold"
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.5,
                            delay: 2.2,
                            ease: "easeOut",
                          }}
                        >
                          95%
                        </motion.div>
                        {/* Success Sparkles - Animated */}
                        <motion.div
                          className="absolute -top-4 -right-2 text-yellow-400 text-lg"
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{
                            duration: 0.8,
                            delay: 2.5,
                            ease: "easeOut",
                          }}
                        >
                          ✨
                        </motion.div>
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
                        initial={{ opacity: 1, y: 0 }}
                        animate={{ opacity: 1, y: 0 }}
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

      {/* Luxury Separator Line */}
      <div className="relative mt-16 mb-8">
        <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-black to-transparent"></div>
      </div>
    </section>
  );
}
