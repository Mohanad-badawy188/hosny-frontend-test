"use client";

import type React from "react";

import { motion } from "framer-motion";
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import BackgroundAnimations from "./background-animations";
import LoginCardHeader from "./card-header";
import { LoginOtpVerification } from "./login-otp-verification";
import { LoginVerificationManager } from "./login-verification-manager";
import { loginRequest } from "@/server-actions/auth";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [showOtpVerification, setShowOtpVerification] = useState(false);
  const [showVerification, setShowVerification] = useState(false);
  const [verificationData, setVerificationData] = useState<{
    email: string;
    phoneNumber: string;
    userType: "student" | "teacher";
    verificationType: "email" | "sms" | "both";
  } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim()) {
      toast.error("يرجى إدخال البريد الإلكتروني");
      return;
    }

    setIsLoading(true);
    try {
      const result = await loginRequest({ email });

      // Check if account needs verification
      if (
        result.error ===
        "حسابك غير مفعل بعد. يرجى انتظار تحقق البريد الإلكتروني."
      ) {
        // Account needs email verification (and possibly phone too)
        if (result.user) {
          const needsEmail = !result.user.isEmailVerified;
          const needsPhone = !result.user.isPhoneVerified;

          // Since phone verification is commented out, always use email verification
          let verificationType: "email" | "sms" | "both";
          // if (needsEmail && needsPhone) {
          //   verificationType = "both";
          // } else if (needsEmail) {
          //   verificationType = "email";
          // } else {
          //   verificationType = "sms";
          // }

          // Always use email verification regardless of what's needed
          verificationType = "email";

          console.log("Setting verification data:", {
            email: result.user.email,
            phoneNumber: result.user.phoneNumber,
            userType: result.user.role === "STUDENT" ? "student" : "teacher",
            verificationType,
            isEmailVerified: result.user.isEmailVerified,
            isPhoneVerified: result.user.isPhoneVerified,
          });

          setVerificationData({
            email: result.user.email,
            phoneNumber: result.user.phoneNumber || "",
            userType: result.user.role === "STUDENT" ? "student" : "teacher",
            verificationType,
          });
          setShowVerification(true);
        } else {
          toast.error("حدث خطأ في الحصول على معلومات الحساب");
        }
        return;
        // Commented out phone verification handling - now handled as email verification
        // } else if (
        //   result.error === "حسابك غير مفعل بعد. يرجى انتظار تحقق الهاتف."
        // ) {
        //   // Account needs phone verification only
        //   if (result.user) {
        //     setVerificationData({
        //       email: result.user.email,
        //       phoneNumber: result.user.phoneNumber || "",
        //       userType: result.user.role === "STUDENT" ? "student" : "teacher",
        //       verificationType: "sms",
        //     });
        //     setShowVerification(true);
        //   } else {
        //     toast.error("حدث خطأ في الحصول على معلومات الحساب");
        //   }
        //   return;
      } else if (
        result.error === "حسابك غير مفعل بعد. يرجى انتظار تحقق الهاتف."
      ) {
        // Account needs phone verification only, but we'll handle it as email verification
        if (result.user) {
          setVerificationData({
            email: result.user.email,
            phoneNumber: result.user.phoneNumber || "",
            userType: result.user.role === "STUDENT" ? "student" : "teacher",
            verificationType: "email", // Changed from "sms" to "email"
          });
          setShowVerification(true);
        } else {
          toast.error("حدث خطأ في الحصول على معلومات الحساب");
        }
        return;
      }

      if (result.success) {
        toast.success(
          result.message || "تم إرسال رمز التحقق إلى بريدك الإلكتروني"
        );
        setShowOtpVerification(true);
      } else {
        toast.error(result.error || "فشل في إرسال رمز التحقق");
      }
    } catch (error) {
      console.error("Login request failed:", error);
      toast.error("حدث خطأ أثناء إرسال رمز التحقق");
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackToEmail = () => {
    setShowOtpVerification(false);
  };

  const handleBackToLogin = () => {
    setShowVerification(false);
    setVerificationData(null);
  };

  // Show verification flow if account needs verification
  if (showVerification && verificationData) {
    return (
      <LoginVerificationManager
        email={verificationData.email}
        phoneNumber={verificationData.phoneNumber}
        userType={verificationData.userType}
        verificationType={verificationData.verificationType}
        onBack={handleBackToLogin}
      />
    );
  }

  // Show OTP verification if email was submitted successfully
  if (showOtpVerification) {
    return (
      <div
        className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 flex items-center justify-center p-4 relative overflow-hidden"
        dir="rtl"
      >
        <BackgroundAnimations />
        <LoginOtpVerification
          email={email}
          title="تسجيل الدخول"
          subtitle="أدخل رمز التحقق المرسل إلى بريدك الإلكتروني"
          onBack={handleBackToEmail}
        />
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 flex items-center justify-center p-4 relative overflow-hidden"
      dir="rtl"
    >
      <BackgroundAnimations />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-md"
      >
        <Card className="shadow-2xl border-0 bg-white/80 backdrop-blur-sm">
          <LoginCardHeader
            title="مرحباً بعودتك"
            subtitle="أدخل بريدك الإلكتروني لتسجيل الدخول"
          />
          <CardContent>
            <form onSubmit={handleEmailSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  البريد الإلكتروني
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-12 px-4 border border-gray-200 rounded-lg focus:border-pink-500 focus:ring-pink-500 text-right"
                  placeholder="أدخل بريدك الإلكتروني"
                  required
                  disabled={isLoading}
                />
              </div>

              <button
                type="submit"
                disabled={isLoading || !email.trim()}
                className="w-full h-12 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <span className="inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></span>
                    جاري الإرسال...
                  </>
                ) : (
                  "إرسال رمز التحقق"
                )}
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-gray-600 mb-4">ليس لديك حساب؟</p>
              <button
                type="button"
                onClick={() => router.push("/signup")}
                className="w-full h-12 border-2 border-pink-500 text-pink-600 hover:bg-pink-50 font-semibold rounded-lg transition-all duration-300"
              >
                إنشاء حساب جديد
              </button>
            </div>

            {/* Developed By Gadaou.AI */}
            <div className="mt-6 text-center">
              <a
                href="https://gadaou.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-pink-500 transition-colors duration-300 text-sm"
              >
                Developed By Gadaou.AI
              </a>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
