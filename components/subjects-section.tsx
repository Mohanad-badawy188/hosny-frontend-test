"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Calculator,
  Atom,
  Globe,
  BookOpen,
  Palette,
  Music,
  Code,
  Microscope,
  PenTool,
  Languages,
} from "lucide-react";
import Image from "next/image";

export default function SubjectsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const subjects = [
    {
      name: "الرياضيات",
      icon: Calculator,
      color: "from-[#c44c6b] to-[#ad445f]",
    },
    {
      name: "الفيزياء",
      icon: Atom,
      color: "from-[#c44c6b] to-[#ad445f]",
    },
    {
      name: "الكيمياء",
      icon: Microscope,
      color: "from-[#c44c6b] to-[#ad445f]",
    },
    {
      name: "اللغة العربية",
      icon: BookOpen,
      color: "from-[#c44c6b] to-[#ad445f]",
    },
    {
      name: "اللغة الإنجليزية",
      icon: Languages,
      color: "from-[#c44c6b] to-[#ad445f]",
    },
    {
      name: "العلوم",
      icon: Globe,
      color: "from-[#c44c6b] to-[#ad445f]",
    },
    {
      name: "البرمجة",
      icon: Code,
      color: "from-[#c44c6b] to-[#ad445f]",
    },
    {
      name: "الفنون",
      icon: Palette,
      color: "from-[#c44c6b] to-[#ad445f]",
    },
    {
      name: "الموسيقى",
      icon: Music,
      color: "from-[#c44c6b] to-[#ad445f]",
    },
    {
      name: "التصميم",
      icon: PenTool,
      color: "from-[#c44c6b] to-[#ad445f]",
    },
  ];

  return (
    <section
      id="subjects-section"
      ref={ref}
      className="relative py-20 pb-48 bg-white overflow-hidden"
      dir="rtl"
    >
      {/* Corner Gradient Fades */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Top-left corner fade - curved */}
        <div
          className="absolute top-0 left-0 w-96 h-96"
          style={{
            background: `radial-gradient(circle at 0% 0%, #c44c6b 0%, #c44c6b 30%, transparent 50%)`,
            opacity: 0.18,
          }}
        />

        {/* Top-right corner fade - curved */}
        <div
          className="absolute top-0 right-0 w-96 h-96"
          style={{
            background: `radial-gradient(circle at 100% 0%, #ad445f 0%, #ad445f 30%, transparent 50%)`,
            opacity: 0.18,
          }}
        />

        {/* Bottom-left corner fade - curved */}
        <div
          className="absolute bottom-0 left-0 w-96 h-96"
          style={{
            background: `radial-gradient(circle at 0% 100%, #ad445f 0%, #ad445f 25%, transparent 45%)`,
            opacity: 0.15,
          }}
        />

        {/* Bottom-right corner fade - curved */}
        <div
          className="absolute bottom-0 right-0 w-96 h-96"
          style={{
            background: `radial-gradient(circle at 100% 100%, #c44c6b 0%, #c44c6b 25%, transparent 45%)`,
            opacity: 0.15,
          }}
        />

        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-[0.02]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `
              linear-gradient(to right, #c44c6b 1px, transparent 1px),
              linear-gradient(to bottom, #c44c6b 1px, transparent 1px)
            `,
              backgroundSize: "40px 40px",
            }}
          />
        </div>

        {/* Elegant brand accent line */}
        <div
          className="absolute w-full h-px bg-gradient-to-r from-transparent via-[#c44c6b]/20 to-transparent"
          style={{
            top: "35%",
            transform: "translateY(-50%)",
          }}
        />

        {/* Floating brand elements */}
        <motion.div
          animate={{
            y: [-30, 30, -30],
            x: [-20, 20, -20],
            opacity: [0.2, 0.5, 0.2],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 15,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          className="absolute top-1/4 left-1/4 w-3 h-40 bg-gradient-to-b from-[#c44c6b]/20 to-transparent rounded-full"
        />

        <motion.div
          animate={{
            y: [30, -30, 30],
            x: [20, -20, 20],
            opacity: [0.15, 0.4, 0.15],
            scale: [1, 0.9, 1],
          }}
          transition={{
            duration: 18,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 3,
          }}
          className="absolute top-1/3 right-1/3 w-2 h-32 bg-gradient-to-b from-[#ad445f]/25 to-transparent rounded-full"
        />

        <motion.div
          animate={{
            x: [-25, 25, -25],
            y: [-15, 15, -15],
            opacity: [0.15, 0.35, 0.15],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 20,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 6,
          }}
          className="absolute bottom-1/4 left-1/3 w-32 h-2 bg-gradient-to-r from-[#c44c6b]/20 to-transparent rounded-full"
        />

        {/* Elegant corner accents */}
        <div className="absolute top-0 left-0 w-32 h-32 border-l-2 border-t-2 border-[#c44c6b]/8" />
        <div className="absolute top-0 right-0 w-32 h-32 border-r-2 border-t-2 border-[#ad445f]/8" />
        <div className="absolute bottom-0 left-0 w-32 h-32 border-l-2 border-b-2 border-[#c44c6b]/8" />
        <div className="absolute bottom-0 right-0 w-32 h-32 border-r-2 border-b-2 border-[#ad445f]/8" />

        {/* Floating particles with enhanced movement */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -40, 0],
              x: [0, Math.random() * 30 - 15, 0],
              opacity: [0.1, 0.3, 0.1],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 25 + i * 2,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
              delay: i * 1.2,
            }}
            className="absolute w-1.5 h-1.5 bg-[#c44c6b]/35 rounded-full"
            style={{
              left: `${15 + i * 12}%`,
              top: `${25 + i * 8}%`,
            }}
          />
        ))}

        {/* Floating brand circles with enhanced movement */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.04, 0.12, 0.04],
            y: [-20, 20, -20],
            x: [-10, 10, -10],
          }}
          transition={{
            duration: 30,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          className="absolute top-1/4 right-1/4 w-64 h-64 border border-[#c44c6b]/20 rounded-full"
        />

        <motion.div
          animate={{
            scale: [1, 0.8, 1],
            opacity: [0.03, 0.1, 0.03],
            y: [20, -20, 20],
            x: [15, -15, 15],
          }}
          transition={{
            duration: 35,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 5,
          }}
          className="absolute bottom-1/4 left-1/4 w-48 h-48 border border-[#ad445f]/18 rounded-full"
        />

        {/* Enhanced floating elements */}
        <motion.img
          src="/float.png"
          alt="float"
          className="absolute top-16 left-16 w-32 opacity-4 pointer-events-none select-none"
          animate={{
            y: [-15, 15, -15],
            x: [-8, 8, -8],
            rotate: [0, 5, 0],
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.img
          src="/float.png"
          alt="float"
          className="absolute top-1/3 right-24 w-24 opacity-3 pointer-events-none select-none"
          animate={{
            y: [12, -12, 12],
            x: [6, -6, 6],
            rotate: [0, 3, 0],
            scale: [1, 0.95, 1],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
        />
        <motion.img
          src="/float.png"
          alt="float"
          className="absolute bottom-12 right-1/4 w-40 opacity-3 pointer-events-none select-none"
          animate={{
            y: [-20, 20, -20],
            x: [-10, 10, -10],
            rotate: [0, 6, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 4,
          }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#c44c6b] mb-6">
            المواد الدراسية
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            اكتشف مجموعة متنوعة من المواد الدراسية المميزة مع نخبة من المدرسين
            المحترفين
          </p>
        </motion.div>

        {/* Subjects Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-16">
          {subjects.map((subject, index) => (
            <motion.div
              key={subject.name}
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                type: "spring",
                stiffness: 100,
              }}
              whileHover={{
                scale: 1.05,
                rotate: 2,
                boxShadow: "0 20px 40px rgba(196, 76, 107, 0.2)",
              }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                // Navigate to subject-specific courses or show subject details
                console.log(`Clicked on ${subject.name}`);
                // You can add navigation logic here
              }}
              className="group cursor-pointer"
            >
              <div className="relative p-6 rounded-3xl bg-white shadow-lg hover:shadow-2xl transition-all duration-300 transform-gpu overflow-hidden border border-gray-100">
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
                      filter: "drop-shadow(0 0 20px rgba(196, 76, 107, 0.3))",
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <subject.icon className="w-12 h-12 text-[#c44c6b] drop-shadow-lg" />
                  </motion.div>
                </motion.div>

                <motion.h3
                  className="text-black font-bold text-center text-sm lg:text-base"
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
                  className="absolute -top-2 -right-2 w-4 h-4 bg-[#c44c6b]/30 rounded-full"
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
          className="text-center mt-16 relative z-10"
        >
          <motion.button
            onClick={() => {
              // Scroll to courses section or navigate to subjects page
              const coursesSection = document.getElementById("courses-section");
              if (coursesSection) {
                coursesSection.scrollIntoView({ behavior: "smooth" });
              }
            }}
            whileHover={{
              scale: 1.05,
              boxShadow: "0 20px 40px rgba(196, 76, 107, 0.3)",
            }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b] text-white px-8 py-4 rounded-full font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer relative z-20"
          >
            استكشف جميع المواد
          </motion.button>
        </motion.div>
      </div>

      {/* Moving Line with Floating Elements - Moved down and positioned better */}
      <div className="absolute bottom-0 left-0 w-full h-32 overflow-hidden z-0">
        <motion.div
          className="flex items-center space-x-6 absolute bottom-8"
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
            className="object-contain opacity-40"
          />
          <Image
            src="/images/minus-symbol.png"
            alt="Minus Symbol"
            width={60}
            height={60}
            className="object-contain opacity-40"
          />
          <Image
            src="/images/multiply-symbol.png"
            alt="Multiply Symbol"
            width={60}
            height={60}
            className="object-contain opacity-40"
          />
          <Image
            src="/images/division-symbol.png"
            alt="Division Symbol"
            width={60}
            height={60}
            className="object-contain opacity-40"
          />
          <Image
            src="/images/percent-symbol.png"
            alt="Percent Symbol"
            width={60}
            height={60}
            className="object-contain opacity-40"
          />
          <Image
            src="/images/pi-symbol.png"
            alt="Pi Symbol"
            width={60}
            height={60}
            className="object-contain opacity-40"
          />
          <Image
            src="/images/infinity-symbol.png"
            alt="Infinity Symbol"
            width={60}
            height={60}
            className="object-contain opacity-40"
          />

          {/* Second Set of Mathematical Symbols */}
          <Image
            src="/images/plus-symbol.png"
            alt="Plus Symbol"
            width={60}
            height={60}
            className="object-contain opacity-40"
          />
          <Image
            src="/images/minus-symbol.png"
            alt="Minus Symbol"
            width={60}
            height={60}
            className="object-contain opacity-40"
          />
          <Image
            src="/images/multiply-symbol.png"
            alt="Multiply Symbol"
            width={60}
            height={60}
            className="object-contain opacity-40"
          />
          <Image
            src="/images/division-symbol.png"
            alt="Division Symbol"
            width={60}
            height={60}
            className="object-contain opacity-40"
          />
          <Image
            src="/images/percent-symbol.png"
            alt="Percent Symbol"
            width={60}
            height={60}
            className="object-contain opacity-40"
          />
          <Image
            src="/images/pi-symbol.png"
            alt="Pi Symbol"
            width={60}
            height={60}
            className="object-contain opacity-40"
          />
          <Image
            src="/images/infinity-symbol.png"
            alt="Infinity Symbol"
            width={60}
            height={60}
            className="object-contain opacity-40"
          />

          {/* Third Set of Mathematical Symbols */}
          <Image
            src="/images/plus-symbol.png"
            alt="Plus Symbol"
            width={60}
            height={60}
            className="object-contain opacity-40"
          />
          <Image
            src="/images/minus-symbol.png"
            alt="Minus Symbol"
            width={60}
            height={60}
            className="object-contain opacity-40"
          />
          <Image
            src="/images/multiply-symbol.png"
            alt="Multiply Symbol"
            width={60}
            height={60}
            className="object-contain opacity-40"
          />
          <Image
            src="/images/division-symbol.png"
            alt="Division Symbol"
            width={60}
            height={60}
            className="object-contain opacity-40"
          />
          <Image
            src="/images/percent-symbol.png"
            alt="Percent Symbol"
            width={60}
            height={60}
            className="object-contain opacity-40"
          />
          <Image
            src="/images/pi-symbol.png"
            alt="Pi Symbol"
            width={60}
            height={60}
            className="object-contain opacity-40"
          />
          <Image
            src="/images/infinity-symbol.png"
            alt="Infinity Symbol"
            width={60}
            height={60}
            className="object-contain opacity-40"
          />

          {/* Fourth Set of Mathematical Symbols */}
          <Image
            src="/images/plus-symbol.png"
            alt="Plus Symbol"
            width={60}
            height={60}
            className="object-contain opacity-40"
          />
          <Image
            src="/images/minus-symbol.png"
            alt="Minus Symbol"
            width={60}
            height={60}
            className="object-contain opacity-40"
          />
          <Image
            src="/images/multiply-symbol.png"
            alt="Multiply Symbol"
            width={60}
            height={60}
            className="object-contain opacity-40"
          />
          <Image
            src="/images/division-symbol.png"
            alt="Division Symbol"
            width={60}
            height={60}
            className="object-contain opacity-40"
          />
          <Image
            src="/images/percent-symbol.png"
            alt="Percent Symbol"
            width={60}
            height={60}
            className="object-contain opacity-40"
          />
          <Image
            src="/images/pi-symbol.png"
            alt="Pi Symbol"
            width={60}
            height={60}
            className="object-contain opacity-40"
          />
          <Image
            src="/images/infinity-symbol.png"
            alt="Infinity Symbol"
            width={60}
            height={60}
            className="object-contain opacity-40"
          />
        </motion.div>
      </div>
    </section>
  );
}
