"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Loader2 } from "lucide-react";
import Image from "next/image";
import { toast } from "react-toastify";
import { verifyPhone, resendSmsVerification } from "@/server-actions/auth";
import { logError } from "@/lib/error-logger";
import { formatPhoneNumberIntl } from "react-phone-number-input";

interface SmsVerificationProps {
  phoneNumber: string;
  userType: "student" | "teacher";
  onSuccess: () => void;
  onBack?: () => void;
}

export function SmsVerification({
  phoneNumber,
  userType,
  onSuccess,
  onBack,
}: SmsVerificationProps) {
  const [otp, setOtp] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [countdown, setCountdown] = useState(0);

  // Start countdown for resend button
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!otp.trim()) {
      toast.error("يرجى إدخال رمز التحقق");
      return;
    }

    setIsVerifying(true);

    try {
      const result = await verifyPhone({
        phoneNumber: `${phoneNumber}`,
        otp,
        userType,
      });

      if (result.success) {
        toast.success(result.message || "تم تأكيد رقم الهاتف بنجاح!");
        onSuccess();
      } else {
        toast.error(result.error || "رمز التحقق غير صحيح");
      }
    } catch (error: any) {
      // Log error for debugging
      logError(error, {
        context: "sms-verification",
        phoneNumber: phoneNumber.substring(0, 3) + "****", // Partially hide phone for security
        otp: otp.substring(0, 2) + "****", // Partially hide OTP for security
      });

      // Show user-friendly error message
      const errorMessage = error?.message || "حدث خطأ أثناء التحقق من الرمز";
      toast.error(errorMessage);
    } finally {
      setIsVerifying(false);
    }
  };

  const handleResendOtp = async () => {
    if (countdown > 0) return;

    setIsResending(true);

    try {
      const result = await resendSmsVerification(`${phoneNumber}`);

      if (result.success) {
        toast.success(result.message || "تم إرسال رمز التحقق مرة أخرى");
        setCountdown(120); // 2 minutes countdown
        setOtp(""); // Clear the OTP field
      } else {
        toast.error(result.error || "فشل في إرسال رمز التحقق");
      }
    } catch (error: any) {
      // Log error for debugging
      logError(error, {
        context: "resend-sms-otp",
        phoneNumber: phoneNumber.substring(0, 3) + "****", // Partially hide phone for security
      });

      // Show user-friendly error message
      const errorMessage = error?.message || "حدث خطأ أثناء إرسال رمز التحقق";
      toast.error(errorMessage);
    } finally {
      setIsResending(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="w-full max-w-md"
    >
      <Card className="shadow-2xl border-0 bg-white/80 backdrop-blur-sm">
        <CardHeader className="text-center pb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-center mb-6"
          >
            <Image
              src="/13-02.png"
              alt="Logo"
              width={160}
              height={160}
              className="object-contain"
            />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-3xl font-bold bg-gradient-to-r from-[#c44c6b] to-[#ad445f] bg-clip-text text-transparent"
          >
            تأكيد رقم الهاتف
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-gray-600 mt-2"
          >
            أدخل رمز التحقق المرسل إلى رقم هاتفك
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-sm text-gray-500 mt-2"
          >
            تم إرسال الرمز إلى:{" "}
            <span className="font-semibold">
              {formatPhoneNumberIntl(`+${phoneNumber}`)}
            </span>
          </motion.p>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleVerifyOtp} className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
            >
              <label className="block text-sm font-medium text-gray-700 mb-2">
                رمز التحقق من الرسائل النصية
              </label>
              <Input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="h-12 border-gray-200 focus:border-[#c44c6b] focus:ring-[#c44c6b] text-center text-lg tracking-widest"
                placeholder="أدخل رمز التحقق"
                maxLength={6}
                required
                disabled={isVerifying}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.2 }}
            >
              <Button
                type="submit"
                disabled={isVerifying || !otp.trim()}
                className="w-full h-12 bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b] text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50"
              >
                {isVerifying ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    جاري التحقق...
                  </>
                ) : (
                  <>
                    تأكيد رمز الهاتف
                    <ArrowRight className="w-5 h-5 mr-2" />
                  </>
                )}
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.4 }}
              className="text-center"
            >
              <Button
                type="button"
                variant="ghost"
                onClick={handleResendOtp}
                disabled={countdown > 0 || isResending}
                className="text-[#c44c6b] hover:text-[#ad445f]"
              >
                {isResending ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    جاري الإرسال...
                  </>
                ) : countdown > 0 ? (
                  `إعادة إرسال رسالة نصية خلال ${Math.floor(countdown / 60)}:${(
                    countdown % 60
                  )
                    .toString()
                    .padStart(2, "0")}`
                ) : (
                  "إعادة إرسال الرسالة النصية"
                )}
              </Button>
            </motion.div>

            {onBack && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 1.6 }}
                className="text-center"
              >
                <Button
                  type="button"
                  variant="ghost"
                  onClick={onBack}
                  className="text-gray-600 hover:text-gray-700"
                >
                  العودة
                </Button>
              </motion.div>
            )}
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
}
