"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Calculator, Atom, Globe, BookOpen, Palette, Music, Code, Microscope, PenTool, Languages } from "lucide-react"

export default function SubjectsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const subjects = [
    { icon: Calculator, name: "الرياضيات", color: "from-yellow-400 to-orange-500", delay: 0 },
    { icon: Atom, name: "الفيزياء", color: "from-blue-400 to-cyan-500", delay: 0.1 },
    { icon: Microscope, name: "الكيمياء", color: "from-green-400 to-emerald-500", delay: 0.2 },
    { icon: Globe, name: "الجغرافيا", color: "from-purple-400 to-pink-500", delay: 0.3 },
    { icon: BookOpen, name: "التاريخ", color: "from-red-400 to-rose-500", delay: 0.4 },
    { icon: Languages, name: "اللغة العربية", color: "from-indigo-400 to-purple-500", delay: 0.5 },
    { icon: Code, name: "البرمجة", color: "from-teal-400 to-cyan-500", delay: 0.6 },
    { icon: Palette, name: "الفنون", color: "from-pink-400 to-rose-500", delay: 0.7 },
    { icon: Music, name: "الموسيقى", color: "from-violet-400 to-purple-500", delay: 0.8 },
    { icon: PenTool, name: "التصميم", color: "from-amber-400 to-yellow-500", delay: 0.9 },
  ]

  return (
    <section ref={ref} className="py-20 bg-gradient-to-br from-purple-50 to-pink-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23000000' fillOpacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
              المواد الدراسية
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            اكتشف مجموعة واسعة من المواد الدراسية المصممة لتطوير مهاراتك ومعرفتك
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {subjects.map((subject, index) => (
            <motion.div
              key={subject.name}
              initial={{ opacity: 0, scale: 0, rotate: -180 }}
              animate={
                isInView
                  ? {
                      opacity: 1,
                      scale: 1,
                      rotate: 0,
                    }
                  : {}
              }
              transition={{
                duration: 0.6,
                delay: subject.delay,
                type: "spring",
                stiffness: 100,
              }}
              whileHover={{
                scale: 1.1,
                rotate: 5,
                boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
              }}
              whileTap={{ scale: 0.95 }}
              className="group cursor-pointer"
            >
              <div
                className={`
                relative p-6 rounded-3xl bg-gradient-to-br ${subject.color} 
                shadow-lg hover:shadow-2xl transition-all duration-300
                transform-gpu overflow-hidden
              `}
              >
                {/* Simple but impressive icon animation */}
                <motion.div
                  className="flex justify-center mb-4"
                  whileHover={{
                    scale: 1.3,
                    rotate: 15,
                    y: -8,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 400,
                    damping: 10,
                  }}
                >
                  <motion.div
                    whileHover={{
                      filter: "drop-shadow(0 0 20px rgba(255,255,255,0.8))",
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <subject.icon className="w-12 h-12 text-white drop-shadow-lg" />
                  </motion.div>
                </motion.div>

                <motion.h3
                  className="text-white font-bold text-center text-sm lg:text-base"
                  whileHover={{ scale: 1.05 }}
                >
                  {subject.name}
                </motion.h3>

                {/* Keep only this simple floating particle */}
                <motion.div
                  animate={{
                    y: [-5, 5, -5],
                    opacity: [0.5, 1, 0.5],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Number.POSITIVE_INFINITY,
                    delay: index * 0.2,
                  }}
                  className="absolute -top-2 -right-2 w-4 h-4 bg-white/30 rounded-full"
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.2 }}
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
            استكشف جميع المواد
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
