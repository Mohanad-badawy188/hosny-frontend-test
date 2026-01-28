"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { getPublicUniversities, PublicUniversity } from "@/server-actions/course"
import { Loader2 } from "lucide-react"

export default function UniversitiesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const router = useRouter()

  const [universities, setUniversities] = useState<PublicUniversity[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Fetch universities from API
  useEffect(() => {
    const fetchUniversities = async () => {
      try {
        setIsLoading(true)
        const response = await getPublicUniversities()
        setUniversities(response.universities)
        setError(null)
      } catch (err) {
        console.error("Error fetching universities:", err)
        setError("فشل في تحميل الجامعات")
      } finally {
        setIsLoading(false)
      }
    }

    fetchUniversities()
  }, [])

  // Don't render the section if there are no universities and not loading
  if (!isLoading && universities.length === 0) {
    return null
  }

  return (
    <section ref={ref} className="py-8 bg-white">
      <div className="container mx-auto px-4 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-right mb-8"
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
              <span className="text-black" style={{lineHeight: '1.4', display: 'inline-block', paddingBottom: '0.2rem'}}>اختر جامعتك</span>
            </span>
          </h2>
          <p className="text-xl text-black text-right" style={{marginLeft: 'auto', maxWidth: 'fit-content'}}>نتعاون مع أفضل الجامعات لتوفير تعليم عالي الجودة</p>
        </motion.div>

        {isLoading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="w-8 h-8 animate-spin text-[#873b6f]" />
          </div>
        ) : error ? (
          <div className="text-center py-16">
            <p className="text-red-500">{error}</p>
          </div>
        ) : (
          <div className={`grid grid-cols-1 ${universities.length === 1 ? 'md:grid-cols-1 max-w-sm' : universities.length === 2 ? 'md:grid-cols-2 max-w-2xl' : 'md:grid-cols-3 max-w-4xl'} gap-8 justify-items-center mx-auto`}>
            {universities.map((university, index) => (
              <motion.div
                key={university.id}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.8,
                  delay: index * 0.2,
                  type: "spring",
                  stiffness: 100,
                }}
                whileHover={{
                  y: -15,
                  scale: 1.05,
                  rotateY: 5,
                  boxShadow: "0 25px 50px rgba(196, 76, 107, 0.2)",
                }}
                whileTap={{ scale: 0.95 }}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  console.log(`University card clicked - navigating to all-courses with university: ${university.id}`);
                  // Navigate to all-courses page with university filter using ID
                  router.push(`/all-courses?universityId=${encodeURIComponent(university.id)}`);
                }}
                className="group cursor-pointer perspective-1000"
                style={{ 
                  pointerEvents: 'auto',
                  userSelect: 'none',
                  WebkitUserSelect: 'none',
                  MozUserSelect: 'none',
                  msUserSelect: 'none'
                }}
              >
                <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 text-center relative overflow-hidden border border-gray-100 group-hover:border-[#873b6f]/30 h-64 flex flex-col justify-between">
                  {/* Light effect from edges */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#873b6f]/30 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#873b6f]/30 to-transparent"></div>
                    <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-transparent via-[#873b6f]/30 to-transparent"></div>
                    <div className="absolute top-0 right-0 w-1 h-full bg-gradient-to-b from-transparent via-[#873b6f]/30 to-transparent"></div>
                  </div>

                  {/* Background Gradient on Hover */}
                  <div
                    className="absolute inset-0 bg-gradient-to-br from-[#873b6f] to-[#873b6f] opacity-0 group-hover:opacity-5 transition-opacity duration-500"
                  />

                  {/* Logo Container with Enhanced Animation */}
                  <motion.div
                    whileHover={{
                      scale: 1.15,
                      rotate: 360,
                      y: -5,
                    }}
                    transition={{ 
                      duration: 0.8,
                      type: "spring",
                      stiffness: 200
                    }}
                    className="w-20 h-20 rounded-full bg-gradient-to-br from-gray-50 to-gray-100 group-hover:from-[#873b6f]/10 group-hover:to-[#873b6f]/10 flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-xl transition-all duration-500 overflow-hidden border-2 border-transparent group-hover:border-[#873b6f]/20"
                  >
                    {university.image ? (
                      <motion.img 
                        src={university.image} 
                        alt={university.name} 
                        className="w-full h-auto object-cover"
                        whileHover={{
                          scale: 1.1,
                        }}
                        transition={{ duration: 0.3 }}
                      />
                    ) : (
                      <div className="w-16 h-16 flex items-center justify-center text-2xl font-bold text-[#873b6f]">
                        {university.name.charAt(0)}
                      </div>
                    )}
                  </motion.div>

                  {/* Content Section */}
                  <div className="flex-1 flex flex-col justify-center">
                    {/* University Name with Enhanced Animation */}
                    <motion.h3
                      className="text-lg font-bold text-gray-800 group-hover:text-[#873b6f] transition-colors duration-500 mb-2 line-clamp-2"
                      whileHover={{ 
                        scale: 1.05,
                        y: -2
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      {university.name}
                    </motion.h3>

                    {/* Fields count or description */}
                    <motion.p
                      className="text-sm text-gray-600 group-hover:text-gray-700 transition-colors duration-500"
                      whileHover={{ 
                        scale: 1.02,
                        y: -1
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      {university.fields.length > 0 
                        ? `${university.fields.length} تخصص`
                        : "تعليم عالي الجودة"
                      }
                    </motion.p>
                  </div>

                  {/* Enhanced Decorative Elements */}
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    whileHover={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="absolute top-4 right-4 w-3 h-3 bg-gradient-to-r from-[#873b6f] to-[#873b6f] rounded-full shadow-lg"
                  />
                  
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    whileHover={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="absolute bottom-4 left-4 w-2 h-2 bg-gradient-to-r from-[#873b6f] to-[#873b6f] rounded-full"
                  />

                  {/* Hover Indicator */}
                  <motion.div
                    initial={{ width: 0 }}
                    whileHover={{ width: "100%" }}
                    transition={{ duration: 0.5 }}
                    className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-[#873b6f] to-[#873b6f]"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="text-center mt-16 relative z-50"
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
          className="bg-gradient-to-r from-[#873b6f] to-[#873b6f] hover:from-[#873b6f] hover:to-[#873b6f] text-white px-8 py-4 rounded-full font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer relative z-50"
        >
          اكتشف الجامعات
        </motion.button>
      </motion.div>

      {/* Luxury Separator Line */}
      <div className="relative mt-16 mb-8">
        <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-black to-transparent"></div>
      </div>
    </section>
  )
}
