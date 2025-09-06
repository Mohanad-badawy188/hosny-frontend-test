"use client";

import type React from "react";

import { motion } from "framer-motion";
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsContent } from "@/components/ui/tabs";
import BackgroundAnimations from "./background-animations";
import LoginCardHeader from "./card-header";
import MainLoginForm from "./main-login-form";
import ForgotPasswordForm from "./forgot-password-form";
import OtpVerificationForm from "./otp-verification-form";
import ResetPasswordForm from "./reset-password-form";
import { OtpVerification } from "../otp-verification";
import { login, resendVerification } from "@/server-actions/auth";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

export default function LoginForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState<{ email: string; password: string }>(
    {
      email: "",
      password: "",
    }
  );
  const [tab, setTab] = useState("login");
  const [resetEmail, setResetEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showEmailVerification, setShowEmailVerification] = useState(false);
  const [unverifiedEmail, setUnverifiedEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const response = await login({
        email: formData.email,
        password: formData.password,
      });
      if (response) {
        console.log("Login successful:", response);
        toast.success("تم تسجيل الدخول بنجاح");

        // Navigate based on user role
        const userRole = (response as any).user.role;
        if (userRole === "TEACHER") {
          router.push("/teacher/dashboard");
        } else if (userRole === "STUDENT") {
          router.push("/student/dashboard");
        } else {
          // Fallback for other roles or default
          router.push("/admin/dashboard");
        }
      }
    } catch (error) {
      console.error("Login failed:", error);
      // @ts-ignore

      const trimmedErrorMessage = error.message?.trim();
      const errorMessage =
        trimmedErrorMessage === "Invalid credentials"
          ? "البريد الإلكتروني أو كلمة المرور غير صحيحة"
          : trimmedErrorMessage
          ? trimmedErrorMessage
          : "خطأ في تسجيل الدخول";

      // Check if the error is related to email verification
      if (
        trimmedErrorMessage.includes("Please verify your email first") ||
        trimmedErrorMessage.includes("verify your email") ||
        trimmedErrorMessage.includes("Unauthorized")
      ) {
        // Automatically resend verification and show OTP verification
        try {
          const resendResult = await resendVerification(formData.email);
          if (resendResult.success) {
            toast.success(
              resendResult.message || "تم إرسال رمز التحقق إلى بريدك الإلكتروني"
            );
            setUnverifiedEmail(formData.email);
            setShowEmailVerification(true);
          } else {
            toast.error(
              "يرجى التحقق من بريدك الإلكتروني. " +
                (resendResult.error || "فشل في إرسال رمز التحقق")
            );
          }
        } catch (resendError) {
          console.error("Resend verification failed:", resendError);
          toast.error("يرجى التحقق من بريدك الإلكتروني أولاً");
        }
      } else {
        toast.error(errorMessage);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setTab("otp");
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTab("reset");
  };

  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword === confirmPassword) {
      // TODO: Connect to backend API for password reset
      setTab("login");
      setFormData({ ...formData, password: newPassword });
      setNewPassword("");
      setConfirmPassword("");
      setOtp("");
      setResetEmail("");
    } else {
      alert("Passwords do not match");
    }
  };

  const handleEmailVerificationSuccess = () => {
    toast.success("تم تأكيد البريد الإلكتروني بنجاح! يمكنك الآن تسجيل الدخول");
    setShowEmailVerification(false);
    setUnverifiedEmail("");
  };

  const handleBackToLogin = () => {
    setShowEmailVerification(false);
    setUnverifiedEmail("");
  };

  // Show email verification if login failed due to unverified email
  if (showEmailVerification) {
    return (
      <div
        className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 flex items-center justify-center p-4 relative overflow-hidden"
        dir="rtl"
      >
        <BackgroundAnimations />
        <OtpVerification
          email={unverifiedEmail}
          title="تأكيد البريد الإلكتروني"
          subtitle="يرجى تأكيد بريدك الإلكتروني قبل تسجيل الدخول"
          onSuccess={handleEmailVerificationSuccess}
          onBack={handleBackToLogin}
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
        <Tabs value={tab} onValueChange={setTab} className="w-full">
          <TabsList className="hidden" />

          <TabsContent value="login">
            <Card className="shadow-2xl border-0 bg-white/80 backdrop-blur-sm">
              <LoginCardHeader
                title="مرحباً بعودتك"
                subtitle="سجل دخولك للمتابعة إلى منصة حسني التعليمية"
              />
              <CardContent>
                <MainLoginForm
                  formData={formData}
                  showPassword={showPassword}
                  setFormData={setFormData}
                  setShowPassword={setShowPassword}
                  onSubmit={handleSubmit}
                  onForgotPassword={() => setTab("forgot")}
                  isLoading={isLoading}
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="forgot">
            <Card className="shadow-2xl border-0 bg-white/80 backdrop-blur-sm">
              <LoginCardHeader
                title="استعادة كلمة المرور"
                subtitle="أدخل بريدك الإلكتروني لإرسال رمز التحقق"
              />
              <CardContent>
                <ForgotPasswordForm
                  resetEmail={resetEmail}
                  setResetEmail={setResetEmail}
                  onSendOtp={handleSendOtp}
                  onBackToLogin={() => setTab("login")}
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="otp">
            <Card className="shadow-2xl border-0 bg-white/80 backdrop-blur-sm">
              <LoginCardHeader
                title="أدخل رمز التحقق"
                subtitle="أدخل الرمز المرسل إلى بريدك الإلكتروني"
              />
              <CardContent>
                <OtpVerificationForm
                  otp={otp}
                  setOtp={setOtp}
                  onOtpSubmit={handleOtpSubmit}
                  onResendOtp={() => setTab("forgot")}
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reset">
            <Card className="shadow-2xl border-0 bg-white/80 backdrop-blur-sm">
              <LoginCardHeader
                title="إعادة تعيين كلمة المرور"
                subtitle="أدخل كلمة المرور الجديدة مرتين"
              />
              <CardContent>
                <ResetPasswordForm
                  newPassword={newPassword}
                  confirmPassword={confirmPassword}
                  setNewPassword={setNewPassword}
                  setConfirmPassword={setConfirmPassword}
                  onResetPassword={handleResetPassword}
                />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </motion.div>
    </div>
  );
}
