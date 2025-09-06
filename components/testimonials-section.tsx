"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"

export default function TestimonialsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const testimonials = [
    {
      name: "أحمد محمد",
      role: "طالب هندسة",
      content: "المنصة ساعدتني كثيراً في فهم المواد الصعبة. المدربون محترفون والمحتوى ممتاز",
      rating: 5,
      avatar: "أ",
      color: "from-[#c44c6b] to-[#ad445f]",
    },
    {
      name: "فاطمة أحمد",
      role: "طالبة طب",
      content: "تجربة تعليمية رائعة مع أساليب تدريس حديثة ومتطورة. أنصح بها بشدة",
      rating: 5,
      avatar: "ف",
      color: "from-[#c44c6b] to-[#ad445f]",
    },
    {
      name: "محمد علي",
      role: "طالب حاسوب",
      content: "المحتوى التفاعلي والدعم المستمر جعل التعلم أسهل وأكثر متعة",
      rating: 5,
      avatar: "م",
      color: "from-[#c44c6b] to-[#ad445f]",
    },
    {
      name: "نورا سالم",
      role: "طالبة أعمال",
      content: "منصة متميزة بكل المقاييس. التنظيم والجودة في أعلى مستوياتها",
      rating: 5,
      avatar: "ن",
      color: "from-[#c44c6b] to-[#ad445f]",
    },
    {
      name: "خالد يوسف",
      role: "طالب صيدلة",
      content: "الشرح واضح والأمثلة عملية. استفدت كثيراً من الدورات المتاحة",
      rating: 5,
      avatar: "خ",
      color: "from-[#c44c6b] to-[#ad445f]",
    },
    {
      name: "سارة أحمد",
      role: "طالبة تمريض",
      content: "أفضل منصة تعليمية جربتها. المدربون ودودون والمحتوى شامل",
      rating: 5,
      avatar: "س",
      color: "from-[#c44c6b] to-[#ad445f]",
    },
  ]

  // Duplicate testimonials for seamless scrolling
  const firstRow = [...testimonials, ...testimonials]
  const secondRow = [...testimonials, ...testimonials]

  return (
    <section ref={ref} className="py-24 bg-white relative overflow-hidden">
      {/* Corner Gradient Fades */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Top-left corner fade - curved */}
        <div 
          className="absolute top-0 left-0 w-96 h-96"
          style={{
            background: `radial-gradient(circle at 0% 0%, #c44c6b 0%, #c44c6b 30%, transparent 50%)`,
            opacity: 0.18
          }}
        />
        
        {/* Top-right corner fade - curved */}
        <div 
          className="absolute top-0 right-0 w-96 h-96"
          style={{
            background: `radial-gradient(circle at 100% 0%, #ad445f 0%, #ad445f 30%, transparent 50%)`,
            opacity: 0.18
          }}
        />
        
        {/* Bottom-left corner fade - curved */}
        <div 
          className="absolute bottom-0 left-0 w-96 h-96"
          style={{
            background: `radial-gradient(circle at 0% 100%, #ad445f 0%, #ad445f 25%, transparent 45%)`,
            opacity: 0.15
          }}
        />
        
        {/* Bottom-right corner fade - curved */}
        <div 
          className="absolute bottom-0 right-0 w-96 h-96"
          style={{
            background: `radial-gradient(circle at 100% 100%, #c44c6b 0%, #c44c6b 25%, transparent 45%)`,
            opacity: 0.15
          }}
        />
      </div>

      {/* Floating background elements */}
      <motion.img 
        src="/float.png" 
        alt="float" 
        className="absolute top-16 left-16 w-32 opacity-20 pointer-events-none select-none"
        animate={{
          y: [-12, 12, -12],
          x: [-6, 6, -6],
          rotate: [0, 6, 0],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.img 
        src="/float.png" 
        alt="float" 
        className="absolute top-1/3 right-24 w-24 opacity-10 pointer-events-none select-none"
        animate={{
          y: [8, -8, 8],
          x: [4, -4, 4],
          rotate: [0, 4, 0],
        }}
        transition={{
          duration: 11,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1.5,
        }}
      />
      <motion.img 
        src="/float.png" 
        alt="float" 
        className="absolute bottom-12 right-1/4 w-40 opacity-15 pointer-events-none select-none"
        animate={{
          y: [-18, 18, -18],
          x: [-9, 9, -9],
          rotate: [0, 9, 0],
        }}
        transition={{
          duration: 13,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 3,
        }}
      />

      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] bg-clip-text text-transparent">
              ماذا قال طلابنا عن المنصة؟
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            اكتشف تجارب طلابنا وآرائهم حول رحلتهم التعليمية معنا
          </p>
        </motion.div>

        {/* Enhanced Auto-scrolling testimonials */}
        <div className="space-y-12 pb-8 overflow-hidden">
          {/* First row - Left to Right */}
          <div className="relative">
            <motion.div
              className="flex gap-8"
              animate={{
                x: ["-50%", "0%"],
              }}
              transition={{
                duration: 40,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
              }}
              style={{ width: "200%" }}
            >
              {firstRow.map((testimonial, index) => (
                <motion.div 
                  key={index} 
                  className="flex-shrink-0 w-96"
                  whileHover={{ 
                    scale: 1.05,
                    transition: { duration: 0.3 }
                  }}
                >
                  <Card className="h-full border-0 shadow-2xl bg-white/80 backdrop-blur-sm relative overflow-hidden group hover:shadow-3xl transition-all duration-300">
                    {/* Enhanced Background Gradient */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${testimonial.color} opacity-10 group-hover:opacity-15 transition-opacity duration-300`} />
                    
                    {/* Animated border gradient */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${testimonial.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300 rounded-lg`} />

                    <CardContent className="p-6 relative" dir="rtl">
                      {/* Enhanced Quote Icon */}
                      <motion.div 
                        className="absolute top-4 left-4 opacity-20 group-hover:opacity-40 transition-opacity duration-300"
                        animate={{
                          scale: [1, 1.1, 1],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Number.POSITIVE_INFINITY,
                          ease: "easeInOut",
                        }}
                      >
                        <Quote className="w-6 h-6 text-gray-400" />
                      </motion.div>

                      {/* Author Info at Top */}
                      <div className="mb-4">
                        <h4 className="font-bold text-gray-800 text-base group-hover:text-gray-900 transition-colors duration-300 mb-1">{testimonial.name}</h4>
                        <p className="text-sm text-gray-600 group-hover:text-gray-700 transition-colors duration-300">{testimonial.role}</p>
                      </div>

                      {/* Enhanced Rating */}
                      <div className="flex items-center space-x-reverse space-x-1 mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <motion.div
                            key={i}
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: i * 0.1, duration: 0.3 }}
                          >
                            <Star className="w-4 h-4 text-yellow-500 fill-current" />
                          </motion.div>
                        ))}
                      </div>

                      {/* Enhanced Content */}
                      <p className="text-gray-700 leading-relaxed text-sm group-hover:text-gray-800 transition-colors duration-300">"{testimonial.content}"</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Second row - Right to Left */}
          <div className="relative">
            <motion.div
              className="flex gap-8"
              animate={{
                x: ["0%", "-50%"],
              }}
              transition={{
                duration: 35,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
              }}
              style={{ width: "200%" }}
            >
              {secondRow.map((testimonial, index) => (
                <motion.div 
                  key={index} 
                  className="flex-shrink-0 w-96"
                  whileHover={{ 
                    scale: 1.05,
                    transition: { duration: 0.3 }
                  }}
                >
                  <Card className="h-full border-0 shadow-2xl bg-white/80 backdrop-blur-sm relative overflow-hidden group hover:shadow-3xl transition-all duration-300">
                    {/* Enhanced Background Gradient */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${testimonial.color} opacity-10 group-hover:opacity-15 transition-opacity duration-300`} />
                    
                    {/* Animated border gradient */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${testimonial.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300 rounded-lg`} />

                    <CardContent className="p-6 relative" dir="rtl">
                      {/* Enhanced Quote Icon */}
                      <motion.div 
                        className="absolute top-4 left-4 opacity-20 group-hover:opacity-40 transition-opacity duration-300"
                        animate={{
                          scale: [1, 1.1, 1],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Number.POSITIVE_INFINITY,
                          ease: "easeInOut",
                        }}
                      >
                        <Quote className="w-6 h-6 text-gray-400" />
                      </motion.div>

                      {/* Author Info at Top */}
                      <div className="mb-4">
                        <h4 className="font-bold text-gray-800 text-base group-hover:text-gray-900 transition-colors duration-300 mb-1">{testimonial.name}</h4>
                        <p className="text-sm text-gray-600 group-hover:text-gray-700 transition-colors duration-300">{testimonial.role}</p>
                      </div>

                      {/* Enhanced Rating */}
                      <div className="flex items-center space-x-reverse space-x-1 mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <motion.div
                            key={i}
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: i * 0.1, duration: 0.3 }}
                          >
                            <Star className="w-4 h-4 text-yellow-500 fill-current" />
                          </motion.div>
                        ))}
                      </div>

                      {/* Enhanced Content */}
                      <p className="text-gray-700 leading-relaxed text-sm group-hover:text-gray-800 transition-colors duration-300">"{testimonial.content}"</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
