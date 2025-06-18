"use client";

import { motion } from "framer-motion";

interface UserTypeSelectorProps {
  userType: "student" | "teacher";
  onUserTypeChange: (userType: "student" | "teacher") => void;
}

export function UserTypeSelector({
  userType,
  onUserTypeChange,
}: UserTypeSelectorProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.8 }}
    >
      <label className="block text-sm font-medium text-gray-700 mb-2">
        نوع الحساب
      </label>
      <div className="grid grid-cols-2 gap-4">
        <button
          type="button"
          onClick={() => onUserTypeChange("student")}
          className={`p-3 rounded-lg border-2 transition-all duration-300 ${
            userType === "student"
              ? "border-pink-500 bg-pink-50 text-pink-700"
              : "border-gray-200 hover:border-gray-300"
          }`}
        >
          طالب
        </button>
        <button
          type="button"
          onClick={() => onUserTypeChange("teacher")}
          className={`p-3 rounded-lg border-2 transition-all duration-300 ${
            userType === "teacher"
              ? "border-pink-500 bg-pink-50 text-pink-700"
              : "border-gray-200 hover:border-gray-300"
          }`}
        >
          مدرس
        </button>
      </div>
    </motion.div>
  );
}
