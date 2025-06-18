import type React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail } from "lucide-react";

interface ForgotPasswordFormProps {
  resetEmail: string;
  setResetEmail: (email: string) => void;
  onSendOtp: (e: React.FormEvent) => void;
  onBackToLogin: () => void;
}

export default function ForgotPasswordForm({
  resetEmail,
  setResetEmail,
  onSendOtp,
  onBackToLogin,
}: ForgotPasswordFormProps) {
  return (
    <form onSubmit={onSendOtp} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          البريد الإلكتروني
        </label>
        <div className="relative">
          <Mail className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <Input
            type="email"
            value={resetEmail}
            onChange={(e) => setResetEmail(e.target.value)}
            className="pr-10 h-12 border-gray-200 focus:border-pink-500 focus:ring-pink-500"
            placeholder="أدخل بريدك الإلكتروني"
            required
          />
        </div>
      </div>
      <Button
        type="submit"
        className="w-full h-12 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold"
      >
        إرسال رمز التحقق
      </Button>
      <Button
        type="button"
        variant="ghost"
        className="w-full"
        onClick={onBackToLogin}
      >
        العودة لتسجيل الدخول
      </Button>
    </form>
  );
}
