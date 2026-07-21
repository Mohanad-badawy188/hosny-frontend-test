"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { ChevronDown, Mail } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

const FAQ_ICON_BG = "#FFD9B3";
const EMAIL_BTN = "#883b6f";
const WHATSAPP_BTN = "#c24968";

function FAQItem({
  faq,
  isOpen,
  onToggle,
}: {
  faq: { question: string; answer: string };
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      className="mb-3 cursor-pointer rounded-2xl border border-gray-200 bg-white/90 px-5 py-4 shadow-sm transition-shadow hover:shadow-md dark:border-border dark:bg-card/95"
      onClick={onToggle}
    >
      <button
        type="button"
        className="flex w-full items-center justify-between gap-4 text-right focus:outline-none"
      >
        <h3 className="flex-1 text-base font-medium text-gray-800 dark:text-zinc-100">
          {faq.question}
        </h3>
        <div
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full shadow-sm"
          style={{ backgroundColor: FAQ_ICON_BG }}
        >
          <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.25 }}
          >
            <ChevronDown className="h-5 w-5 text-gray-700 dark:text-zinc-300" />
          </motion.div>
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <p
              className="mt-3 border-t border-gray-100 pt-3 text-sm leading-relaxed text-gray-600 dark:border-zinc-600 dark:text-zinc-300"
              style={{ lineHeight: 1.8 }}
            >
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [faqs, setFaqs] = useState<{ question: string; answer: string }[]>([]);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useEffect(() => {
    fetch("/content/faq.json")
      .then((res) => res.json())
      .then((data) => setFaqs(data))
      .catch((err) => console.error("Error loading FAQs:", err));
  }, []);

  return (
    <section
      id="faq-section"
      ref={ref}
      dir="rtl"
      className="bg-white py-12 dark:bg-background md:py-16"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-16">
        {/* Header: centered; faq-section-header overrides global RTL text-align */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="faq-section-header mb-10"
        >
          <p className="faq-section-label mb-2 text-sm font-medium text-black dark:text-zinc-200 md:text-base">
            الأسئلة الشائعة
          </p>
          <h2
            className="mb-2 text-3xl font-bold text-[#6F3F6F] dark:text-[#d4a5cf] md:text-4xl lg:text-[2.5rem]"
            style={{ lineHeight: 1.3 }}
          >
            إجابات لأسئلتك
          </h2>
          <p className="faq-section-subtitle mt-0 text-base text-gray-500 dark:text-zinc-400">
            نحن هنا لمساعدتك، تصفح الأسئلة الشائعة أو تواصل معنا مباشرة
          </p>
        </motion.div>

        {/* Two columns: FAQ list (left 2/3) + Support card (right 1/3) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-1 gap-8 lg:grid-cols-[28rem,1fr] lg:gap-10"
        >
          {/* Support card */}
          <div className="flex flex-col items-center lg:items-start">
            <div
              className="faq-support-card flex w-full min-h-[520px] max-w-md flex-col overflow-hidden rounded-2xl border border-transparent bg-white p-8 shadow-lg dark:border-border dark:bg-card lg:min-h-[560px]"
              style={{
                boxShadow: "0 10px 40px rgba(0,0,0,0.08), 0 4px 12px rgba(0,0,0,0.05)",
              }}
            >
              <div className="mb-6 flex flex-1 flex-col justify-center">
                <div className="flex justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/support.png"
                    alt=""
                    className="h-64 w-auto object-contain object-center md:h-72"
                  />
                </div>
              </div>
              <h3
                className="faq-support-title mb-6 text-xl font-bold text-[#6F3F6F] dark:text-[#d4a5cf] md:text-2xl"
              >
                هل تحتاج لمساعدة إضافية؟
              </h3>
              <p className="faq-support-subtitle mb-6 text-base text-gray-500 dark:text-zinc-400">
                فريق الدعم متواجد لمساعدتك على مدار الساعة
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                <span className="rounded-full border border-[#6F3F6F]/20 bg-transparent px-3 py-1 text-sm font-medium text-[#6F3F6F] transition-colors duration-200 hover:border-[#883b6f] hover:bg-[#883b6f] hover:text-white dark:border-[#d4a5cf]/25 dark:text-[#d4a5cf] dark:hover:border-[#883b6f] dark:hover:bg-[#883b6f] dark:hover:text-white">
                  رد سريع
                </span>
                <span className="rounded-full border border-[#6F3F6F]/20 bg-transparent px-3 py-1 text-sm font-medium text-[#6F3F6F] transition-colors duration-200 hover:border-[#883b6f] hover:bg-[#883b6f] hover:text-white dark:border-[#d4a5cf]/25 dark:text-[#d4a5cf] dark:hover:border-[#883b6f] dark:hover:bg-[#883b6f] dark:hover:text-white">
                  متاح 24/7
                </span>
                <span className="rounded-full border border-[#6F3F6F]/20 bg-transparent px-3 py-1 text-sm font-medium text-[#6F3F6F] transition-colors duration-200 hover:border-[#883b6f] hover:bg-[#883b6f] hover:text-white dark:border-[#d4a5cf]/25 dark:text-[#d4a5cf] dark:hover:border-[#883b6f] dark:hover:bg-[#883b6f] dark:hover:text-white">
                  دعم مباشر
                </span>
              </div>
              <div className="mt-8 flex flex-col gap-4">
                <a
                  href="mailto:info@husniacademy.com"
                  className="flex items-center justify-center gap-2 rounded-xl px-5 py-4 text-base font-medium text-white transition-all duration-300 ease-out hover:scale-[1.03] hover:opacity-95 hover:shadow-lg"
                  style={{ backgroundColor: EMAIL_BTN }}
                >
                  <span>info@husniacademy.com</span>
                  <Mail className="h-5 w-5 shrink-0" />
                </a>
                <a
                  href="https://wa.me/966503617817"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl px-5 py-4 text-base font-medium text-white transition-all duration-300 ease-out hover:scale-[1.03] hover:opacity-95 hover:shadow-lg"
                  style={{ backgroundColor: WHATSAPP_BTN }}
                >
                  <span>واتساب ابدأ محادثة</span>
                  <FaWhatsapp className="h-5 w-5 shrink-0" />
                </a>
              </div>
            </div>
          </div>

          {/* FAQ list */}
          <div className="min-w-0">
            {faqs.length === 0 ? (
              <div className="rounded-2xl bg-white/90 px-6 py-8 text-center text-gray-500 dark:bg-card/90 dark:text-zinc-400">
                جاري تحميل الأسئلة الشائعة...
              </div>
            ) : (
              faqs.map((faq, index) => (
                <FAQItem
                  key={index}
                  faq={faq}
                  isOpen={openIndex === index}
                  onToggle={() =>
                    setOpenIndex((i) => (i === index ? null : index))
                  }
                />
              ))
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
