"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Plus } from "lucide-react";

interface AddCourseCardProps {
  onClick: () => void;
}

export default function AddCourseCard({ onClick }: AddCourseCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.8 }}
      whileHover={{ scale: 1.02 }}
      onClick={onClick}
      className="cursor-pointer"
    >
      <Card className="border-2 border-dashed border-gray-300 hover:border-pink-500 transition-all duration-300 h-full flex items-center justify-center min-h-[400px]">
        <CardContent className="text-center p-6">
          <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Plus className="w-8 h-8 text-white" />
          </div>
          <h4 className="text-xl font-bold text-gray-800 mb-2">
            إنشاء دورة جديدة
          </h4>
          <p className="text-gray-600">
            ابدأ في إنشاء دورة تدريبية جديدة وشارك معرفتك
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
}
