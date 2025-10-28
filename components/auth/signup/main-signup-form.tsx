"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

import { SignupHeader } from "./signup-header";
import { UserTypeSelector } from "./user-type-selector";
import { SignupFormFields, type SignupFormData } from "./signup-form-fields";
import { TermsCheckbox } from "./terms-checkbox";
import { SignupButton } from "./signup-button";
import { SignupFooter } from "./signup-footer";
import { VerificationManager } from "../verification-manager";
import { registerStudent, registerTeacher } from "@/server-actions/auth";
import { logError } from "@/lib/error-logger";
import { isValidPhoneNumber } from "react-phone-number-input";

export function MainSignupForm() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [showVerification, setShowVerification] = useState(false);
  const [registeredEmail, setRegisteredEmail] = useState("");
  const [registeredPhoneNumber, setRegisteredPhoneNumber] = useState("");
  const [userType, setUserType] = useState<"student" | "teacher">("student");
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [formData, setFormData] = useState<SignupFormData>({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    // password: "",
    // confirmPassword: "",
  });

  const validateEmail = (email: string) => {
    const allowedDomains = [
      "gmail.com",
      "outlook.com",
      "hotmail.com",
      "yahoo.com",
      "icloud.com",
      "live.com",
      "ksu.edu.sa",
      "kau.edu.sa",
      "imamu.edu.sa",
      "uqu.edu.sa",
      "qu.edu.sa",
      "kfupm.edu.sa",
      "upm.edu.sa",
      "ucj.edu.sa",
      "kfu.edu.sa",
    ];

    const emailDomain = email.trim().toLowerCase().split("@")[1];
    return allowedDomains.includes(emailDomain);
  };

  const validateForm = () => {
    if (!formData.firstName.trim()) {
      toast.error("يرجى إدخال الاسم الأول");
      return false;
    }
    if (!formData.lastName.trim()) {
      toast.error("يرجى إدخال الاسم الأخير");
      return false;
    }

    if (!formData.email.trim()) {
      toast.error("يرجى إدخال البريد الإلكتروني");
      return false;
    }

    // Validate email domain
    if (!validateEmail(formData.email)) {
      toast.error(
        "نعتذر، البريد الإلكتروني المدخل غير مدعوم. يرجى استخدام بريد إلكتروني من النطاقات المدعومة"
      );
      return false;
    }

    if (!formData.phoneNumber.trim()) {
      toast.error("يرجى إدخال رقم الهاتف");
      return false;
    }

    // Validate phone number format
    const phoneWithPlus = `+${formData.phoneNumber}`;
    if (!isValidPhoneNumber(phoneWithPlus)) {
      toast.error("رقم الهاتف غير صحيح");
      return false;
    }
    // if (!formData.password) {
    //   toast.error("يرجى إدخال كلمة المرور");
    //   return false;
    // }
    // if (formData.password !== formData.confirmPassword) {
    //   toast.error("كلمة المرور وتأكيدها غير متطابقتين");
    //   return false;
    // }
    // if (formData.password.length < 6) {
    //   toast.error("كلمة المرور يجب أن تكون 6 أحرف على الأقل");
    //   return false;
    // }
    if (!termsAccepted) {
      toast.error("يرجى الموافقة على الشروط والأحكام");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      const registerData = {
        email: formData.email,
        // password: formData.password,
        firstName: formData.firstName,
        lastName: formData.lastName,
        phoneNumber: formData.phoneNumber,
      };

      const result =
        userType === "student"
          ? await registerStudent(registerData)
          : await registerTeacher(registerData);

      if (result.success) {
        toast.success(
          result.message ||
            "تم إنشاء الحساب بنجاح! يرجى التحقق من البريد الإلكتروني للتفعيل"
        );
        // Instead of redirecting to login, show verification flow
        setRegisteredEmail(formData.email);
        setRegisteredPhoneNumber(formData.phoneNumber);
        setShowVerification(true);
      } else {
        toast.error(result.error || "حدث خطأ أثناء إنشاء الحساب");
      }
    } catch (error: any) {
      // Log error for debugging
      logError(error, {
        context: "signup",
        userType,
        email: formData.email,
        phoneNumber: formData.phoneNumber.substring(0, 3) + "****", // Partially hide phone for security
      });

      // Show user-friendly error message
      const errorMessage =
        error?.message || "حدث خطأ غير متوقع، يرجى المحاولة مرة أخرى";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackToSignup = () => {
    setShowVerification(false);
    setRegisteredEmail("");
    setRegisteredPhoneNumber("");
  };

  // Show verification flow if registration was successful
  if (showVerification) {
    return (
      <VerificationManager
        email={registeredEmail}
        phoneNumber={registeredPhoneNumber}
        userType={userType}
        onBack={handleBackToSignup}
      />
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="w-full max-w-md"
    >
      <Card className="shadow-2xl border-0 bg-white/80 backdrop-blur-sm">
        <SignupHeader />
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <UserTypeSelector
              userType={userType}
              onUserTypeChange={setUserType}
            />

            <SignupFormFields
              formData={formData}
              onFormDataChange={setFormData}
            />

            <TermsCheckbox
              checked={termsAccepted}
              onCheckedChange={setTermsAccepted}
            />

            <SignupButton isLoading={isLoading} disabled={isLoading} />
          </form>

          <SignupFooter />
        </CardContent>
      </Card>
    </motion.div>
  );
}
