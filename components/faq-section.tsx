"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Plus, Minus } from "lucide-react";

// Individual FAQ Item Component
function FAQItem({
  faq,
  index,
}: {
  faq: { question: string; answer: string };
  index: number;
}) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleOpen = () => {
    console.log("got here !");
    setIsOpen(!isOpen);
  };
  console.log(isOpen);

  return (
    <div className="mb-4 cursor-pointer" onClick={toggleOpen}>
      <div className="bg-[#f9f9f9] rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
        <button
          className="w-full p-6 text-right flex items-center justify-between focus:outline-none group cursor-pointer hover:bg-gray-50 transition-colors"
          type="button"
        >
          <h3 className="text-lg font-bold text-gray-800 transition-all group-hover:bg-gradient-to-r group-hover:from-[#c44c6b] group-hover:to-[#ad445f] group-hover:bg-clip-text group-hover:text-transparent flex-1">
            {faq.question}
          </h3>

          <div className="flex-shrink-0 mr-4 transition-transform duration-300">
            {isOpen ? (
              <Minus className="w-6 h-6 text-[#ad445f]" />
            ) : (
              <Plus className="w-6 h-6 text-gray-600 group-hover:text-[#ad445f] transition-colors" />
            )}
          </div>
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="px-6 pb-6">
                <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                  {faq.answer}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function FAQSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [faqs, setFaqs] = useState<{ question: string; answer: string }[]>([]);

  useEffect(() => {
    fetch("/content/faq.json")
      .then((res) => res.json())
      .then((data) => {
        console.log("FAQs loaded:", data);
        setFaqs(data);
      })
      .catch((error) => {
        console.error("Error loading FAQs:", error);
      });
  }, []);

  return (
    <section ref={ref} dir="rtl">
      <div className="py-20 bg-white relative overflow-hidden">
        {/* Corner Gradient Fades */}
        <div className="absolute z-10 inset-0 overflow-hidden">
          {/* Top-left corner fade - curved */}
          <div
            className="absolute z-10 top-0 left-0 w-96 h-96"
            style={{
              background: `radial-gradient(circle at 0% 0%, #c44c6b 0%, #c44c6b 30%, transparent 50%)`,
              opacity: 0.18,
            }}
          />

          {/* Top-right corner fade - curved */}
          <div
            className="absolute z-10 top-0 right-0 w-96 h-96"
            style={{
              background: `radial-gradient(circle at 100% 0%, #ad445f 0%, #ad445f 30%, transparent 50%)`,
              opacity: 0.18,
            }}
          />

          {/* Bottom-left corner fade - curved */}
          <div
            className="absolute z-10 bottom-0 left-0 w-96 h-96"
            style={{
              background: `radial-gradient(circle at 0% 100%, #ad445f 0%, #ad445f 25%, transparent 45%)`,
              opacity: 0.15,
            }}
          />

          {/* Bottom-right corner fade - curved */}
          <div
            className="absolute z-10 bottom-0 right-0 w-96 h-96"
            style={{
              background: `radial-gradient(circle at 100% 100%, #c44c6b 0%, #c44c6b 25%, transparent 45%)`,
              opacity: 0.15,
            }}
          />
        </div>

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
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            إجابات على أكثر الأسئلة شيوعاً حول منصتنا وخدماتنا
          </p>
        </motion.div>
      </div>
      <div className="container mx-auto py-20">
        <div className="max-w-4xl mx-auto">
          {faqs.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500">جاري تحميل الأسئلة الشائعة...</p>
            </div>
          ) : (
            faqs.map((faq, index) => (
              <FAQItem key={index} faq={faq} index={index} />
            ))
          )}
        </div>
      </div>
    </section>
  );
}
