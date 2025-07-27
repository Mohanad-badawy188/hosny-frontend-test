"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"

export default function PartnersSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  const partners = [
    {
      name: "Kanba",
      logo: "K",
      color: "from-[#c44c6b] to-[#ad445f]",
      image: "/placeholder.svg?height=40&width=40&text=Kanba", // Add image support
    },
    {
      name: "Ideaa",
      logo: "I",
      color: "from-[#c44c6b] to-[#ad445f]",
      image: "/placeholder.svg?height=40&width=40&text=Ideaa",
    },
    {
      name: "Treva",
      logo: "T",
      color: "from-[#c44c6b] to-[#ad445f]",
      image: "/placeholder.svg?height=40&width=40&text=Treva",
    },
    {
      name: "Kyan",
      logo: "K",
      color: "from-[#c44c6b] to-[#ad445f]",
      image: "/placeholder.svg?height=40&width=40&text=Kyan",
    },
    {
      name: "Liua",
      logo: "L",
      color: "from-[#c44c6b] to-[#ad445f]",
      image: "/placeholder.svg?height=40&width=40&text=Liua",
    },
  ]

  return (
    <section ref={ref} className="py-16 bg-gradient-to-br from-[#c44c6b]/10 to-[#ad445f]/10 relative overflow-hidden">
      {/* Animated Background Elements */}
      <motion.div
        animate={{
          rotate: 360,
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
        }}
        transition={{
          duration: 20,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
        className="absolute top-10 right-20 w-24 h-24 bg-gradient-to-r from-[#c44c6b]/30 to-[#ad445f]/30 rounded-full opacity-30"
      />
      <motion.div
        animate={{
          rotate: -360,
          scale: [1.1, 1, 1.1],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 25,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
        className="absolute bottom-10 left-20 w-20 h-20 bg-gradient-to-r from-[#c44c6b]/30 to-[#ad445f]/30 rounded-full opacity-30"
      />

      {/* Floating Particles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-gradient-to-r from-[#c44c6b] to-[#ad445f] rounded-full opacity-40"
          animate={{
            y: [0, -100, 0],
            x: [0, Math.random() * 100 - 50, 0],
            opacity: [0.4, 0.8, 0.4],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 8 + Math.random() * 4,
            repeat: Number.POSITIVE_INFINITY,
            delay: i * 0.5,
            ease: "easeInOut",
          }}
          style={{
            left: `${10 + Math.random() * 80}%`,
            top: `${20 + Math.random() * 60}%`,
          }}
        />
      ))}

      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <motion.h3
            className="text-4xl lg:text-5xl font-bold text-gray-800 mb-6"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] bg-clip-text text-transparent">
              شركاء النجاح
            </span>
          </motion.h3>
          <motion.p
            className="text-gray-600"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            نفتخر بشراكتنا مع أفضل المؤسسات التعليمية
          </motion.p>
        </motion.div>

        {/* Partners Container with Perfect Circular Revolution */}
        <div className="relative flex justify-center items-center min-h-[300px]">
          {/* Central Hub Container - This will be the center point */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={isInView ? { scale: 1, opacity: 1 } : {}}
            transition={{ duration: 1, delay: 0.6 }}
            className="absolute z-10 left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2"
          >
            {/* The ح character circle */}
            <motion.div
              animate={{
                rotate: 360,
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 10,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
              }}
              className="w-16 h-16 bg-gradient-to-r from-[#c44c6b] to-[#ad445f] rounded-full flex items-center justify-center shadow-xl"
            >
              <motion.span
                animate={{
                  rotate: -360,
                }}
                transition={{
                  duration: 10,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "linear",
                }}
                className="text-white font-bold text-xl leading-none"
              >
                ح
              </motion.span>
            </motion.div>

            {/* Revolving Partners - Positioned relative to the ح character */}
            <motion.div
              className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2"
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 20,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
              }}
            >
            {partners.map((partner, index) => {
              const angle = (index * 360) / partners.length
              const radius = 120

              return (
                <motion.div
                  key={partner.name}
                  className="absolute"
                  initial={{
                    opacity: 0,
                    scale: 0,
                  }}
                  animate={
                    isInView
                      ? {
                          opacity: 1,
                          scale: 1,
                        }
                      : {}
                  }
                  transition={{
                    duration: 1.2,
                    delay: 0.8 + index * 0.2,
                    type: "spring",
                    stiffness: 100,
                  }}
                  style={{
                    x: Math.cos((angle * Math.PI) / 180) * radius,
                    y: Math.sin((angle * Math.PI) / 180) * radius,
                  }}
                >
                  {/* Counter-rotate to keep cards upright */}
                  <motion.div
                    animate={{
                      rotate: -360,
                    }}
                    transition={{
                      duration: 20,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "linear",
                    }}
                  >
                    <motion.div
                      whileHover={{
                        scale: 1.3,
                        rotate: 360,
                        boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
                      }}
                      whileTap={{ scale: 0.9 }}
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 10,
                      }}
                      className="group cursor-pointer relative"
                    >
                      {/* Glow Effect */}
                      <motion.div
                        className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${partner.color} opacity-0 blur-xl`}
                        whileHover={{ opacity: 0.6, scale: 1.2 }}
                        transition={{ duration: 0.3 }}
                      />

                      {/* Main Partner Card */}
                      <motion.div
                        className="relative w-20 h-20 bg-white rounded-2xl shadow-lg flex items-center justify-center group-hover:shadow-2xl transition-all duration-300 overflow-hidden"
                        whileHover={{
                          background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
                        }}
                      >
                        {/* Animated Background Pattern */}
                        <motion.div
                          className={`absolute inset-0 bg-gradient-to-br ${partner.color} opacity-0 group-hover:opacity-10`}
                          initial={{ scale: 0, rotate: 0 }}
                          whileHover={{
                            scale: 1,
                            rotate: 180,
                            opacity: 0.1,
                          }}
                          transition={{ duration: 0.5 }}
                        />

                        {/* Partner Logo - Image or Text */}
                        {partner.image ? (
                          <motion.div
                            whileHover={{
                              scale: 1.2,
                              rotate: [0, -10, 10, 0],
                            }}
                            transition={{ duration: 0.6 }}
                            className="relative z-10"
                          >
                            <Image
                              src={partner.image || "/placeholder.svg"}
                              alt={partner.name}
                              width={40}
                              height={40}
                              className="object-contain"
                            />
                          </motion.div>
                        ) : (
                          <motion.span
                            className="text-2xl font-bold text-gray-600 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-[#c44c6b] group-hover:to-[#ad445f] group-hover:bg-clip-text transition-all duration-300 relative z-10"
                            whileHover={{
                              scale: 1.2,
                              rotate: [0, -10, 10, 0],
                            }}
                            transition={{ duration: 0.6 }}
                          >
                            {partner.logo}
                          </motion.span>
                        )}

                        {/* Sparkle Effects */}
                        {[...Array(4)].map((_, i) => (
                          <motion.div
                            key={i}
                            className="absolute w-1 h-1 bg-gradient-to-r from-[#c44c6b] to-[#ad445f] rounded-full opacity-0 group-hover:opacity-100"
                            style={{
                              top: `${20 + Math.random() * 60}%`,
                              left: `${20 + Math.random() * 60}%`,
                            }}
                            animate={{
                              scale: [0, 1, 0],
                              opacity: [0, 1, 0],
                              rotate: [0, 180, 360],
                            }}
                            transition={{
                              duration: 1.5,
                              repeat: Number.POSITIVE_INFINITY,
                              delay: i * 0.3,
                              ease: "easeInOut",
                            }}
                          />
                        ))}
                      </motion.div>

                      {/* Partner Name with Enhanced Animation */}
                      <motion.p
                        className="text-center mt-3 text-sm text-gray-500 group-hover:text-gray-700 transition-colors font-medium"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1 + index * 0.2 }}
                        whileHover={{
                          scale: 1.1,
                          color: "#c44c6b",
                          fontWeight: "bold",
                        }}
                      >
                        {partner.name}
                      </motion.p>
                    </motion.div>
                  </motion.div>
                </motion.div>
              )
            })}
            </motion.div>
          </motion.div>

          {/* Connection Lines */}
          {partners.map((_, index) => {
            const angle = (index * 360) / partners.length

            return (
              <motion.div
                key={`line-${index}`}
                className="absolute w-px bg-gradient-to-r from-pink-300 to-purple-300 opacity-20"
                initial={{ scaleY: 0, opacity: 0 }}
                animate={isInView ? { scaleY: 1, opacity: 0.3 } : {}}
                transition={{ duration: 1, delay: 1.5 + index * 0.1 }}
                style={{
                  height: "120px",
                  transformOrigin: "bottom",
                  transform: `rotate(${angle}deg)`,
                }}
              />
            )
          })}
        </div>
      </div>
    </section>
  )
}
