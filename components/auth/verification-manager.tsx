"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { EmailVerification } from "./email-verification";
import { SmsVerification } from "./sms-verification";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

type VerificationStep = "email" | "sms" | "completed";

interface VerificationManagerProps {
  email: string;
  phoneNumber: string;
  userType: "student" | "teacher";
  onBack?: () => void;
}

export function VerificationManager({
  email,
  phoneNumber,
  userType,
  onBack,
}: VerificationManagerProps) {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState<VerificationStep>("email");

  const handleEmailVerificationSuccess = () => {
    // Comment out phone verification - end signup flow here
    // toast.success(
    //   "تم تأكيد البريد الإلكتروني بنجاح! الآن يرجى تأكيد رقم الهاتف."
    // );
    // setCurrentStep("sms");

    // End signup flow after email verification and redirect appropriately
    setCurrentStep("completed");

    // Show appropriate success message based on user type
    if (userType === "student") {
      toast.success("تم إنشاء حسابك بنجاح! جاري توجيهك إلى لوحة التحكم...");
      // Redirect to student dashboard
      setTimeout(() => {
        router.push("/student/dashboard");
      }, 2000);
    } else {
      toast.success("تم إنشاء حسابك بنجاح! سيتم تفعيل حسابك من قبل الإدارة.");
      // Redirect to login for teachers
      setTimeout(() => {
        router.push("/login");
      }, 2000);
    }
  };

  const handleSmsVerificationSuccess = () => {
    setCurrentStep("completed");

    // Show appropriate success message based on user type
    if (userType === "student") {
      toast.success("تم إنشاء حسابك بنجاح! جاري توجيهك إلى لوحة التحكم...");
      // Redirect to student dashboard
      setTimeout(() => {
        router.push("/student/dashboard");
      }, 2000);
    } else {
      toast.success("تم إنشاء حسابك بنجاح! سيتم تفعيل حسابك من قبل الإدارة.");
      // Redirect to login for teachers
      setTimeout(() => {
        router.push("/login");
      }, 2000);
    }
  };

  const handleBackToEmail = () => {
    setCurrentStep("email");
  };

  const handleBackToSignup = () => {
    if (onBack) {
      onBack();
    }
  };

  if (currentStep === "email") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#c44c6b]/10 via-[#ad445f]/10 to-[#c44c6b]/5 relative overflow-hidden dark:bg-none dark:bg-background dark:text-foreground" dir="rtl">
        <Navbar />
        <div className="flex items-center justify-center p-4 pt-32 pb-24">
          <EmailVerification
            email={email}
            onSuccess={handleEmailVerificationSuccess}
            onBack={handleBackToSignup}
          />
        </div>
        <Footer />
      </div>
    );
  }

  if (currentStep === "sms") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#c44c6b]/10 via-[#ad445f]/10 to-[#c44c6b]/5 relative overflow-hidden dark:bg-none dark:bg-background dark:text-foreground" dir="rtl">
        <Navbar />
        <div className="flex items-center justify-center p-4 pt-32 pb-24">
          <SmsVerification
            phoneNumber={phoneNumber}
            userType={userType}
            onSuccess={handleSmsVerificationSuccess}
            onBack={handleBackToEmail}
          />
        </div>
        <Footer />
      </div>
    );
  }

  // Commented out SMS verification step
  // if (currentStep === "sms") {
  //   return (
  //     <SmsVerification
  //       phoneNumber={phoneNumber}
  //       userType={userType}
  //       onSuccess={handleSmsVerificationSuccess}
  //       onBack={handleBackToEmail}
  //     />
  //   );
  // }

  // Completed state - this will rarely be shown as we redirect quickly
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#c44c6b]/10 via-[#ad445f]/10 to-[#c44c6b]/5 relative overflow-hidden dark:bg-none dark:bg-background dark:text-foreground" dir="rtl">
      <Navbar />
      <div className="flex items-center justify-center p-4 pt-32 pb-24">
        <div className="w-full max-w-md mx-auto text-center">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl p-8">
            <div className="w-16 h-16 bg-gradient-to-r from-[#c44c6b] to-[#ad445f] rounded-full flex items-center justify-center mx-auto mb-4">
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
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              تم إنشاء الحساب بنجاح!
            </h2>
            <p className="text-gray-600">
              {userType === "student"
                ? "يمكنك الآن تسجيل الدخول إلى حسابك"
                : "سيتم تفعيل حسابك من قبل الإدارة"}
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
