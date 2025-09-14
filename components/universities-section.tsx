"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { useRouter } from "next/navigation"

export default function UniversitiesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const router = useRouter()

  const universities = [
    { name: "مقرن بن عبد العزيز", logo: "/up.jpeg", color: "from-[#c44c6b] to-[#ad445f]" },
    { name: "جامعة الأميرة نورة بنت عبد الرحمن", logo: "/222.jpeg", color: "from-[#c44c6b] to-[#ad445f]" },
    { name: "جامعة الملك فيصل", logo: "/kfu 1.jpg", color: "from-[#c44c6b] to-[#ad445f]" },
  ]

  return (
    <section ref={ref} className="py-20 bg-white relative overflow-hidden">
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
        className="absolute top-10 left-10 w-32 opacity-20 pointer-events-none select-none"
        animate={{
          y: [-10, 10, -10],
          x: [-5, 5, -5],
          rotate: [0, 5, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.img 
        src="/float.png" 
        alt="float" 
        className="absolute top-1/2 right-20 w-24 opacity-10 pointer-events-none select-none"
        animate={{
          y: [10, -10, 10],
          x: [5, -5, 5],
          rotate: [0, -5, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />
      <motion.img 
        src="/float.png" 
        alt="float" 
        className="absolute bottom-10 left-1/3 w-40 opacity-15 pointer-events-none select-none"
        animate={{
          y: [-15, 15, -15],
          x: [-8, 8, -8],
          rotate: [0, 8, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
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
              اختر جامعتك
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">نتعاون مع أفضل الجامعات لتوفير تعليم عالي الجودة</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 justify-items-center max-w-4xl mx-auto">
          {universities.map((university, index) => (
            <motion.div
              key={university.name}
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
                duration: 0.8,
                delay: index * 0.2,
                type: "spring",
                stiffness: 100,
              }}
              whileHover={{
                scale: 1.05,
                y: -10,
                boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
              }}
              whileTap={{ scale: 0.95 }}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log(`University card clicked - navigating to all-courses with university: ${university.name}`);
                // Navigate to all-courses page with university filter
                router.push(`/all-courses?university=${encodeURIComponent(university.name)}`);
              }}
              className="group cursor-pointer"
              style={{ 
                pointerEvents: 'auto',
                userSelect: 'none',
                WebkitUserSelect: 'none',
                MozUserSelect: 'none',
                msUserSelect: 'none'
              }}
            >
              <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 text-center relative overflow-hidden">
                {/* Background Gradient on Hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${university.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                />

                {/* Logo */}
                <motion.div
                  whileHover={{
                    scale: 1.2,
                    rotate: 360,
                  }}
                  transition={{ duration: 0.6 }}
                  className="w-20 h-20 rounded-full bg-white flex items-center justify-center mx-auto mb-6 shadow-lg overflow-hidden"
                >
                  <img 
                    src={university.logo} 
                    alt={university.name} 
                    className="w-16 h-16 object-contain"
                  />
                </motion.div>

                {/* Name */}
                <motion.h3
                  className="text-lg font-bold text-gray-800 group-hover:text-gray-900 transition-colors"
                  whileHover={{ scale: 1.05 }}
                >
                  {university.name}
                </motion.h3>

                {/* Decorative Element */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileHover={{ scale: 1 }}
                  className="absolute top-4 right-4 w-2 h-2 bg-gradient-to-r from-[#c44c6b] to-[#ad445f] rounded-full"
                />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="text-center mt-16 relative z-10"
        >
          <motion.button
            onClick={() => {
              // Navigate to all-courses page
              router.push("/all-courses");
            }}
            whileHover={{
              scale: 1.05,
              boxShadow: "0 20px 40px rgba(196, 76, 107, 0.3)",
            }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b] text-white px-8 py-4 rounded-full font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer relative z-20"
          >
            اكتشف الجامعات
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
