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

export default function Footer() {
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
      className="bg-gray-900 text-white relative overflow-hidden mt-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23ffffff' fillOpacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="container mx-auto px-4 -mt-4 pb-2 relative z-10 overflow-hidden">
        <div className="grid grid-cols-3 lg:grid-cols-4 -gap-2 lg:gap-4 items-start overflow-hidden">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="col-span-3 lg:col-span-2"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center mb-0"
            >
              <div className="w-32 h-32 flex items-center justify-center overflow-hidden">
                <img
                  src="/13-02.png"
                  alt="Logo"
                  className="w-full h-full object-contain"
                />
              </div>
            </motion.div>

            <p className="text-gray-400 leading-relaxed mb-2">
              منصة تعليمية رائدة تهدف إلى تطوير مهارات الطلاب وتمكينهم من تحقيق
              أهدافهم الأكاديمية والمهنية
            </p>

            {/* Contact Info */}
            <div className="space-y-0.5">
              <motion.div
                whileHover={{ x: 5 }}
                className="flex items-center space-x-3 text-gray-400 hover:text-white transition-colors cursor-pointer"
              >
                <Mail className="w-5 h-5" />
                <span>info@husniacademy.com</span>
              </motion.div>
              <motion.div
                whileHover={{ x: 5 }}
                className="flex items-center space-x-3 text-gray-400 hover:text-white transition-colors cursor-pointer"
              >
                <Phone className="w-5 h-5" />
                <span>+966503617817</span>
              </motion.div>
              <motion.div
                whileHover={{ x: 5 }}
                className="flex items-center space-x-3 text-gray-400 hover:text-white transition-colors cursor-pointer"
              >
                <MapPin className="w-5 h-5" />
                <span>الرياض، المملكة العربية السعودية</span>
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
              <h3 className="text-xl font-bold mb-2 text-white">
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
                      whileHover={{ x: 5, color: "#ec4899" }}
                      className="text-gray-400 hover:text-pink-500 transition-all duration-300 cursor-pointer"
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
          className="border-t border-gray-800 pt-3 mt-3"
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
                    boxShadow: "0 0 20px rgba(236, 72, 153, 0.5)",
                  }}
                  whileTap={{ scale: 0.9 }}
                  className={`w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 ${social.color} transition-all duration-300 hover:bg-gray-700`}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>

            {/* Copyright */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-gray-400 text-center md:text-right"
            >
              <a
                href="https://gadaou.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-pink-500 transition-colors duration-300"
              >
                Developed By Gadaou.AI
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Floating Elements */}
      <motion.img
        src="/float.png"
        alt="float"
        className="absolute top-20 right-20 w-20 opacity-20 pointer-events-none select-none"
        animate={{
          y: [-10, 10, -10],
          x: [-5, 5, -5],
          rotate: [0, 8, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.img
        src="/float.png"
        alt="float"
        className="absolute bottom-20 left-20 w-16 opacity-15 pointer-events-none select-none"
        animate={{
          y: [8, -8, 8],
          x: [4, -4, 4],
          rotate: [0, -6, 0],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      />
    </footer>
  );
}
//gadaouuuu