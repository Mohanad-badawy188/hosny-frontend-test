"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Loader2 } from "lucide-react";
import Image from "next/image";
import { toast } from "react-toastify";
import { loginVerify, loginRequest } from "@/server-actions/auth";
import { logError } from "@/lib/error-logger";
import { useRouter, useSearchParams } from "next/navigation";
import { maybeBuildCrossAppHandoffUrl } from "@/lib/cross-app-handoff";
import { isExternalReturnTo, safeReturnTo } from "@/lib/return-to";
import { SpamFolderTip } from "../spam-folder-tip";

interface LoginOtpVerificationProps {
  email: string;
  title?: string;
  subtitle?: string;
  onSuccess?: () => void;
  onBack?: () => void;
}

export function LoginOtpVerification({
  email,
  title = "تسجيل الدخول",
  subtitle = "أدخل رمز التحقق المرسل إلى بريدك الإلكتروني",
  onSuccess,
  onBack,
}: LoginOtpVerificationProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [otp, setOtp] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [countdown, setCountdown] = useState(0);

  // Start countdown when component mounts (when user clicks next from email page)
  useEffect(() => {
    setCountdown(120); // Start with 120 seconds (2 minutes) countdown
  }, []);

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
      const result = await loginVerify({
        email,
        otp,
      });

      if (result.success) {
        // Log success in development
        if (process.env.NODE_ENV === "development") {
          console.log("Login successful:", result.data);
        }

        toast.success("تم تسجيل الدخول بنجاح");

        // Return the user to wherever they came from, e.g. the quiz app.
        const returnTo = safeReturnTo(searchParams.get("returnTo"));
        if (returnTo) {
          if (isExternalReturnTo(returnTo)) {
            // TEMPORARY — remove in production once COOKIE_DOMAIN shares the
            // session across a real parent domain. See lib/cross-app-handoff.ts.
            const handoffUrl = maybeBuildCrossAppHandoffUrl(returnTo, {
              accessToken: result.data?.access_token ?? "",
              refreshToken: result.refreshToken,
              user: result.data?.user,
            });
            window.location.assign(handoffUrl || returnTo);
          } else {
            router.push(returnTo);
          }
        } else {
          // Navigate based on user role
          const userRole = result.data?.user?.role;
          if (userRole === "TEACHER") {
            router.push("/teacher/dashboard");
          } else if (userRole === "STUDENT") {
            router.push("/student/dashboard");
          } else {
            // Fallback for other roles or default
            router.push("/admin/dashboard");
          }
        }

        if (onSuccess) {
          onSuccess();
        }
      } else {
        // Handle server-side error response
        toast.error(result.error || "رمز التحقق غير صحيح");
      }
    } catch (error: any) {
      // Log error for debugging
      logError(error, {
        context: "login-otp-verification",
        email,
        otp: otp.substring(0, 2) + "****", // Partially hide OTP for security
      });

      // Show user-friendly error message
      const trimmedErrorMessage = error?.message?.trim();
      const errorMessage =
        trimmedErrorMessage === "Invalid OTP"
          ? "رمز التحقق غير صحيح"
          : trimmedErrorMessage
            ? trimmedErrorMessage
            : "خطأ في التحقق من رمز التحقق";

      toast.error(errorMessage);
    } finally {
      setIsVerifying(false);
    }
  };

  const handleResendOtp = async () => {
    if (countdown > 0) return;

    setIsResending(true);

    try {
      const result = await loginRequest({ email });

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
        context: "resend-login-otp",
        email,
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
      <Card className="shadow-2xl border-0 bg-white/80 backdrop-blur-sm dark:border dark:border-border dark:bg-card/95">
        <CardHeader className="text-center pb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-center mb-6"
          >
            <Image
              src="/logo new 2.png"
              alt="Logo"
              width={160}
              height={160}
              className="object-contain"
              priority
              loading="eager"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex justify-center mb-6"
          >
            <div className="w-24 h-24 rounded-full overflow-hidden">
              <Image
                src="/login/pass.png"
                alt="Status"
                width={96}
                height={96}
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-3xl font-bold"
            style={{ color: "#873b6f" }}
          >
            {title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-gray-600 mt-2 dark:text-white"
          >
            {subtitle}
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-sm text-gray-500 mt-2 dark:text-white"
          >
            <span className="font-semibold">{email}</span>
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="mt-4 flex justify-center"
          >
            <SpamFolderTip />
          </motion.div>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleVerifyOtp} className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
            >
              <label className="block text-sm font-medium text-gray-700 mb-2 dark:text-white">
                رمز التحقق
              </label>
              <Input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="h-12 border-gray-200 text-center text-lg tracking-widest focus:border-[#873b6f] focus:ring-[#873b6f] dark:border-zinc-600 dark:bg-transparent dark:text-white dark:placeholder:text-zinc-400"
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
                className="w-full h-12 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50"
                style={{ backgroundColor: "#873b6f" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#6d2f5a";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "#873b6f";
                }}
              >
                {isVerifying ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    جاري التحقق...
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
                className={`transition-opacity duration-300 ${
                  countdown > 0 ? "opacity-50 cursor-not-allowed" : ""
                }`}
                style={{ color: "#873b6f" }}
                onMouseEnter={(e) => {
                  if (countdown === 0) {
                    e.currentTarget.style.color = "#6d2f5a";
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "#873b6f";
                }}
              >
                {isResending ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    جاري الإرسال...
                  </>
                ) : countdown > 0 ? (
                  `إعادة الإرسال خلال ${Math.floor(countdown / 60)}:${(
                    countdown % 60
                  )
                    .toString()
                    .padStart(2, "0")}`
                ) : (
                  "إعادة إرسال الرمز"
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
                  className="text-gray-600 hover:text-gray-700 dark:text-white dark:hover:text-zinc-200"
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
