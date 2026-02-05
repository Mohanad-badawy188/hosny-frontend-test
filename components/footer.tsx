"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  MessageCircle,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  Mail,
  Phone,
  MapPin,
  Heart,
} from "lucide-react";

interface FooterProps {
  variant?: "default" | "luxury";
}

export default function Footer({ variant = "default" }: FooterProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const socialLinks = [
    {
      icon: MessageCircle,
      href: "https://wa.me/966503617817",
      color: "hover:text-green-600",
    },
    { icon: Twitter, href: "#", color: "hover:text-sky-500" },
    {
      icon: Instagram,
      href: "https://www.instagram.com/husniacademy/",
      color: "hover:text-pink-600",
    },
    { icon: Linkedin, href: "#", color: "hover:text-blue-700" },
    {
      icon: Youtube,
      href: "https://www.youtube.com/@Husniacademy",
      color: "hover:text-red-600",
    },
  ];

  const footerBackgroundStyle =
    variant === "luxury"
      ? {
          backgroundImage:
            "linear-gradient(90deg, #4b154c 0%, #7a2056 45%, #a82f5e 100%)",
        }
      : { backgroundColor: "#873b6f" };

  const footerLinks = [
    {
      title: "الموارد",
      links: [
        "المدونة",
        "الأسئلة الشائعة",
        "سياسة الخصوصية",
        "الشروط والأحكام",
      ],
    },
  ];

  return (
    <footer
      ref={ref}
      className="text-white relative overflow-hidden mt-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
      style={footerBackgroundStyle}
    >
      <div className="container mx-auto px-4 pt-0 pb-4 relative z-10 overflow-hidden">
        <div className="grid grid-cols-3 lg:grid-cols-4 gap-4 items-start overflow-hidden">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="col-span-3 lg:col-span-2 -mt-8"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center -mb-4"
            >
              <div className="w-32 h-32 flex items-center justify-center overflow-hidden">
                <img
                  src="/foot logo.png"
                  alt="Logo"
                  className="w-full h-full object-contain"
                />
              </div>
            </motion.div>

            <p className="text-white leading-relaxed mb-0 text-sm font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>
              منصة تعليمية رائدة تهدف إلى تطوير مهارات الطلاب وتمكينهم من تحقيق
              أهدافهم الأكاديمية والمهنية
            </p>

            {/* Contact Info */}
            <div className="space-y-0.5">
              <motion.div
                whileHover={{ x: 5 }}
                className="flex items-center space-x-3 text-white transition-colors cursor-pointer"
              >
                <Mail className="w-5 h-5 text-white" />
                <span className="font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>info@husniacademy.com</span>
              </motion.div>
              <motion.div
                whileHover={{ x: 5 }}
                className="flex items-center space-x-3 text-white transition-colors cursor-pointer"
              >
                <Phone className="w-5 h-5 text-white" />
                <span className="font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>+966503617817</span>
              </motion.div>
              <motion.div
                whileHover={{ x: 5 }}
                className="flex items-center space-x-3 text-white transition-colors cursor-pointer"
              >
                <MapPin className="w-5 h-5 text-white" />
                <span className="font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>الرياض، المملكة العربية السعودية</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Footer Links */}
          {footerLinks.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: (index + 1) * 0.2 }}
              className="md:pt-16 text-right ml-auto lg:col-span-2"
            >
              <h3 className="text-lg font-bold mb-2 text-white">
                {section.title}
              </h3>
              <ul className="space-y-0.5">
                {section.links.map((link, linkIndex) => (
                  <motion.li
                    key={link}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{
                      duration: 0.6,
                      delay: (index + 1) * 0.2 + linkIndex * 0.1,
                    }}
                  >
                    <motion.a
                      href={
                        link === "الشروط والأحكام"
                          ? "/terms-and-conditions"
                          : "#"
                      }
                      whileHover={{ x: 5 }}
                      className="text-white transition-all duration-300 cursor-pointer font-medium"
                      style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}
                    >
                      {link}
                    </motion.a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Social Links & Copyright */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="border-t border-white/30 pt-2 mt-2"
        >
          <div className="flex flex-col md:flex-row justify-between items-center">
            {/* Social Links */}
            <div className="flex items-center gap-4 mb-4 md:mb-0">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  initial={{ scale: 0, rotate: -180 }}
                  animate={isInView ? { scale: 1, rotate: 0 } : {}}
                  transition={{ duration: 0.6, delay: 1.2 + index * 0.1 }}
                  whileHover={{
                    scale: 1.2,
                    rotate: 360,
                  }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white transition-all duration-300 hover:bg-white/30"
                >
                  <social.icon className="w-5 h-5 text-white" />
                </motion.a>
              ))}
            </div>

            {/* Copyright */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-white text-center md:text-right"
            >
              <a
                href="https://gadaou.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white transition-colors duration-300"
              >
                Developed By Gadaou.AI
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>

    </footer>
  );
}
//gadaouuuu