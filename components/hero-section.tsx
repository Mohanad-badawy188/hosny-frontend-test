"use client"

import { motion } from "framer-motion"
import { useState, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Play } from "lucide-react"
import Image from "next/image"

export default function HeroSection() {
  const [heroContent, setHeroContent] = useState<any>(null)
  const [floatingElements, setFloatingElements] = useState<any[]>([])
  const [counts, setCounts] = useState({
    students: 0,
    successRate: 0,
    teachers: 0,
  })

  useEffect(() => {
    // Fetch hero content and floating elements from public/content
    Promise.all([
      fetch("/content/home-hero.json").then((res) => res.json()),
      fetch("/content/home-hero-floating.json").then((res) => res.json()),
    ]).then(([hero, floating]) => {
      setHeroContent(hero)
      setFloatingElements(floating)
    })
  }, [])

  useEffect(() => {
    if (!heroContent) return
    const finalStats = heroContent.stats
    const duration = 2000
    const steps = 60
    const stepDuration = duration / steps
    const intervals: NodeJS.Timeout[] = []
    Object.keys(finalStats).forEach((key) => {
      const finalValue = finalStats[key]
      const increment = finalValue / steps
      let currentValue = 0
      const interval = setInterval(() => {
        currentValue += increment
        if (currentValue >= finalValue) {
          currentValue = finalValue
          clearInterval(interval)
        }
        setCounts((prev) => ({
          ...prev,
          [key]: Math.floor(currentValue),
        }))
      }, stepDuration)
      intervals.push(interval)
    })
    return () => intervals.forEach(clearInterval)
  }, [heroContent])

  // Generate random positions for floating elements
  const generateRandomPosition = (index: number) => {
    const positions = [
      "top-10 left-10",
      "top-20 left-32",
      "top-32 left-56",
      "top-16 left-80",
      "top-40 right-80",
      "top-24 right-56",
      "top-36 right-32",
      "top-12 right-10",
      "bottom-40 left-16",
      "bottom-20 left-40",
      "bottom-32 left-64",
      "bottom-16 right-64",
      "bottom-28 right-40",
      "bottom-12 right-16",
      "top-1/2 left-20",
      "top-1/3 right-20",
      "top-2/3 left-16",
      "bottom-1/3 right-20",
      "top-1/4 left-1/4",
      "bottom-1/4 right-1/4",
    ]
    return positions[index % positions.length]
  }

  // Scroll to courses section
  const handleScrollToCourses = useCallback(() => {
    const el = document.getElementById("courses-section")
    if (el) {
      el.scrollIntoView({ behavior: "smooth" })
    }
  }, [])

  if (!heroContent) return null

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 bg-gradient-to-br from-[#c44c6b]/10 to-[#ad445f]/10">
      {/* Animated Background Circles */}
      <motion.div
        animate={{
          rotate: 360,
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 30,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
        className="absolute top-10 right-10 w-32 h-32 bg-gradient-to-r from-[#c44c6b]/20 to-[#ad445f]/20 rounded-full opacity-30"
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
        className="absolute bottom-10 left-10 w-24 h-24 bg-gradient-to-r from-[#ad445f]/20 to-[#c44c6b]/20 rounded-full opacity-30"
      />
      <motion.div
        animate={{
          rotate: 360,
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 35,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
        className="absolute top-1/2 left-1/4 w-16 h-16 bg-gradient-to-r from-[#c44c6b]/15 to-[#ad445f]/15 rounded-full opacity-20"
      />
      <motion.div
        animate={{
          rotate: -360,
          scale: [1.1, 1, 1.1],
        }}
        transition={{
          duration: 45,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
        className="absolute top-1/3 right-1/4 w-20 h-20 bg-gradient-to-r from-[#ad445f]/15 to-[#c44c6b]/15 rounded-full opacity-25"
      />

      {/* Enhanced Floating Mathematical Elements */}
      {floatingElements.map((element, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0.4, 0.7, 0.4],
            scale: [1, 1.1, 1],
            y: [-15, 15, -15],
            x: [-5, 5, -5],
          }}
          transition={{
            duration: 6 + Math.random() * 2,
            repeat: Number.POSITIVE_INFINITY,
            delay: element.delay,
            ease: "easeInOut",
          }}
          className={`absolute ${generateRandomPosition(index)} select-none pointer-events-none`}
        >
          <Image
            src={element.src || "/placeholder.svg"}
            alt={element.alt}
            width={96}
            height={96}
            className={`${element.size} object-contain drop-shadow-lg`}
          />
        </motion.div>
      ))}

      <div className="container mx-auto px-4 flex items-center justify-center">
        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center space-y-8"
        >
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-5xl lg:text-7xl font-bold leading-tight"
          >
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] bg-clip-text text-transparent relative z-10">
                {heroContent.headline1}
              </span>
              {/* Animated shine effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                animate={{
                  x: ["-100%", "100%"],
                }}
                transition={{
                  duration: 3,
                  repeat: Number.POSITIVE_INFINITY,
                  repeatDelay: 2,
                  ease: "easeInOut",
                }}
                style={{
                  background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)",
                  transform: "skewX(-20deg)",
                }}
              />
            </span>
            <br />
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="text-gray-800 relative inline-block"
            >
              {heroContent.headline2}
              {/* Animated shine effect for second line */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                animate={{
                  x: ["-100%", "100%"],
                }}
                transition={{
                  duration: 3,
                  repeat: Number.POSITIVE_INFINITY,
                  repeatDelay: 2,
                  delay: 1,
                  ease: "easeInOut",
                }}
                style={{
                  background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)",
                  transform: "skewX(-20deg)",
                }}
              />
            </motion.span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto"
          >
            {heroContent.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.div
              whileHover={{
                scale: 1.05,
                boxShadow: "0 25px 50px rgba(196, 76, 107, 0.4)",
                y: -5,
              }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <Button
                size="lg"
                className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b] text-white px-8 py-4 text-lg font-semibold shadow-xl relative overflow-hidden group"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.6 }}
                />
                <Play className="w-5 h-5 ml-2 relative z-10" />
                <span className="relative z-10">تعلم معنا</span>
              </Button>
            </motion.div>

            <motion.div
              whileHover={{
                scale: 1.05,
                boxShadow: "0 20px 40px rgba(196, 76, 107, 0.3)",
                y: -5,
              }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <Button
                variant="outline"
                size="lg"
                className="border-2 border-[#c44c6b]/30 text-[#c44c6b] hover:bg-[#c44c6b]/5 px-8 py-4 text-lg font-semibold relative overflow-hidden group"
                onClick={handleScrollToCourses}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-[#c44c6b]/10 to-[#ad445f]/10"
                  initial={{ scale: 0, opacity: 0 }}
                  whileHover={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
                <span className="relative z-10">استكشف المزيد</span>
              </Button>
            </motion.div>
          </motion.div>

          {/* Animated Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex justify-center gap-8 pt-8"
          >
            <motion.div
              whileHover={{
                scale: 1.15,
                y: -5,
                boxShadow: "0 10px 25px rgba(196, 76, 107, 0.2)",
              }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
              className="text-center cursor-pointer"
            >
              <div className="text-2xl font-bold bg-gradient-to-r from-[#c44c6b] to-[#ad445f] bg-clip-text text-transparent">
                {counts.students}K+
              </div>
              <div className="text-sm text-gray-600">طالب نشط</div>
            </motion.div>

            <motion.div
              whileHover={{
                scale: 1.15,
                y: -5,
                boxShadow: "0 10px 25px rgba(196, 76, 107, 0.2)",
              }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
              className="text-center cursor-pointer"
            >
              <div className="text-2xl font-bold bg-gradient-to-r from-[#c44c6b] to-[#ad445f] bg-clip-text text-transparent">
                {counts.successRate}%
              </div>
              <div className="text-sm text-gray-600">معدل النجاح</div>
            </motion.div>

            <motion.div
              whileHover={{
                scale: 1.15,
                y: -5,
                boxShadow: "0 10px 25px rgba(196, 76, 107, 0.2)",
              }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
              className="text-center cursor-pointer"
            >
              <div className="text-2xl font-bold bg-gradient-to-r from-[#c44c6b] to-[#ad445f] bg-clip-text text-transparent">
                {counts.teachers}+
              </div>
              <div className="text-sm text-gray-600">مدرس خبير</div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
