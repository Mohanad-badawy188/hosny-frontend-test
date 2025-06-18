import type React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface ResetPasswordFormProps {
  newPassword: string;
  confirmPassword: string;
  setNewPassword: (password: string) => void;
  setConfirmPassword: (password: string) => void;
  onResetPassword: (e: React.FormEvent) => void;
}

export default function ResetPasswordForm({
  newPassword,
  confirmPassword,
  setNewPassword,
  setConfirmPassword,
  onResetPassword,
}: ResetPasswordFormProps) {
  return (
    <form onSubmit={onResetPassword} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          كلمة المرور الجديدة
        </label>
        <Input
          type="password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          className="h-12 border-gray-200 focus:border-pink-500 focus:ring-pink-500"
          placeholder="أدخل كلمة المرور الجديدة"
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          تأكيد كلمة المرور
        </label>
        <Input
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="h-12 border-gray-200 focus:border-pink-500 focus:ring-pink-500"
          placeholder="أعد إدخال كلمة المرور"
          required
        />
      </div>
      <Button
        type="submit"
        className="w-full h-12 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold"
      >
        تغيير كلمة المرور وتسجيل الدخول
      </Button>
    </form>
  );
}
