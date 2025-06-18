import type React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface OtpVerificationFormProps {
  otp: string;
  setOtp: (otp: string) => void;
  onOtpSubmit: (e: React.FormEvent) => void;
  onResendOtp: () => void;
}

export default function OtpVerificationForm({
  otp,
  setOtp,
  onOtpSubmit,
  onResendOtp,
}: OtpVerificationFormProps) {
  return (
    <form onSubmit={onOtpSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          رمز التحقق
        </label>
        <Input
          type="text"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          className="h-12 border-gray-200 focus:border-pink-500 focus:ring-pink-500"
          placeholder="أدخل رمز التحقق"
          required
        />
      </div>
      <Button
        type="submit"
        className="w-full h-12 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold"
      >
        تأكيد
      </Button>
      <Button
        type="button"
        variant="ghost"
        className="w-full"
        onClick={onResendOtp}
      >
        إعادة إرسال الرمز
      </Button>
    </form>
  );
}
