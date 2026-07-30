"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { Instagram, Mail, Phone, MapPin } from "lucide-react";
import { FaWhatsapp, FaTelegram, FaTiktok } from "react-icons/fa6";

const FOOTER_BG = "#883b6f";
const FOOTER_TITLE = "#d4a574"; /* orange-brownish for column titles */
const FOOTER_PURPLE_ICON = "#883b6f"; /* purple for social icon symbols on white bg */

interface FooterProps {
  variant?: "default" | "luxury";
}

export default function Footer({ variant = "default" }: FooterProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const quickLinks = [
    { label: "الصفحة الرئيسية", href: "/" },
    { label: "من نحن", href: "/#features-section" },
    { label: "المواد", href: "/all-courses" },
    { label: "الضمان الذهبي", href: "/#guarantee-section" },
  ];

  const supportLinks = [
    { label: "الأسئلة الشائعة", href: "/#faq-section" },
    { label: "تواصل معنا", href: "#" },
    { label: "سياسة الخصوصية", href: "#" },
    { label: "الشروط والأحكام", href: "/terms-and-conditions" },
  ];

  return (
    <footer ref={ref} dir="rtl" className="mt-auto bg-background dark:bg-background">
      {/* Purple card — fully rounded on all 4 corners, inset on left/right */}
      <div className="mx-4 overflow-hidden rounded-3xl md:mx-8 lg:mx-12 xl:mx-16">
        <div
          className="px-6 pb-10 pt-10 md:px-10 lg:px-16"
          style={
            variant === "luxury"
              ? {
                  backgroundImage:
                    "linear-gradient(90deg, #4b154c 0%, #7a2056 45%, #a82f5e 100%)",
                }
              : { backgroundColor: FOOTER_BG }
          }
        >
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-8 text-right md:grid-cols-2 lg:grid-cols-4 lg:gap-10">
            {/* Column 1: منصة حسني + description + social */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="space-y-4"
            >
              <a href="/" className="inline-block">
                <img
                  src="/foot logo.png"
                  alt="منصة حسني"
                  className="h-16 w-auto object-contain md:h-20"
                />
              </a>
              <p className="max-w-xs text-sm leading-relaxed text-white">
                تجربة تعليمية مصممة بعناية، تمنحك وضوحًا في الفهم وثقة في الأداء.
              </p>
              <div className="flex gap-3">
                <a
                  href="https://www.instagram.com/husniacademy/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white transition-opacity hover:opacity-90"
                  aria-label="Instagram"
                >
                  <Instagram
                    className="h-4 w-4"
                    style={{ color: FOOTER_PURPLE_ICON }}
                  />
                </a>
                <a
                  href="https://wa.me/966503617817"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white transition-opacity hover:opacity-90"
                  aria-label="WhatsApp"
                >
                  <FaWhatsapp
                    className="h-4 w-4"
                    style={{ color: FOOTER_PURPLE_ICON }}
                  />
                </a>
                <a
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white transition-opacity hover:opacity-90"
                  aria-label="Telegram"
                >
                  <FaTelegram
                    className="h-4 w-4"
                    style={{ color: FOOTER_PURPLE_ICON }}
                  />
                </a>
                <a
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white transition-opacity hover:opacity-90"
                  aria-label="TikTok"
                >
                  <FaTiktok
                    className="h-4 w-4"
                    style={{ color: FOOTER_PURPLE_ICON }}
                  />
                </a>
              </div>
            </motion.div>

            {/* Column 2: روابط سريعة */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="space-y-3"
            >
              <h3
                className="text-base font-bold"
                style={{ color: FOOTER_TITLE }}
              >
                روابط سريعة
              </h3>
              <ul className="space-y-1.5">
                {quickLinks.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-sm text-white transition-opacity hover:opacity-90"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Column 3: الدعم الفني */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-3"
            >
              <h3
                className="text-base font-bold"
                style={{ color: FOOTER_TITLE }}
              >
                الدعم الفني
              </h3>
              <ul className="space-y-1.5">
                {supportLinks.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-sm text-white transition-opacity hover:opacity-90"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Column 4: تواصل معنا */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="space-y-3"
            >
              <h3
                className="text-base font-bold"
                style={{ color: FOOTER_TITLE }}
              >
                تواصل معنا
              </h3>
              <div className="flex flex-col gap-2">
                <a
                  href="https://wa.me/966503617817"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-white transition-opacity hover:opacity-90"
                >
                  <Phone className="h-4 w-4 shrink-0 text-white" />
                  <span dir="ltr">+966503617817</span>
                </a>
                <a
                  href="mailto:info@husniacademy.com"
                  className="flex items-center gap-2 text-sm text-white transition-opacity hover:opacity-90"
                >
                  <Mail className="h-4 w-4 shrink-0 text-white" />
                  <span>info@husniacademy.com</span>
                </a>
                <div className="flex items-center gap-2 text-sm text-white">
                  <MapPin className="h-4 w-4 shrink-0 text-white" />
                  <span>المملكة العربية السعودية</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
        </div>
      </div>
      {/* Purple card ends — white strip below is separate, full width */}

      {/* White strip: full-width, no rounding, below the card */}
      <div className="flex flex-col items-center justify-between gap-4 bg-white px-6 py-5 dark:bg-background md:flex-row md:px-12 lg:px-20">
        <div className="flex items-center gap-3">
          <div className="overflow-hidden rounded-md">
            <img
              src="/segl.png"
              alt="وزارة التجارة - 7053417262"
              className="block h-14 w-auto -my-2 object-cover md:h-16 md:-my-2.5"
            />
          </div>
          <p className="text-sm text-gray-700 dark:text-zinc-300">
            كل الحقوق محفوظة لي منصة حسني &nbsp;·&nbsp;
            <br className="md:hidden" />
            تم التطوير بواسطه{" "}
            <a
              href="https://gadaou.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#883b6f] hover:underline dark:text-[#d4a5cf]"
            >
              Gadaou.Ai
            </a>
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
          {[
            { src: "/footer/images.png", className: "h-6" },
            { src: "/footer/images (1).png", className: "h-6" },
            { src: "/footer/master.png", className: "h-6" },
            { src: "/footer/Mada_Logo.svg.webp", className: "h-6" },
            { src: "/footer/tamara.png", className: "h-4" },
            { src: "/footer/tabby.png", className: "h-6" },
          ].map(({ src, className }) => (
            <img
              key={src}
              src={src}
              alt=""
              className={`${className} w-auto object-contain`}
            />
          ))}
        </div>
      </div>
    </footer>
  );
}
