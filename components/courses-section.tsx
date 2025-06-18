"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Star, Clock, Users, Play } from "lucide-react"

export default function CoursesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const courses = [
    {
      title: "تطوير الحاسبات",
      price: "220 ريال",
      originalPrice: "320 ريال",
      rating: 4.8,
      students: "1.2k",
      duration: "8 ساعات",
      image: "/placeholder.svg?height=200&width=300",
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "تطوير الحاسبات",
      price: "220 ريال",
      originalPrice: "320 ريال",
      rating: 4.9,
      students: "980",
      duration: "12 ساعة",
      image: "/placeholder.svg?height=200&width=300",
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "تطوير الحاسبات",
      price: "220 ريال",
      originalPrice: "320 ريال",
      rating: 4.7,
      students: "1.5k",
      duration: "10 ساعات",
      image: "/placeholder.svg?height=200&width=300",
      color: "from-green-500 to-emerald-500",
    },
    {
      title: "تطوير الحاسبات",
      price: "220 ريال",
      originalPrice: "320 ريال",
      rating: 4.8,
      students: "850",
      duration: "6 ساعات",
      image: "/placeholder.svg?height=200&width=300",
      color: "from-orange-500 to-red-500",
    },
  ]

  return (
    <section id="courses-section" ref={ref} className="py-20 bg-gradient-to-br from-purple-50 to-pink-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23000000' fillOpacity='0.1'%3E%3Cpath d='M20 20c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10zm10 0c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10z'/%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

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
              الدورات الأكثر تقييماً
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            اكتشف مجموعة من أفضل الدورات التدريبية المصممة خصيصاً لتطوير مهاراتك
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {courses.map((course, index) => (
            <motion.div
              key={index}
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
              className="group cursor-pointer perspective-1000"
            >
              <Card className="overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-500 transform-gpu bg-white/80 backdrop-blur-sm">
                <CardHeader className="p-0 relative overflow-hidden">
                  <motion.div whileHover={{ scale: 1.1 }} transition={{ duration: 0.6 }} className="relative">
                    <img
                      src={course.image || "/placeholder.svg"}
                      alt={course.title}
                      className="w-full h-48 object-cover"
                    />
                    <div
                      className={`absolute inset-0 bg-gradient-to-t ${course.color} opacity-20 group-hover:opacity-30 transition-opacity duration-300`}
                    />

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
                    <span className="text-sm font-bold text-pink-600">{course.price}</span>
                  </motion.div>
                </CardHeader>

                <CardContent className="p-6">
                  <motion.h3
                    className="text-xl font-bold mb-3 text-gray-800 group-hover:text-gray-900 transition-colors"
                    whileHover={{ scale: 1.02 }}
                  >
                    {course.title}
                  </motion.h3>

                  <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span>{course.rating}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users className="w-4 h-4" />
                      <span>{course.students}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{course.duration}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-2xl font-bold text-pink-600">{course.price}</span>
                      <span className="text-sm text-gray-500 line-through mr-2">{course.originalPrice}</span>
                    </div>
                  </div>
                </CardContent>

                <CardFooter className="p-6 pt-0">
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full">
                    <Button
                      className={`w-full bg-gradient-to-r ${course.color} hover:opacity-90 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300`}
                    >
                      التسجيل الآن
                    </Button>
                  </motion.div>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{
              scale: 1.05,
              boxShadow: "0 20px 40px rgba(236, 72, 153, 0.3)",
            }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300"
          >
            اعرض المزيد
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
