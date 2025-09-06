"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState, useEffect } from "react"

export default function StatsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const [counts, setCounts] = useState({
    users: 0,
    successRate: 0,
    courses: 0,
    experts: 0,
  })

  const finalStats = {
    users: 317,
    successRate: 97,
    courses: 146,
    experts: 5,
  }

  useEffect(() => {
    if (isInView) {
      const duration = 2000
      const steps = 60
      const stepDuration = duration / steps

      const intervals = Object.keys(finalStats).map((key) => {
        const finalValue = finalStats[key as keyof typeof finalStats]
        const increment = finalValue / steps
        let currentValue = 0

        return setInterval(() => {
          currentValue += increment
          if (currentValue >= finalValue) {
            currentValue = finalValue
            clearInterval(intervals.find((interval) => interval === intervals[Object.keys(finalStats).indexOf(key)]))
          }
          setCounts((prev) => ({
            ...prev,
            [key]: Math.floor(currentValue),
          }))
        }, stepDuration)
      })

      return () => intervals.forEach(clearInterval)
    }
  }, [isInView])

  const stats = [
    {
      number: `+${counts.users}`,
      label: "مستخدم",
      color: "from-[#c44c6b] to-[#ad445f]",
      icon: "👥",
    },
    {
      number: `${counts.successRate}%`,
      label: "معدل النجاح",
      color: "from-[#c44c6b] to-[#ad445f]",
      icon: "📈",
    },
    {
      number: `+${counts.courses}`,
      label: "دورة تدريبية",
      color: "from-[#c44c6b] to-[#ad445f]",
      icon: "📚",
    },
    {
      number: `${counts.experts}+`,
      label: "خبير متخصص",
      color: "from-[#c44c6b] to-[#ad445f]",
      icon: "⭐",
    },
  ]

  return (
    <section
      ref={ref}
      className="py-20 bg-white relative overflow-hidden"
    >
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

      {/* Background Animations */}
      <motion.div
        animate={{
          rotate: 360,
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 15,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
        className="absolute top-10 left-10 w-20 h-20 bg-gradient-to-r from-[#c44c6b]/20 to-[#ad445f]/20 rounded-full opacity-30"
      />
      <motion.div
        animate={{
          rotate: -360,
          scale: [1.1, 1, 1.1],
        }}
        transition={{
          duration: 20,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
        className="absolute bottom-10 right-10 w-16 h-16 bg-gradient-to-r from-[#ad445f]/20 to-[#c44c6b]/20 rounded-full opacity-30"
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
              أرقام وإحصائيات
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            نفتخر بإنجازاتنا ونتائجنا المميزة في رحلة التعليم والتطوير
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0, rotateY: -90 }}
              animate={
                isInView
                  ? {
                      opacity: 1,
                      scale: 1,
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
                scale: 1.05,
                rotateY: 10,
                boxShadow: "0 25px 50px rgba(0,0,0,0.15)",
              }}
              className="group cursor-pointer perspective-1000"
            >
              <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 text-center relative overflow-hidden transform-gpu">
                {/* Background Gradient on Hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                />

                {/* Icon */}
                <motion.div
                  whileHover={{
                    y: -1,
                    scale: 1.02,
                  }}
                  transition={{
                    duration: 0.2,
                    ease: "easeInOut",
                  }}
                  className="text-4xl mb-4"
                >
                  {stat.icon}
                </motion.div>

                {/* Number */}
                <motion.div
                  className={`text-4xl lg:text-5xl font-bold mb-2 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}
                  whileHover={{ scale: 1.1 }}
                >
                  {stat.number}
                </motion.div>

                {/* Label */}
                <motion.p
                  className="text-gray-600 font-medium group-hover:text-gray-700 transition-colors"
                  whileHover={{ scale: 1.05 }}
                >
                  {stat.label}
                </motion.p>

                {/* Decorative Elements */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileHover={{ scale: 1 }}
                  className="absolute top-4 right-4 w-3 h-3 bg-gradient-to-r from-[#c44c6b] to-[#ad445f] rounded-full"
                />
                <motion.div
                  initial={{ scale: 0 }}
                  whileHover={{ scale: 1 }}
                  className="absolute bottom-4 left-4 w-2 h-2 bg-gradient-to-r from-[#ad445f] to-[#c44c6b] rounded-full"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
