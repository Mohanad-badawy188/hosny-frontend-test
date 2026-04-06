"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    avatar: "/male1.png",
    quote:
      "منصة حسني غيرت طريقتي في الدراسة تماما. الشرح مبسط والأساتذة متمكنون جدا. حصلت على معدل 4.9 بفضل الله ثم المنصة.",
    name: "فهد القحطاني",
    affiliation: "طالب إدارة أعمال - جامعة الملك فيصل",
  },
  {
    avatar: "/male1.png",
    quote:
      "أفضل منصة تعليمية جربتها في المملكة. المحتوى منظم والشرح واضح جداً. استفدت كثيراً من الدورات وحققت نتائج ممتازة في الاختبارات.",
    name: "عبدالله الشمري",
    affiliation: "طالب هندسة - جامعة الملك فيصل",
  },
  {
    avatar: "/female1.png",
    quote:
      "تجربة رائعة ومنصة موثوقة. الأساتذة متميزون والمنهج يواكب أحدث المتطلبات الأكاديمية. أنصح بها كل طالب في السعودية.",
    name: "نورة العتيبي",
    affiliation: "طالبة طب - جامعة الملك فيصل",
  },
];

export default function TestimonialsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [index, setIndex] = useState(0);
  const t = testimonials[index];

  const goPrev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  const goNext = () => setIndex((i) => (i + 1) % testimonials.length);

  useEffect(() => {
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % testimonials.length);
    }, 3000);
    return () => clearInterval(t);
  }, []);

  return (
    <section ref={ref} className="bg-white py-12 dark:bg-background md:py-16" dir="rtl">
      <div className="mx-auto max-w-7xl px-6 lg:px-16">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-10 text-center text-3xl font-bold text-[#6f2c6f] dark:text-[#d4a5cf] md:text-4xl"
          style={{ lineHeight: 1.3 }}
        >
          ماذا قال طلابنا عن المنصة؟
        </motion.h2>

        {/* Carousel: arrows + card */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex items-center justify-center gap-4 md:gap-6"
        >
          {/* Left arrow (visually right in RTL) */}
          <button
            type="button"
            onClick={goPrev}
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#873b6f] bg-white transition-opacity hover:opacity-90 dark:border-[#d4a5cf] dark:bg-card"
            aria-label="السابق"
          >
            <ChevronRight className="h-6 w-6 text-[#873b6f] dark:text-[#d4a5cf]" />
          </button>

          {/* Card */}
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="flex min-w-0 max-w-4xl flex-1 flex-col items-center rounded-3xl border border-transparent bg-white px-8 py-10 text-center shadow-lg dark:border-border dark:bg-card md:px-12 md:py-12"
            style={{
              boxShadow: "0 10px 40px rgba(0,0,0,0.08), 0 4px 12px rgba(0,0,0,0.05)",
            }}
          >
            {/* Avatar */}
            <div className="mb-6 flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-full bg-gray-50 dark:bg-zinc-800">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={t.avatar} alt="" className="h-full w-full object-cover" />
            </div>
            {/* Quote */}
            <p
              className="mb-6 max-w-xl text-center text-base leading-relaxed text-gray-800 dark:text-zinc-200 md:text-[1.0625rem]"
              style={{ lineHeight: 1.85 }}
            >
              &quot;{t.quote}&quot;
            </p>
            {/* Name */}
            <p className="mb-2 text-center text-xl font-bold text-[#873b6f] dark:text-[#d4a5cf] md:text-2xl">
              {t.name}
            </p>
            {/* Affiliation */}
            <p className="text-center text-sm text-gray-500 dark:text-zinc-400 md:text-base">{t.affiliation}</p>
          </motion.div>

          {/* Right arrow (visually left in RTL) */}
          <button
            type="button"
            onClick={goNext}
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#873b6f] bg-white transition-opacity hover:opacity-90 dark:border-[#d4a5cf] dark:bg-card"
            aria-label="التالي"
          >
            <ChevronLeft className="h-6 w-6 text-[#873b6f] dark:text-[#d4a5cf]" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
