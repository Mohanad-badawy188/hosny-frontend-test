"use client";

import { motion } from "framer-motion";
import Link from "next/link";

interface TermsCheckboxProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}

export function TermsCheckbox({
  checked,
  onCheckedChange,
}: TermsCheckboxProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 1.8 }}
    >
      <label className="flex items-center">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onCheckedChange(e.target.checked)}
          className="rounded border-gray-300 text-pink-600 focus:ring-pink-500"
          required
        />
        <span className="mr-2 text-sm text-gray-600">
          أوافق على{" "}
          <Link href="/terms-and-conditions" className="text-pink-600 hover:text-pink-700">
            الشروط والأحكام
          </Link>
        </span>
      </label>
    </motion.div>
  );
}
