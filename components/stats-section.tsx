"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState, useEffect } from "react"
import Image from "next/image"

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
      className="py-8 bg-white"
    >

      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-right mb-8"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-2 flex items-center gap-2 ml-auto" dir="rtl" style={{lineHeight: '1.4', paddingTop: '0', paddingBottom: '0.1rem'}}>
            <Image
              src="/favi.png"
              alt="Bullet point"
              width={80}
              height={80}
              className="object-contain transition-all duration-300 hover:scale-110 hover:rotate-12 hover:drop-shadow-lg cursor-pointer"
            />
            <span style={{lineHeight: '1.4', paddingTop: '0.5rem', paddingBottom: '0.5rem', display: 'inline-block'}}>
              <span className="bg-gradient-to-r from-[#c44c6b] to-black bg-clip-text text-transparent" style={{lineHeight: '1.4', display: 'inline-block', paddingBottom: '0.2rem'}}>أرقام وإحصائيات</span>
            </span>
          </h2>
          <p className="text-xl text-black text-right" style={{marginLeft: 'auto', maxWidth: 'fit-content'}}>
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
                scale: 1.02,
                y: -5,
              }}
              className="group cursor-pointer perspective-1000"
            >
              <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl hover:scale-105 hover:-translate-y-2 transition-all duration-500 ease-out group cursor-pointer relative overflow-hidden border border-gray-100">
                {/* Light effect from edges */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#c44c6b]/30 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#ad445f]/30 to-transparent"></div>
                  <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-transparent via-[#c44c6b]/30 to-transparent"></div>
                  <div className="absolute top-0 right-0 w-1 h-full bg-gradient-to-b from-transparent via-[#ad445f]/30 to-transparent"></div>
                </div>

                <div className="relative z-10 text-center">
                  {/* Icon */}
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-500">
                    {stat.icon}
                  </div>

                  {/* Number */}
                  <div className="text-4xl lg:text-5xl font-bold mb-2 bg-gradient-to-r from-[#c44c6b] to-[#ad445f] bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-500">
                    {stat.number}
                  </div>

                  {/* Label */}
                  <p className="text-gray-600 font-medium group-hover:text-[#c44c6b] transition-colors duration-500">
                    {stat.label}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
