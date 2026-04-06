"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { BookOpen, ArrowLeft, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";

export default function EmptyEnrolledCourses() {
  const router = useRouter();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="flex flex-col items-center justify-center min-h-[300px] text-center px-4 py-8"
    >
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-32 h-32 bg-gradient-to-br from-purple-200/30 to-pink-200/30 rounded-full blur-xl dark:from-purple-900/20 dark:to-pink-900/20"></div>
        <div className="absolute bottom-20 left-20 w-24 h-24 bg-gradient-to-br from-blue-200/30 to-purple-200/30 rounded-full blur-xl dark:from-blue-900/20 dark:to-purple-900/20"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-gradient-to-br from-pink-200/20 to-purple-200/20 rounded-full blur-2xl dark:from-pink-900/15 dark:to-purple-900/15"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-md mx-auto">
        {/* Icon with Animation */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.6, type: "spring", stiffness: 200 }}
          className="relative mb-4"
        >
          <div className="w-16 h-16 mx-auto to-pink-100 rounded-full flex items-center justify-center">
            <BookOpen className="w-8 h-8" style={{ color: '#873b6f' }} />
          </div>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -top-2 -right-2"
          >
            <Sparkles className="w-5 h-5" style={{ color: '#873b6f' }} />
          </motion.div>
        </motion.div>

        {/* Title */}
        <motion.h3
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="text-2xl font-bold mb-6"
          style={{ color: '#873b6f' }}
        >
          لا توجد دورات مسجلة
        </motion.h3>

        {/* Call to Action Button */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
        >
          <Button
            onClick={() => router.push("/all-courses")}
            className="text-white px-6 py-3 text-base font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            style={{ backgroundColor: '#873b6f' }}
            size="lg"
          >
            <ArrowLeft className="w-4 h-4 ml-2" />
            تصفح جميع الدورات
          </Button>
        </motion.div>

        {/* Additional Info */}
        {/* <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="mt-8 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-100"
        >
          <p className="text-sm text-gray-600">
            💡 نصيحة: يمكنك تصفح دوراتنا المجانية والمدفوعة واختيار ما يناسب
            اهتماماتك
          </p>
        </motion.div> */}
      </div>
    </motion.div>
  );
}
