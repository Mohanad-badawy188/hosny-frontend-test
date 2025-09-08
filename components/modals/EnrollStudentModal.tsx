"use client";

import { useState } from "react";
import { Loader2, Mail, UserPlus } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { toast } from "react-toastify";

interface EnrollStudentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onEnroll: (email: string) => Promise<void>;
  isEnrolling?: boolean;
}

export default function EnrollStudentModal({
  isOpen,
  onClose,
  onEnroll,
  isEnrolling = false,
}: EnrollStudentModalProps) {
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [error, setError] = useState("");

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Reset error
    setEmailError("");
    setError("");

    // Validate email
    if (!email.trim()) {
      setEmailError("البريد الإلكتروني مطلوب");
      return;
    }

    if (!validateEmail(email)) {
      setEmailError("يرجى إدخال بريد إلكتروني صحيح");
      return;
    }

    try {
      await onEnroll(email);
      setEmail("");
      onClose();
    } catch (error: any) {
      console.error("Error enrolling student:", error);
      toast.error(error?.message ?? "حدث خطأ أثناء تسجيل الطالب");
      setError(error?.message ?? "حدث خطأ أثناء تسجيل الطالب");
    }
  };

  const handleClose = () => {
    setEmail("");
    setEmailError("");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full" dir="rtl">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-[#c44c6b]/10 rounded-lg">
            <UserPlus className="w-6 h-6 text-[#c44c6b]" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">تسجيل طالب جديد</h3>
        </div>

        <p className="text-gray-600 mb-6">
          أدخل البريد الإلكتروني للطالب لتسجيله في هذه الدورة
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label
              htmlFor="email"
              className="text-sm font-medium text-gray-700"
            >
              البريد الإلكتروني
            </Label>
            <div className="relative mt-1">
              <Mail className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student@example.com"
                className={`pr-10 ${
                  emailError ? "border-red-500 focus:border-red-500" : ""
                }`}
                disabled={isEnrolling}
              />
            </div>
            {emailError && (
              <p className="mt-1 text-sm text-red-600">{emailError}</p>
            )}
            {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
          </div>

          <div className="flex items-center space-x-3 space-x-reverse pt-4">
            <Button
              type="submit"
              className="bg-[#c44c6b] hover:bg-[#ad445f] text-white flex-1"
              disabled={isEnrolling}
            >
              {isEnrolling ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin ml-2" />
                  جاري التسجيل...
                </>
              ) : (
                <>
                  <UserPlus className="w-4 h-4 ml-2" />
                  تسجيل الطالب
                </>
              )}
            </Button>
            <Button
              type="button"
              onClick={handleClose}
              variant="outline"
              disabled={isEnrolling}
              className="flex-1"
            >
              إلغاء
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
