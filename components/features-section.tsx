"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useRouter } from "next/navigation";

export default function FeaturesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const router = useRouter();

  return (
    <section
      id="features-section"
      ref={ref}
      className="bg-white py-6 dark:bg-background md:py-8"
      dir="rtl"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Right column in RTL: fosol.svg */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="relative flex justify-center lg:justify-end"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/fosol.svg"
              alt=""
              className="w-full max-w-sm object-contain object-center lg:max-w-md"
            />
          </motion.div>

          {/* Left column in RTL: الفترة التجريبية — title + paragraph + button */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-right"
          >
            <h2
              className="mb-6 text-3xl font-bold text-[#6F3F6F] dark:text-[#d4a5cf] md:text-4xl lg:text-[2.5rem]"
              style={{ lineHeight: 1.3 }}
            >
              الفترة التجريبية
            </h2>
            <p
              className="mb-8 max-w-xl ml-auto text-[1.0625rem] leading-relaxed text-black dark:text-zinc-200 md:text-[1.125rem]"
              style={{ lineHeight: 1.85 }}
            >
              تمنحك التجربة المجانية فرصة الاطلاع على جزء من محتوى المادة. وقد يشمل ذلك دروسًا مختارة والوصول حتى أول كويز، وفقًا لطبيعة كل مادة. صممت هذه المرحلة لتمنحك تصورًا واضحًا عن أسلوب الشرح وجودة المحتوى قبل اتخاذ قرار الاشتراك
            </p>
            <motion.button
              type="button"
              onClick={() => router.push("/signup")}
              className="rounded-full px-8 py-3.5 text-[1.0625rem] font-semibold text-white shadow-lg transition-opacity hover:opacity-95 md:text-[1.125rem]"
              style={{ backgroundColor: "#f9a249", borderRadius: "2rem" }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              ابدا الأن الفترة التجريبية
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
