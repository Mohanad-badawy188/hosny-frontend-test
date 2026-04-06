"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { EmailVerification } from "../email-verification";
import { SmsVerification } from "../sms-verification";
import BackgroundAnimations from "./background-animations";

type VerificationStep = "email" | "sms" | "completed";

interface LoginVerificationManagerProps {
  email: string;
  phoneNumber: string;
  userType: "student" | "teacher";
  onBack?: () => void;
  verificationType: "email" | "sms" | "both"; // Which verification(s) are needed
}

export function LoginVerificationManager({
  email,
  phoneNumber,
  userType,
  onBack,
  verificationType,
}: LoginVerificationManagerProps) {
  const router = useRouter();

  // Determine initial step based on verification type
  const getInitialStep = (): VerificationStep => {
    if (verificationType === "email") return "email";
    if (verificationType === "sms") return "sms";
    return "email"; // For "both", start with email
  };

  const [currentStep, setCurrentStep] = useState<VerificationStep>(
    getInitialStep()
  );

  const handleEmailVerificationSuccess = () => {
    toast.success("تم تأكيد البريد الإلكتروني بنجاح!");

    // Comment out phone verification - end login flow here
    // if (verificationType === "both") {
    //   toast.info("الآن يرجى تأكيد رقم الهاتف");
    //   setCurrentStep("sms");
    // } else {
    //   setCurrentStep("completed");
    //   handleLoginSuccess();
    // }

    // Always end flow after email verification
    setCurrentStep("completed");
    handleLoginSuccess();
  };

  const handleSmsVerificationSuccess = () => {
    setCurrentStep("completed");
    handleLoginSuccess();
  };

  const handleLoginSuccess = () => {
    // Show appropriate success message based on user type
    if (userType === "student") {
      toast.success("تم تسجيل الدخول بنجاح! جاري توجيهك إلى لوحة التحكم...");
      // Redirect to student dashboard
      setTimeout(() => {
        router.push("/student/dashboard");
      }, 2000);
    } else {
      toast.success("تم تسجيل الدخول بنجاح! جاري توجيهك إلى لوحة التحكم...");
      // Redirect to teacher dashboard
      setTimeout(() => {
        router.push("/teacher/dashboard");
      }, 2000);
    }
  };

  const handleBackToEmail = () => {
    setCurrentStep("email");
  };

  const handleBackToLogin = () => {
    if (onBack) {
      onBack();
    }
  };

  if (currentStep === "email") {
    return (
      <div
        className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 flex items-center justify-center p-4 relative overflow-hidden dark:bg-none dark:bg-background dark:text-foreground"
        dir="rtl"
      >
        <BackgroundAnimations />
        <EmailVerification
          email={email}
          onSuccess={handleEmailVerificationSuccess}
          onBack={handleBackToLogin}
          userType={userType}
        />
      </div>
    );
  }

  // Commented out SMS verification step
  // if (currentStep === "sms") {
  //   return (
  //     <div
  //       className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 flex items-center justify-center p-4 relative overflow-hidden"
  //       dir="rtl"
  //     >
  //       <BackgroundAnimations />
  //       <SmsVerification
  //         phoneNumber={phoneNumber}
  //         userType={userType}
  //         onSuccess={handleSmsVerificationSuccess}
  //         onBack={handleBackToEmail}
  //       />
  //     </div>
  //   );
  // }

  // Completed state - this will rarely be shown as we redirect quickly
  return (
    <div
      className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 flex items-center justify-center p-4 relative overflow-hidden dark:bg-none dark:bg-background dark:text-foreground"
      dir="rtl"
    >
      <BackgroundAnimations />
      <div className="w-full max-w-md mx-auto text-center">
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl p-8 dark:bg-card/95 dark:border dark:border-border">
          <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-8 h-8 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2 dark:text-white">
            تم تسجيل الدخول بنجاح!
          </h2>
          <p className="text-gray-600 dark:text-white">جاري توجيهك إلى لوحة التحكم...</p>
        </div>
      </div>
    </div>
  );
}
