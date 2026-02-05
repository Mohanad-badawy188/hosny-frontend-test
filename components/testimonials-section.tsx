"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"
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
      color: "from-[#873b6f] to-[#873b6f]",
    },
    {
      name: "فاطمة أحمد",
      role: "طالبة طب",
      content: "تجربة تعليمية رائعة مع أساليب تدريس حديثة ومتطورة. أنصح بها بشدة",
      rating: 5,
      avatar: "ف",
      color: "from-[#873b6f] to-[#873b6f]",
    },
    {
      name: "محمد علي",
      role: "طالب حاسوب",
      content: "المحتوى التفاعلي والدعم المستمر جعل التعلم أسهل وأكثر متعة",
      rating: 5,
      avatar: "م",
      color: "from-[#873b6f] to-[#873b6f]",
    },
    {
      name: "نورا سالم",
      role: "طالبة أعمال",
      content: "منصة متميزة بكل المقاييس. التنظيم والجودة في أعلى مستوياتها",
      rating: 5,
      avatar: "ن",
      color: "from-[#873b6f] to-[#873b6f]",
    },
    {
      name: "خالد يوسف",
      role: "طالب صيدلة",
      content: "الشرح واضح والأمثلة عملية. استفدت كثيراً من الدورات المتاحة",
      rating: 5,
      avatar: "خ",
      color: "from-[#873b6f] to-[#873b6f]",
    },
    {
      name: "سارة أحمد",
      role: "طالبة تمريض",
      content: "أفضل منصة تعليمية جربتها. المدربون ودودون والمحتوى شامل",
      rating: 5,
      avatar: "س",
      color: "from-[#873b6f] to-[#873b6f]",
    },
  ]

  // Duplicate testimonials for seamless scrolling
  const firstRow = [...testimonials, ...testimonials]
  const secondRow = [...testimonials, ...testimonials]

  return (
    <section ref={ref} className="py-8 bg-white">

      {/* Title Section */}
      <div className="container mx-auto px-4 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-right"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-2 flex items-center gap-2 ml-auto" dir="rtl" style={{lineHeight: '1.4', paddingTop: '0', paddingBottom: '0.1rem'}}>
            <Image
              src="/icon2.png"
              alt="Bullet point"
              width={80}
              height={80}
              className="object-contain transition-all duration-300 hover:scale-110 hover:rotate-12 hover:drop-shadow-lg cursor-pointer"
            />
            <span style={{lineHeight: '1.4', paddingTop: '0.5rem', paddingBottom: '0.5rem', display: 'inline-block'}}>
              <span className="bg-gradient-to-r from-[#873b6f] to-black bg-clip-text text-transparent" style={{lineHeight: '1.4', display: 'inline-block', paddingBottom: '0.2rem'}}>ماذا قال طلابنا عن المنصة؟</span>
            </span>
          </h2>
          <p className="text-xl text-black text-right font-medium" style={{marginLeft: 'auto', maxWidth: 'fit-content', fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>
            اكتشف تجارب طلابنا وآرائهم حول رحلتهم التعليمية معنا
          </p>
        </motion.div>
      </div>

      {/* Floating Auto-scrolling testimonials */}
      {/* First row - Left to Right */}
      <div className="relative mb-16">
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
                    scale: 1.02,
                    y: -5,
                    transition: { duration: 0.3 }
                  }}
                >
                  <Card className="h-full border border-gray-200 shadow-lg bg-transparent relative overflow-hidden group hover:shadow-xl hover:border-[#873b6f]/30 transition-all duration-300">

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
                        <h4 className="font-black text-gray-800 text-xl group-hover:text-gray-900 transition-colors duration-300 mb-1">{testimonial.name}</h4>
                        <p className="text-lg font-semibold text-gray-600 group-hover:text-gray-700 transition-colors duration-300" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>{testimonial.role}</p>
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
                      <p className="text-gray-700 leading-relaxed text-sm group-hover:text-gray-800 transition-colors duration-300 font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>"{testimonial.content}"</p>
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
                    scale: 1.02,
                    y: -5,
                    transition: { duration: 0.3 }
                  }}
                >
                  <Card className="h-full border border-gray-200 shadow-lg bg-transparent relative overflow-hidden group hover:shadow-xl hover:border-[#873b6f]/30 transition-all duration-300">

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
                        <h4 className="font-black text-gray-800 text-xl group-hover:text-gray-900 transition-colors duration-300 mb-1">{testimonial.name}</h4>
                        <p className="text-lg font-semibold text-gray-600 group-hover:text-gray-700 transition-colors duration-300" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>{testimonial.role}</p>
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
                      <p className="text-gray-700 leading-relaxed text-sm group-hover:text-gray-800 transition-colors duration-300 font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>"{testimonial.content}"</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>

      {/* Luxury Separator Line */}
      <div className="relative mt-16 mb-8">
        <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-black to-transparent"></div>
      </div>
    </section>
  )
}
