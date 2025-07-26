"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Play, CheckCircle, Users, Star, BookOpen, TrendingUp, Award, Brain, Zap, Target, Heart } from "lucide-react"

// Animated Text Component
const AnimatedText = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay }}
  >
    {children}
  </motion.div>
)

// Animated Counter Component
const AnimatedCounter = ({ end, suffix = "" }: { end: number; suffix?: string }) => {
  const [count, setCount] = useState(0)
  const [hasAnimated, setHasAnimated] = useState(false)

  useEffect(() => {
    if (!hasAnimated) {
      const duration = 2000
      const steps = 60
      const increment = end / steps
      let current = 0

      const timer = setInterval(() => {
        current += increment
        if (current >= end) {
          setCount(end)
          setHasAnimated(true)
          clearInterval(timer)
        } else {
          setCount(Math.floor(current))
        }
      }, duration / steps)

      return () => clearInterval(timer)
    }
  }, [end, hasAnimated])

  return <span>{count}{suffix}</span>
}

export default function LearningExperience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} dir="rtl" className="relative py-20 bg-gradient-to-br from-[#c44c6b]/10 to-[#ad445f]/10 relative overflow-hidden">
      {/* Floating Background Elements */}
      <motion.img
        src="/float.png"
        alt="float"
        className="absolute top-16 left-16 w-32 opacity-20 pointer-events-none select-none"
        animate={{ y: [-12, 12, -12], x: [-6, 6, -6], rotate: [0, 6, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.img
        src="/float.png"
        alt="float"
        className="absolute top-1/3 right-24 w-24 opacity-10 pointer-events-none select-none"
        animate={{ y: [8, -8, 8], x: [4, -4, 4], rotate: [0, 4, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
      />
      <motion.img
        src="/float.png"
        alt="float"
        className="absolute bottom-12 right-1/4 w-40 opacity-15 pointer-events-none select-none"
        animate={{ y: [-18, 18, -18], x: [-9, 9, -9], rotate: [0, 9, 0] }}
        transition={{ duration: 13, repeat: Infinity, ease: "easeInOut", delay: 3 }}
      />

      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <AnimatedText>
            <div>
              <Badge className="mb-6 bg-gradient-to-r from-[#c44c6b] to-[#ad445f] text-white px-4 py-2">
                تجربة مجانية
              </Badge>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">تعلم مع أفضل المعلمين والمدربين</h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                تعلم ببناء مع نخبة المعلمين والمدربين عبر محتوى تعليمي تفاعلي يقدم لك تجربة تعلم ممتعة ومميزة
              </p>

              <div className="space-y-4 mb-8">
                {[
                  "640K+ طالب نشط",
                  "خبراء متخصصون في كل مجال",
                  "محتوى تفاعلي ومحدث باستمرار",
                  "دعم فني على مدار الساعة",
                ].map((item, index) => (
                  <div key={item} className="flex items-center space-x-3 space-x-reverse">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-r from-[#c44c6b] to-[#ad445f] flex items-center justify-center">
                      <Star className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-gray-600">{item}</span>
                  </div>
                ))}
              </div>

              <Button
                size="lg"
                className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b] text-white px-8 py-4 rounded-full shadow-xl"
              >
                <Heart className="w-5 h-5 ml-2" />
                ابدأ رحلتك
              </Button>
            </div>
          </AnimatedText>

          <AnimatedText delay={300}>
            <div className="relative">
              {/* Animated Grade Progress Illustration */}
              <div className="h-[500px] rounded-2xl overflow-hidden bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-xl border border-white/20 p-8">
                <div className="h-full flex flex-col justify-center">
                  {/* Title */}
                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold text-white mb-2">رحلة تحسن الدرجات</h3>
                    <p className="text-gray-300 text-sm">شاهد كيف تتحسن درجاتك مع دوراتنا</p>
                  </div>

                  {/* Animated Progress Chart */}
                  <div className="relative flex-1 flex items-end justify-center space-x-4 space-x-reverse px-4">
                    {/* Before Course */}
                    <div className="flex flex-col items-center">
                      <div className="relative mb-4">
                        {/* Animated Bar */}
                        <motion.div
                          className="w-16 bg-gradient-to-t from-red-500 to-red-400 rounded-t-lg"
                          initial={{ height: "60px" }}
                          animate={{
                            height: ["60px", "80px", "60px"]
                          }}
                          transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                        />
                        {/* Grade Label */}
                        <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-red-500 text-white px-2 py-1 rounded text-sm font-bold">
                          65%
                        </div>
                      </div>
                      <div className="text-center">
                        <div className="text-white font-semibold text-sm">قبل الدورة</div>
                        <div className="text-gray-400 text-xs">😔 درجات منخفضة</div>
                      </div>
                    </div>

                    {/* Arrow Animation */}
                    <div className="flex flex-col items-center justify-center h-32">
                      <div className="relative">
                        <motion.div
                          className="text-pink-500 text-3xl"
                          animate={{
                            scale: [1, 1.1, 1]
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                        >
                          ➜
                        </motion.div>
                        <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-pink-400 text-xs whitespace-nowrap">
                          انضم للدورة
                        </div>
                      </div>
                    </div>

                    {/* After Course */}
                    <div className="flex flex-col items-center">
                      <div className="relative mb-4">
                        {/* Animated Bar */}
                        <motion.div
                          className="w-16 bg-gradient-to-t from-[#c44c6b] to-[#ad445f] rounded-t-lg"
                          initial={{ height: "140px" }}
                          animate={{
                            height: ["140px", "160px", "140px"]
                          }}
                          transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                        />
                        {/* Grade Label */}
                        <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-[#c44c6b] to-[#ad445f] text-white px-2 py-1 rounded text-sm font-bold">
                          95%
                        </div>
                        {/* Success Sparkles */}
                        <div className="absolute -top-4 -right-2">
                          <motion.div
                            className="text-yellow-400 text-lg"
                            animate={{
                              scale: [1, 1.2, 1],
                              opacity: [0.5, 1, 0.5]
                            }}
                            transition={{
                              duration: 1.5,
                              repeat: Infinity,
                              ease: "easeInOut"
                            }}
                          >
                            ✨
                          </motion.div>
                        </div>
                      </div>
                      <div className="text-center">
                        <div className="text-white font-semibold text-sm">بعد الدورة</div>
                        <div className="text-gray-400 text-xs">✨ درجات ممتازة</div>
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
                      <div
                        key={stat.label}
                        className="bg-slate-800/50 backdrop-blur-sm rounded-lg p-3 text-center border border-white/10"
                      >
                        <div className="text-white font-bold text-lg">{stat.value}</div>
                        <div className="text-gray-400 text-xs">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </AnimatedText>
        </div>
      </div>
    </section>
  )
}
