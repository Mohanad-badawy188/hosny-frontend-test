import type React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Eye, EyeOff, Mail, Lock, ArrowRight, Loader2 } from "lucide-react";
import Link from "next/link";

interface MainLoginFormProps {
  formData: {
    email: string;
    password: string;
  };
  showPassword: boolean;
  setFormData: (data: { email: string; password: string }) => void;
  setShowPassword: (show: boolean) => void;
  onSubmit: (e: React.FormEvent) => void;
  onForgotPassword: () => void;
  isLoading: boolean;
}

export default function MainLoginForm({
  formData,
  showPassword,
  setFormData,
  setShowPassword,
  onSubmit,
  onForgotPassword,
  isLoading,
}: MainLoginFormProps) {
  return (
    <form onSubmit={onSubmit} className="space-y-6" dir="rtl">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
      >
        <label className="block text-sm font-medium text-gray-700 mb-2">
          البريد الإلكتروني
        </label>
        <div className="relative">
          <Mail className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <Input
            type="email"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            className="pr-10 h-12 border-gray-200 focus:border-pink-500 focus:ring-pink-500"
            placeholder="أدخل بريدك الإلكتروني"
            required
          />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 1 }}
      >
        <label className="block text-sm font-medium text-gray-700 mb-2">
          كلمة المرور
        </label>
        <div className="relative">
          <Lock className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <Input
            type={showPassword ? "text" : "password"}
            value={formData.password}
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
            className="pr-10 pl-10 h-12 border-gray-200 focus:border-pink-500 focus:ring-pink-500"
            placeholder="أدخل كلمة المرور"
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            {showPassword ? (
              <EyeOff className="w-5 h-5" />
            ) : (
              <Eye className="w-5 h-5" />
            )}
          </button>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.2 }}
        className="flex items-center justify-between"
      >
        <label className="flex items-center">
          <input
            type="checkbox"
            className="rounded border-gray-300 text-pink-600 focus:ring-pink-500"
          />
          <span className="mr-2 text-sm text-gray-600">تذكرني</span>
        </label>
        <button
          type="button"
          onClick={onForgotPassword}
          className="text-sm text-pink-600 hover:text-pink-700 bg-transparent border-0 p-0 m-0"
        >
          نسيت كلمة المرور؟
        </button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.4 }}
      >
        <Button
          type="submit"
          disabled={isLoading}
          className="w-full h-12 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              جاري تسجيل الدخول...
            </>
          ) : (
            <>
              تسجيل الدخول
              <ArrowRight className="w-5 h-5 mr-2" />
            </>
          )}
        </Button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.6 }}
        className="mt-8 text-center"
      >
        <p className="text-gray-600">
          ليس لديك حساب؟{" "}
          <Link
            href="/signup"
            className="text-pink-600 hover:text-pink-700 font-semibold"
          >
            إنشاء حساب جديد
          </Link>
        </p>
      </motion.div>
    </form>
  );
}
