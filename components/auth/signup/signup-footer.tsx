"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export function SignupFooter() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 2.2 }}
      className="mt-8 text-center"
    >
      <p className="text-gray-600">
        لديك حساب بالفعل؟{" "}
        <Link
          href="/login"
          className="text-pink-600 hover:text-pink-700 font-semibold"
        >
          تسجيل الدخول
        </Link>
      </p>
      
      {/* Developed By Gadaou.AI */}
      <div className="mt-4">
        <a
          href="https://gadaou.ai"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-400 hover:text-pink-500 transition-colors duration-300 text-sm"
        >
          Developed By Gadaou.AI
        </a>
      </div>
    </motion.div>
  );
}
