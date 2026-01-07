"use client";

import { motion } from "framer-motion";
import { CardHeader } from "@/components/ui/card";
import Image from "next/image";

export function SignupHeader() {
  return (
    <CardHeader className="text-center pb-8">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="flex justify-center mb-6"
      >
        <Image
          src="/logo new 2.png"
          alt="Logo"
          width={160}
          height={160}
          className="object-contain"
        />
      </motion.div>
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="text-3xl font-bold bg-gradient-to-r from-[#873b6f] to-[#7a3563] bg-clip-text text-transparent"
      >
        إنشاء حساب جديد
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="text-gray-600 mt-2"
      >
        انضم إلى منصة حسني التعليمية وابدأ رحلتك
      </motion.p>
    </CardHeader>
  );
}
