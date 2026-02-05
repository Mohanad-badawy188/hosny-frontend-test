"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Plus, Minus } from "lucide-react";
import Image from "next/image";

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
      <div className="bg-transparent rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200">
        <button
          className="w-full p-6 text-right flex items-center justify-between focus:outline-none group cursor-pointer hover:bg-gray-50 transition-colors"
          type="button"
        >
          <h3 className="text-lg font-bold text-gray-800 transition-all group-hover:bg-gradient-to-r group-hover:from-[#873b6f] group-hover:to-[#873b6f] group-hover:bg-clip-text group-hover:text-transparent flex-1">
            {faq.question}
          </h3>

          <div className="flex-shrink-0 mr-4 transition-transform duration-300">
            {isOpen ? (
              <Minus className="w-6 h-6 text-[#873b6f]" />
            ) : (
              <Plus className="w-6 h-6 text-gray-600 group-hover:text-[#873b6f] transition-colors" />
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
                <p className="text-gray-600 leading-relaxed whitespace-pre-line font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>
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
    <section ref={ref} dir="rtl" className="py-8 bg-white">
      <div>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-right mb-8 px-6"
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
              <span className="bg-gradient-to-r from-[#873b6f] to-black bg-clip-text text-transparent" style={{lineHeight: '1.4', display: 'inline-block', paddingBottom: '0.2rem'}}>الأسئلة الشائعة</span>
            </span>
          </h2>
          <p className="text-xl text-black text-right font-medium" style={{marginLeft: 'auto', maxWidth: 'fit-content', fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>
            إجابات على أكثر الأسئلة شيوعاً حول منصتنا وخدماتنا
          </p>
        </motion.div>

        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            {faqs.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-500 font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>جاري تحميل الأسئلة الشائعة...</p>
              </div>
            ) : (
              faqs.map((faq, index) => (
                <FAQItem key={index} faq={faq} index={index} />
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
