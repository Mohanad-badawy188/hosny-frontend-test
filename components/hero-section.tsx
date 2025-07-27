"use client"

import { motion } from "framer-motion"
import { useState, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Play } from "lucide-react"
import Image from "next/image"

export default function HeroSection() {
  const [heroContent, setHeroContent] = useState<any>(null)
  const [counts, setCounts] = useState({
    students: 0,
    successRate: 0,
    teachers: 0,
  })

  useEffect(() => {
    // Fetch hero content from public/content
    fetch("/content/home-hero.json")
      .then((res) => res.json())
      .then((hero) => {
        setHeroContent(hero)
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



  // Scroll to courses section
  const handleScrollToCourses = useCallback(() => {
    const el = document.getElementById("courses-section")
    if (el) {
      el.scrollIntoView({ behavior: "smooth" })
    }
  }, [])

  if (!heroContent) return null

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-2 bg-gradient-to-br from-[#c44c6b]/10 to-[#ad445f]/10">
      {/* Optimized Background Circles - Reduced to 1 instead of 2 */}
      <motion.div
        animate={{
          rotate: 360,
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 40,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
        className="absolute top-10 right-10 w-32 h-32 bg-gradient-to-r from-[#c44c6b]/20 to-[#ad445f]/20 rounded-full opacity-30"
      />

      {/* Floating Background Logos */}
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



      <div className="container mx-auto px-4 flex items-start justify-center pt-16">
        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center space-y-8"
        >
          {/* Logo Animation */}
          <div className="mb-2 flex justify-center">
            <div className="relative w-40 h-40 animate-pendulum">
              <Image src="/logoo.png" alt="شعار فاخر" fill className="object-contain drop-shadow-2xl" />
            </div>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-5xl lg:text-7xl font-bold leading-tight"
          >
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] bg-clip-text text-transparent relative z-10">
                {heroContent.headline1}
              </span>
              {/* Simplified shine effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                animate={{
                  x: ["-100%", "100%"],
                }}
                transition={{
                  duration: 4,
                  repeat: Number.POSITIVE_INFINITY,
                  repeatDelay: 3,
                  ease: "easeInOut",
                }}
                style={{
                  background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)",
                  transform: "skewX(-20deg)",
                }}
              />
            </span>
            <br />
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-gray-800 relative inline-block"
            >
              {heroContent.headline2}
            </motion.span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-xl lg:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed"
          >
            {heroContent.description}
          </motion.p>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex flex-wrap justify-center gap-8 mt-8"
          >
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-[#c44c6b]">
                {counts.students}K+
              </div>
              <div className="text-gray-600">طالب نشط</div>
            </div>
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-[#c44c6b]">
                {counts.successRate}%
              </div>
              <div className="text-gray-600">معدل النجاح</div>
            </div>
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-[#c44c6b]">
                {counts.teachers}+
              </div>
              <div className="text-gray-600">معلم محترف</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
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
          </motion.div>
        </motion.div>
      </div>

      {/* Moving Line with Floating Elements */}
      <div className="absolute bottom-0 left-0 w-full h-24 overflow-hidden">
        <motion.div
          className="flex items-center space-x-6 absolute bottom-0"
          animate={{
            x: ["-100%", "100%"],
          }}
          transition={{
            duration: 40,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        >
          {/* First Set of Mathematical Symbols */}
          <Image
            src="/images/plus-symbol.png"
            alt="Plus Symbol"
            width={60}
            height={60}
            className="object-contain opacity-60"
          />
          <Image
            src="/images/minus-symbol.png"
            alt="Minus Symbol"
            width={60}
            height={60}
            className="object-contain opacity-60"
          />
          <Image
            src="/images/multiply-symbol.png"
            alt="Multiply Symbol"
            width={60}
            height={60}
            className="object-contain opacity-60"
          />
          <Image
            src="/images/division-symbol.png"
            alt="Division Symbol"
            width={60}
            height={60}
            className="object-contain opacity-60"
          />
          <Image
            src="/images/percent-symbol.png"
            alt="Percent Symbol"
            width={60}
            height={60}
            className="object-contain opacity-60"
          />
          <Image
            src="/images/pi-symbol.png"
            alt="Pi Symbol"
            width={60}
            height={60}
            className="object-contain opacity-60"
          />
          <Image
            src="/images/infinity-symbol.png"
            alt="Infinity Symbol"
            width={60}
            height={60}
            className="object-contain opacity-60"
          />
          
          {/* Second Set of Mathematical Symbols */}
          <Image
            src="/images/plus-symbol.png"
            alt="Plus Symbol"
            width={60}
            height={60}
            className="object-contain opacity-60"
          />
          <Image
            src="/images/minus-symbol.png"
            alt="Minus Symbol"
            width={60}
            height={60}
            className="object-contain opacity-60"
          />
          <Image
            src="/images/multiply-symbol.png"
            alt="Multiply Symbol"
            width={60}
            height={60}
            className="object-contain opacity-60"
          />
          <Image
            src="/images/division-symbol.png"
            alt="Division Symbol"
            width={60}
            height={60}
            className="object-contain opacity-60"
          />
          <Image
            src="/images/percent-symbol.png"
            alt="Percent Symbol"
            width={60}
            height={60}
            className="object-contain opacity-60"
          />
          <Image
            src="/images/pi-symbol.png"
            alt="Pi Symbol"
            width={60}
            height={60}
            className="object-contain opacity-60"
          />
          <Image
            src="/images/infinity-symbol.png"
            alt="Infinity Symbol"
            width={60}
            height={60}
            className="object-contain opacity-60"
          />

          {/* Third Set of Mathematical Symbols */}
          <Image
            src="/images/plus-symbol.png"
            alt="Plus Symbol"
            width={60}
            height={60}
            className="object-contain opacity-60"
          />
          <Image
            src="/images/minus-symbol.png"
            alt="Minus Symbol"
            width={60}
            height={60}
            className="object-contain opacity-60"
          />
          <Image
            src="/images/multiply-symbol.png"
            alt="Multiply Symbol"
            width={60}
            height={60}
            className="object-contain opacity-60"
          />
          <Image
            src="/images/division-symbol.png"
            alt="Division Symbol"
            width={60}
            height={60}
            className="object-contain opacity-60"
          />
          <Image
            src="/images/percent-symbol.png"
            alt="Percent Symbol"
            width={60}
            height={60}
            className="object-contain opacity-60"
          />
          <Image
            src="/images/pi-symbol.png"
            alt="Pi Symbol"
            width={60}
            height={60}
            className="object-contain opacity-60"
          />
          <Image
            src="/images/infinity-symbol.png"
            alt="Infinity Symbol"
            width={60}
            height={60}
            className="object-contain opacity-60"
          />

          {/* Fourth Set of Mathematical Symbols */}
          <Image
            src="/images/plus-symbol.png"
            alt="Plus Symbol"
            width={60}
            height={60}
            className="object-contain opacity-60"
          />
          <Image
            src="/images/minus-symbol.png"
            alt="Minus Symbol"
            width={60}
            height={60}
            className="object-contain opacity-60"
          />
          <Image
            src="/images/multiply-symbol.png"
            alt="Multiply Symbol"
            width={60}
            height={60}
            className="object-contain opacity-60"
          />
          <Image
            src="/images/division-symbol.png"
            alt="Division Symbol"
            width={60}
            height={60}
            className="object-contain opacity-60"
          />
          <Image
            src="/images/percent-symbol.png"
            alt="Percent Symbol"
            width={60}
            height={60}
            className="object-contain opacity-60"
          />
          <Image
            src="/images/pi-symbol.png"
            alt="Pi Symbol"
            width={60}
            height={60}
            className="object-contain opacity-60"
          />
          <Image
            src="/images/infinity-symbol.png"
            alt="Infinity Symbol"
            width={60}
            height={60}
            className="object-contain opacity-60"
          />

          {/* Fifth Set of Mathematical Symbols */}
          <Image
            src="/images/plus-symbol.png"
            alt="Plus Symbol"
            width={60}
            height={60}
            className="object-contain opacity-60"
          />
          <Image
            src="/images/minus-symbol.png"
            alt="Minus Symbol"
            width={60}
            height={60}
            className="object-contain opacity-60"
          />
          <Image
            src="/images/multiply-symbol.png"
            alt="Multiply Symbol"
            width={60}
            height={60}
            className="object-contain opacity-60"
          />
          <Image
            src="/images/division-symbol.png"
            alt="Division Symbol"
            width={60}
            height={60}
            className="object-contain opacity-60"
          />
          <Image
            src="/images/percent-symbol.png"
            alt="Percent Symbol"
            width={60}
            height={60}
            className="object-contain opacity-60"
          />
          <Image
            src="/images/pi-symbol.png"
            alt="Pi Symbol"
            width={60}
            height={60}
            className="object-contain opacity-60"
          />
          <Image
            src="/images/infinity-symbol.png"
            alt="Infinity Symbol"
            width={60}
            height={60}
            className="object-contain opacity-60"
          />

          {/* Sixth Set of Mathematical Symbols */}
          <Image
            src="/images/plus-symbol.png"
            alt="Plus Symbol"
            width={60}
            height={60}
            className="object-contain opacity-60"
          />
          <Image
            src="/images/minus-symbol.png"
            alt="Minus Symbol"
            width={60}
            height={60}
            className="object-contain opacity-60"
          />
          <Image
            src="/images/multiply-symbol.png"
            alt="Multiply Symbol"
            width={60}
            height={60}
            className="object-contain opacity-60"
          />
          <Image
            src="/images/division-symbol.png"
            alt="Division Symbol"
            width={60}
            height={60}
            className="object-contain opacity-60"
          />
          <Image
            src="/images/percent-symbol.png"
            alt="Percent Symbol"
            width={60}
            height={60}
            className="object-contain opacity-60"
          />
          <Image
            src="/images/pi-symbol.png"
            alt="Pi Symbol"
            width={60}
            height={60}
            className="object-contain opacity-60"
          />
          <Image
            src="/images/infinity-symbol.png"
            alt="Infinity Symbol"
            width={60}
            height={60}
            className="object-contain opacity-60"
          />
        </motion.div>
      </div>
    </section>
  )
}
