"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

import { UserTypeSelector } from "./user-type-selector";
import { SignupFormFields, type SignupFormData } from "./signup-form-fields";
import { TermsCheckbox } from "./terms-checkbox";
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
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [formData, setFormData] = useState<SignupFormData>({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    // password: "",
    // confirmPassword: "",
  });

  // Image carousel data with images and corresponding text
  const carouselItems = [
    {
      image: "/hsony-bgg.jpg",
      title: "اكتشف تجربة تعلّم جامعي مختلفة!",
      description:
        "نوفر لك دروسًا مصممة خصيصًا لمقررات الجامعات، بأسلوب واضح، شيّق، وعملي.",
    },
    {
      image: "/ii2.jpeg",
      title: "تعلم من أفضل المعلمين",
      description:
        "تعلّم في أي وقت، ومن أي مكان، مع شروحات دقيقة، وملفات مساندة، واختبارات تفاعلية تساعدك على التميّز بثقة.",
    },
    {
      image: "/ii3.jpeg",
      title: "ابدأ رحلتك التعليمية الآن",
      description:
        "ابدأ رحلتك الأكاديمية اليوم مع منصة حسني — تعليم موثوق بضمان يحفظ حقوقك.",
    },
  ];

  // Auto-scroll images every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % carouselItems.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [carouselItems.length]);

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
    <div className="min-h-screen flex relative dark:bg-background dark:text-foreground" dir="rtl">
      {/* Left Side - Signup Form Section (40-45% width) */}
      <div className="w-full lg:w-[45%] xl:w-[40%] bg-white dark:bg-background flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <button
              type="button"
              onClick={() => router.push("/")}
              className="cursor-pointer hover:opacity-80 transition-opacity"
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
            </button>
          </div>

          {/* Title */}
          <h2 className="text-2xl xl:text-3xl font-bold text-gray-900 text-center mb-8">
            إنشاء حساب جديد
          </h2>

          {/* Form */}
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

            {/* Signup Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full h-12 bg-[#873b6f] hover:bg-[#7a3563] text-white font-semibold rounded-full transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <span className="inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin ml-2"></span>
                  جاري إنشاء الحساب...
                </>
              ) : (
                "إنشاء الحساب"
              )}
            </button>

            {/* Login Link */}
            <div className="text-center mt-6">
              <span className="text-sm text-gray-600">
                لديك حساب بالفعل؟{" "}
                <button
                  type="button"
                  onClick={() => router.push("/login")}
                  className="text-[#873b6f] hover:text-[#7a3563] font-bold"
                >
                  تسجيل الدخول
                </button>
              </span>
            </div>
          </form>
        </div>
      </div>

      {/* Right Side - Background Image Section (55-60% width) */}
      <div className="hidden lg:flex lg:w-[55%] xl:w-[60%] relative overflow-hidden">
        {/* Image Carousel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentImageIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0"
          >
            <Image
              src={carouselItems[currentImageIndex].image}
              alt="Background"
              fill
              className="object-cover"
              priority={currentImageIndex === 0}
              loading={currentImageIndex === 0 ? "eager" : "lazy"}
              sizes="100vw"
              quality={100}
            />
          </motion.div>
        </AnimatePresence>

        {/* Overlay effect */}
        <div className="absolute inset-0 bg-black/10"></div>

        {/* Text Overlay */}
        <div className="relative z-10 flex flex-col justify-end p-12 pb-16 text-white">
          <AnimatePresence mode="wait">
            <motion.div
              key={`text-${currentImageIndex}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl xl:text-5xl font-bold mb-6 leading-tight text-white">
                {carouselItems[currentImageIndex].title}
              </h1>
              <p className="text-lg xl:text-xl text-white/90 mb-8 leading-relaxed max-w-xl">
                {carouselItems[currentImageIndex].description}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Carousel Indicators */}
          <div className="flex gap-2 mt-4">
            {carouselItems.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setCurrentImageIndex(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentImageIndex
                    ? "w-8 bg-white"
                    : "w-2 bg-white/50 hover:bg-white/75"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 right-0 p-4">
        <a
          href="https://gadaou.ai"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-black hover:text-gray-700 transition-colors"
        >
          Developed By Gadaou.Ai
        </a>
      </div>
    </div>
  );
}
