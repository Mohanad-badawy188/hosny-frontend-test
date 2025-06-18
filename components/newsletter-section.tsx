"use client"

import type React from "react"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Mail, Send } from "lucide-react"

export default function NewsletterSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [email, setEmail] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitted(true)
    setTimeout(() => setIsSubmitted(false), 3000)
    setEmail("")
  }

  return (
    <section
      ref={ref}
      className="py-20 bg-gradient-to-br from-pink-500 via-purple-600 to-blue-600 relative overflow-hidden"
    >
      {/* Background Animations */}
      <motion.div
        animate={{
          rotate: 360,
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 20,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
        className="absolute top-10 right-10 w-32 h-32 bg-white/10 rounded-full"
      />
      <motion.div
        animate={{
          rotate: -360,
          scale: [1.1, 1, 1.1],
        }}
        transition={{
          duration: 25,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
        className="absolute bottom-10 left-10 w-24 h-24 bg-white/10 rounded-full"
      />
      <motion.div
        animate={{
          y: [-20, 20, -20],
          x: [-10, 10, -10],
        }}
        transition={{
          duration: 8,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
        className="absolute top-1/2 left-1/4 w-16 h-16 bg-white/5 rounded-full"
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="mb-12"
          >
            <motion.div
              whileHover={{ scale: 1.1, rotate: 360 }}
              transition={{ duration: 0.6 }}
              className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-8"
            >
              <Mail className="w-10 h-10 text-white" />
            </motion.div>

            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              اشترك في رسائل البريد
              <br />
              الإلكتروني لدينا
            </h2>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              ليصلك كل جديد عن دوراتنا أو عروضنا أو محتوانا الجديد مباشرة في صندوق بريدك الإلكتروني
            </p>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="max-w-md mx-auto"
          >
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.div whileFocus={{ scale: 1.02 }} className="flex-1">
                <Input
                  type="email"
                  placeholder="بريدك الإلكتروني"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-6 py-4 text-lg bg-white/95 backdrop-blur-sm border-0 rounded-full focus:bg-white transition-all duration-300 text-gray-800 placeholder:text-gray-500"
                />
              </motion.div>

              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  type="submit"
                  size="lg"
                  disabled={isSubmitted}
                  className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-4 rounded-full font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 disabled:opacity-50"
                >
                  {isSubmitted ? (
                    <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex items-center">
                      ✓ تم الاشتراك
                    </motion.span>
                  ) : (
                    <>
                      <Send className="w-5 h-5 ml-2" />
                      اشترك الآن
                    </>
                  )}
                </Button>
              </motion.div>
            </div>
          </motion.form>

          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-white/80 text-sm mt-6"
          >
            نحترم خصوصيتك ولن نرسل لك رسائل مزعجة
          </motion.p>
        </div>
      </div>
    </section>
  )
}
