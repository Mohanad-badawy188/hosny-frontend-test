"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const ORANGE = "#FF8C38";
const CARDS = ["/card1.svg", "/card2.svg", "/card3.svg"];
const ROTATE_INTERVAL_MS = 3000;

export default function SubjectsSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const router = useRouter();
  const [frontIndex, setFrontIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setFrontIndex((i) => (i + 1) % CARDS.length);
    }, ROTATE_INTERVAL_MS);
    return () => clearInterval(t);
  }, []);

  return (
    <section
      id="subjects-section"
      ref={ref}
      className="relative bg-white pt-0 pb-2 dark:bg-background md:pb-3"
      dir="rtl"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left column in RTL = text + button (appears on the right) */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-right"
          >
            <h2
              className="mb-4 text-3xl font-bold text-[#6f2c6f] dark:text-[#d4a5cf] md:text-4xl lg:text-[2.5rem]"
              style={{ lineHeight: 1.3 }}
            >
              الاختبارات
            </h2>
            <p
              className="mb-8 max-w-xl ml-auto text-base leading-relaxed text-black dark:text-zinc-200 md:text-[1.0625rem]"
              style={{ lineHeight: 1.85 }}
            >
              تُجرى اختبارات قصيرة وتفاعلية بعد كل درس ووحدة تعليمية عبر المنصة مباشرة، لضمان ترسيخ المفاهيم أولا بأول. صممت باحترافية لقياس الفهم بدقة وكشف أي فجوات مبكرًا، مع تحديث مستمر لمحتواها بما يواكب أحدث المتطلبات الأكاديمية، ويضمن استعدادًا متكاملا قبل أي اختبار رسمي.
            </p>
            <motion.button
              type="button"
              onClick={() => router.push("/signup")}
              className="rounded-full px-8 py-3.5 text-base font-semibold text-white shadow-lg transition-opacity hover:opacity-95"
              style={{ backgroundColor: ORANGE, borderRadius: "2rem" }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              انضم الآن
            </motion.button>
          </motion.div>

          {/* Right column in RTL = stacked card images only (card1, card2, card3.svg) */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative flex justify-center lg:justify-start"
          >
            <div className="relative h-[460px] w-full max-w-[560px] sm:h-[520px] lg:h-[560px] lg:max-w-[640px]">
              {/* Only the current card visible, no stack */}
              <motion.div
                key={frontIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={CARDS[frontIndex]}
                  alt=""
                  className="h-full w-full object-contain object-center"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
