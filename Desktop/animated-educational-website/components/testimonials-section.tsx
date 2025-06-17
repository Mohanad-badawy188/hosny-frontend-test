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
      color: "from-blue-500 to-cyan-500",
    },
    {
      name: "فاطمة أحمد",
      role: "طالبة طب",
      content: "تجربة تعليمية رائعة مع أساليب تدريس حديثة ومتطورة. أنصح بها بشدة",
      rating: 5,
      avatar: "ف",
      color: "from-pink-500 to-rose-500",
    },
    {
      name: "محمد علي",
      role: "طالب حاسوب",
      content: "المحتوى التفاعلي والدعم المستمر جعل التعلم أسهل وأكثر متعة",
      rating: 5,
      avatar: "م",
      color: "from-purple-500 to-indigo-500",
    },
    {
      name: "نورا سالم",
      role: "طالبة أعمال",
      content: "منصة متميزة بكل المقاييس. التنظيم والجودة في أعلى مستوياتها",
      rating: 5,
      avatar: "ن",
      color: "from-green-500 to-emerald-500",
    },
    {
      name: "خالد يوسف",
      role: "طالب صيدلة",
      content: "الشرح واضح والأمثلة عملية. استفدت كثيراً من الدورات المتاحة",
      rating: 5,
      avatar: "خ",
      color: "from-orange-500 to-red-500",
    },
    {
      name: "سارة أحمد",
      role: "طالبة تمريض",
      content: "أفضل منصة تعليمية جربتها. المدربون ودودون والمحتوى شامل",
      rating: 5,
      avatar: "س",
      color: "from-teal-500 to-cyan-500",
    },
  ]

  // Duplicate testimonials for seamless scrolling
  const firstRow = [...testimonials, ...testimonials]
  const secondRow = [...testimonials, ...testimonials]

  return (
    <section ref={ref} className="py-20 bg-gradient-to-br from-purple-50 to-pink-50 relative overflow-hidden">
      {/* Background Decorations */}
      <motion.div
        animate={{
          rotate: 360,
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 30,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
        className="absolute top-20 right-10 w-32 h-32 bg-gradient-to-r from-pink-100 to-purple-100 rounded-full opacity-50"
      />
      <motion.div
        animate={{
          rotate: -360,
          scale: [1.1, 1, 1.1],
        }}
        transition={{
          duration: 40,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
        className="absolute bottom-20 left-10 w-24 h-24 bg-gradient-to-r from-blue-100 to-cyan-100 rounded-full opacity-50"
      />

      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
              ماذا قال طلابنا عن المنصة؟
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            اكتشف تجارب طلابنا وآرائهم حول رحلتهم التعليمية معنا
          </p>
        </motion.div>

        {/* Auto-scrolling testimonials */}
        <div className="space-y-8">
          {/* First row - Left to Right */}
          <div className="overflow-hidden">
            <motion.div
              className="flex gap-6"
              animate={{
                x: ["-50%", "0%"],
              }}
              transition={{
                duration: 30,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
              }}
              style={{ width: "200%" }}
            >
              {firstRow.map((testimonial, index) => (
                <div key={index} className="flex-shrink-0 w-80">
                  <Card className="h-full border-0 shadow-xl bg-white relative overflow-hidden">
                    {/* Background Gradient */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${testimonial.color} opacity-5`} />

                    <CardContent className="p-6 relative">
                      {/* Quote Icon */}
                      <div className="absolute top-4 right-4 opacity-20">
                        <Quote className="w-6 h-6 text-gray-400" />
                      </div>

                      {/* Rating */}
                      <div className="flex items-center space-x-1 mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 text-yellow-500 fill-current" />
                        ))}
                      </div>

                      {/* Content */}
                      <p className="text-gray-700 mb-6 leading-relaxed text-sm">"{testimonial.content}"</p>

                      {/* Author */}
                      <div className="flex items-center space-x-3">
                        <div
                          className={`w-10 h-10 rounded-full bg-gradient-to-br ${testimonial.color} flex items-center justify-center shadow-lg`}
                        >
                          <span className="text-white font-bold text-sm">{testimonial.avatar}</span>
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-800 text-sm">{testimonial.name}</h4>
                          <p className="text-xs text-gray-600">{testimonial.role}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Second row - Right to Left */}
          <div className="overflow-hidden">
            <motion.div
              className="flex gap-6"
              animate={{
                x: ["0%", "-50%"],
              }}
              transition={{
                duration: 25,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
              }}
              style={{ width: "200%" }}
            >
              {secondRow.map((testimonial, index) => (
                <div key={index} className="flex-shrink-0 w-80">
                  <Card className="h-full border-0 shadow-xl bg-white relative overflow-hidden">
                    {/* Background Gradient */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${testimonial.color} opacity-5`} />

                    <CardContent className="p-6 relative">
                      {/* Quote Icon */}
                      <div className="absolute top-4 right-4 opacity-20">
                        <Quote className="w-6 h-6 text-gray-400" />
                      </div>

                      {/* Rating */}
                      <div className="flex items-center space-x-1 mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 text-yellow-500 fill-current" />
                        ))}
                      </div>

                      {/* Content */}
                      <p className="text-gray-700 mb-6 leading-relaxed text-sm">"{testimonial.content}"</p>

                      {/* Author */}
                      <div className="flex items-center space-x-3">
                        <div
                          className={`w-10 h-10 rounded-full bg-gradient-to-br ${testimonial.color} flex items-center justify-center shadow-lg`}
                        >
                          <span className="text-white font-bold text-sm">{testimonial.avatar}</span>
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-800 text-sm">{testimonial.name}</h4>
                          <p className="text-xs text-gray-600">{testimonial.role}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
