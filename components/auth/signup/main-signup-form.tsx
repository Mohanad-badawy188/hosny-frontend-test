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
import { OtpVerification } from "../otp-verification";
import { registerStudent, registerTeacher } from "@/server-actions/auth";

export function MainSignupForm() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [showOtpVerification, setShowOtpVerification] = useState(false);
  const [registeredEmail, setRegisteredEmail] = useState("");
  const [userType, setUserType] = useState<"student" | "teacher">("student");
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [formData, setFormData] = useState<SignupFormData>({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    password: "",
    confirmPassword: "",
  });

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
    if (!formData.phoneNumber.trim()) {
      toast.error("يرجى إدخال رقم الهاتف");
      return false;
    }
    if (!formData.password) {
      toast.error("يرجى إدخال كلمة المرور");
      return false;
    }
    if (formData.password !== formData.confirmPassword) {
      toast.error("كلمة المرور وتأكيدها غير متطابقتين");
      return false;
    }
    if (formData.password.length < 6) {
      toast.error("كلمة المرور يجب أن تكون 6 أحرف على الأقل");
      return false;
    }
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
        username: formData.email, // Use email as username
        password: formData.password,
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
        // Instead of redirecting to login, show OTP verification
        setRegisteredEmail(formData.email);
        setShowOtpVerification(true);
      } else {
        toast.error(result.error || "حدث خطأ أثناء إنشاء الحساب");
      }
    } catch (error) {
      console.error("Signup error:", error);
      toast.error("حدث خطأ غير متوقع، يرجى المحاولة مرة أخرى");
    } finally {
      setIsLoading(false);
    }
  };

  const handleOtpSuccess = () => {
    toast.success("تم تأكيد البريد الإلكتروني بنجاح!");
    router.push("/login");
  };

  const handleBackToSignup = () => {
    setShowOtpVerification(false);
    setRegisteredEmail("");
  };

  // Show OTP verification if registration was successful
  if (showOtpVerification) {
    return (
      <OtpVerification
        email={registeredEmail}
        title="تأكيد البريد الإلكتروني"
        subtitle="أدخل رمز التحقق المرسل إلى بريدك الإلكتروني لإكمال إنشاء الحساب"
        onSuccess={handleOtpSuccess}
        onBack={handleBackToSignup}
        redirectTo="/login"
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
