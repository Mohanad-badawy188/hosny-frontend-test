"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import {
  Instagram,
  Facebook,
  Linkedin,
  Mail,
  Phone,
} from "lucide-react";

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
    { label: "عن المنصة", href: "#" },
    { label: "المواد الدراسية", href: "/all-courses" },
    { label: "الأسعار والخطط", href: "#" },
    { label: "الضمان الذهبي", href: "#" },
  ];

  const supportLinks = [
    { label: "الأسئلة الشائعة", href: "#faq-section" },
    { label: "تواصل معنا", href: "#" },
    { label: "سياسة الخصوصية", href: "#" },
    { label: "الشروط والأحكام", href: "/terms-and-conditions" },
  ];

  return (
    <footer ref={ref} dir="rtl" className="mt-auto overflow-hidden px-0 py-0">
      {/* Single footer card: rounded on all four corners, inset from left/right like the image */}
      <div className="mx-4 overflow-hidden rounded-3xl md:mx-8 lg:mx-12 xl:mx-16">
        {/* Main purple section */}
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
                منصة حسني هي منصة تعليمية رقمية تهدف إلى تقديم تجربة تعليمية
                متكاملة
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
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white transition-opacity hover:opacity-90"
                  aria-label="Facebook"
                >
                  <Facebook
                    className="h-4 w-4"
                    style={{ color: FOOTER_PURPLE_ICON }}
                  />
                </a>
                <a
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white transition-opacity hover:opacity-90"
                  aria-label="LinkedIn"
                >
                  <Linkedin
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
                  href="tel:+966500000000"
                  className="flex items-center justify-end gap-2 text-sm text-white transition-opacity hover:opacity-90"
                >
                  <span>+966 500 000 000</span>
                  <Phone className="h-4 w-4 shrink-0 text-white" />
                </a>
                <a
                  href="mailto:info@hosny-platform.com"
                  className="flex items-center justify-end gap-2 text-sm text-white transition-opacity hover:opacity-90"
                >
                  <span>info@hosny-platform.com</span>
                  <Mail className="h-4 w-4 shrink-0 text-white" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

        {/* White bottom bar: same card, curved bottom from wrapper */}
        <div className="flex flex-col items-center justify-between gap-4 bg-white px-6 py-5 md:flex-row md:px-10 lg:px-12">
        <p className="text-center text-sm text-gray-700 md:text-right">
          كل الحقوق محفوظة لي منصة حسني
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
          <span className="text-xs font-medium uppercase tracking-wide text-gray-500">
            Apple Pay
          </span>
          <span className="text-xs font-semibold text-blue-600">VISA</span>
          <span className="text-xs font-medium text-gray-600">STC Pay</span>
          <a
            href="https://tabby.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center"
            aria-label="Tabby"
          >
            <img
              src="/tabby.svg"
              alt="Tabby"
              className="h-6 w-auto object-contain opacity-90"
            />
          </a>
          <span className="text-xs font-medium text-gray-600">Tamara</span>
          <span className="flex h-6 items-center gap-0.5">
            <span
              className="h-4 w-4 rounded-full border-2 border-red-500"
              style={{ borderColor: "#eb001b" }}
            />
            <span
              className="h-4 w-4 rounded-full border-2 border-orange-500 -mr-2"
              style={{ borderColor: "#f79e1b" }}
            />
            <span className="ml-1 text-xs font-medium text-gray-600">
              Mastercard
            </span>
          </span>
        </div>
        </div>
      </div>
    </footer>
  );
}
