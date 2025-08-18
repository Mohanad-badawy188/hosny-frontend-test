"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState, useEffect } from "react"
import { Plus, Minus } from "lucide-react"

export default function FAQSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [openIndex, setOpenIndex] = useState<number>(-1)
  const [faqs, setFaqs] = useState<{ question: string; answer: string }[]>([])

  useEffect(() => {
    fetch("/content/faq.json")
      .then((res) => res.json())
      .then((data) => setFaqs(data))
  }, [])

  return (
    <section ref={ref} dir="rtl" className="py-20 bg-white relative overflow-hidden">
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

      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] bg-clip-text text-transparent">
              الأسئلة الشائعة
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">إجابات على أكثر الأسئلة شيوعاً حول منصتنا وخدماتنا</p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="mb-4"
            >
              <motion.div
                whileHover={{ scale: 1.01 }}
                className="bg-[#f9f9f9] rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                <motion.button
                  onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                  className="w-full p-6 text-right flex items-center justify-between focus:outline-none group"
                  whileTap={{ scale: 0.98 }}
                >
                  <motion.h3
                    className="text-lg font-bold text-gray-800 transition-all group-hover:bg-gradient-to-r group-hover:from-[#c44c6b] group-hover:to-[#ad445f] group-hover:bg-clip-text group-hover:text-transparent"
                    whileHover={{ x: 5 }}
                  >
                    {faq.question}
                  </motion.h3>

                  <motion.div
                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex-shrink-0 mr-4"
                  >
                    {openIndex === index ? (
                      <Minus className="w-6 h-6 text-[#ad445f]" />
                    ) : (
                      <Plus className="w-6 h-6 text-gray-600 group-hover:text-[#ad445f] transition-colors" />
                    )}
                  </motion.div>
                </motion.button>

                <AnimatePresence initial={false}>
                  {openIndex === index && (
                    <motion.div
                      key="answer"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6">
                        <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
