"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Loader2 } from "lucide-react";

interface SignupButtonProps {
  isLoading?: boolean;
  disabled?: boolean;
}

export function SignupButton({
  isLoading = false,
  disabled = false,
}: SignupButtonProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 2 }}
    >
      <Button
        type="submit"
        disabled={disabled || isLoading}
        className="w-full h-12 bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b] text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50"
      >
        {isLoading ? (
          <>
            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
            جاري إنشاء الحساب...
          </>
        ) : (
          <>
            إنشاء الحساب
            <ArrowRight className="w-5 h-5 mr-2" />
          </>
        )}
      </Button>
    </motion.div>
  );
}
