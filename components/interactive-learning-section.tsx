"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, Heart } from "lucide-react"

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

export default function InteractiveLearningSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  console.log("InteractiveLearningSection is rendering")

  return (
    <section ref={ref} className="relative py-20 bg-red-500">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <AnimatedText>
            <div>
              <Badge className="mb-6 bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-2">
                تجربة مجانية
              </Badge>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">تعلم مع أفضل المعلمين والمدربين</h2>
              <p className="text-xl text-white mb-8 leading-relaxed">
                تعلم ببناء مع نخبة المعلمين والمدربين عبر محتوى تعليمي تفاعلي يقدم لك تجربة تعلم ممتعة ومميزة
              </p>

              <div className="space-y-4 mb-8">
                {[
                  "640K+ طالب نشط",
                  "خبراء متخصصون في كل مجال",
                  "محتوى تفاعلي ومحدث باستمرار",
                  "دعم فني على مدار الساعة",
                ].map((item, index) => (
                  <div key={item} className="flex items-center space-x-3">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 flex items-center justify-center">
                      <Star className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-white">{item}</span>
                  </div>
                ))}
              </div>

              <Button
                size="lg"
                className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white px-8 py-4 rounded-full shadow-xl"
              >
                <Heart className="w-5 h-5 mr-2" />
                ابدأ رحلتك
              </Button>
            </div>
          </AnimatedText>

          <AnimatedText delay={300}>
            <div className="relative">
              {/* Debug: Simple test div */}
              <div className="bg-blue-500 p-4 mb-4 rounded">
                <p className="text-white text-xl font-bold">DEBUG: Component is rendering</p>
              </div>
              
              {/* Animated Grade Progress Illustration */}
              <div className="h-96 rounded-2xl overflow-hidden bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-xl border border-white/20 p-8">
                <div className="h-full flex flex-col justify-center">
                  {/* Title */}
                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold text-white mb-2">رحلة تحسن الدرجات</h3>
                    <p className="text-gray-300 text-sm">شاهد كيف تتحسن درجاتك مع دوراتنا</p>
                  </div>

                  {/* Animated Progress Chart */}
                  <div className="relative flex-1 flex items-end justify-center space-x-4 px-4">
                    {/* Before Course */}
                    <div className="flex flex-col items-center">
                      <div className="relative mb-4">
                        {/* Static Bar for testing */}
                        <div
                          className="w-16 bg-gradient-to-t from-red-500 to-red-400 rounded-t-lg"
                          style={{ height: "80px" }}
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

                    {/* Arrow */}
                    <div className="flex flex-col items-center justify-center h-32">
                      <div className="relative">
                        <div className="text-pink-500 text-3xl">
                          ➜
                        </div>
                        <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-pink-400 text-xs whitespace-nowrap">
                          انضم للدورة
                        </div>
                      </div>
                    </div>

                    {/* After Course */}
                    <div className="flex flex-col items-center">
                      <div className="relative mb-4">
                        {/* Static Bar for testing */}
                        <div
                          className="w-16 bg-gradient-to-t from-pink-500 to-pink-400 rounded-t-lg"
                          style={{ height: "160px" }}
                        />
                        {/* Grade Label */}
                        <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-pink-500 text-white px-2 py-1 rounded text-sm font-bold">
                          95%
                        </div>
                        {/* Success Sparkles */}
                        <div className="absolute -top-4 -right-2">
                          <div className="text-yellow-400 text-lg">
                            ✨
                          </div>
                        </div>
                      </div>
                      <div className="text-center">
                        <div className="text-white font-semibold text-sm">بعد الدورة</div>
                        <div className="text-gray-400 text-xs">✨ درجات ممتازة</div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Stats Cards */}
                  <div className="flex justify-center space-x-4 mt-8">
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