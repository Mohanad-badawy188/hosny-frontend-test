"use client";

import type React from "react";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import Image from "next/image";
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
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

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
        className="min-h-screen bg-white relative overflow-hidden dark:bg-background dark:text-foreground"
        dir="rtl"
      >
        <div className="flex items-center justify-center p-4 pt-32 pb-24">
          <LoginOtpVerification
            email={email}
            title="تسجيل الدخول"
            subtitle="أدخل رمز التحقق المرسل إلى بريدك الإلكتروني"
            onBack={handleBackToEmail}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex relative dark:bg-background dark:text-foreground" dir="rtl">
      {/* Left Side - Login Form Section (40-45% width) */}
      <div className="w-full lg:w-[45%] xl:w-[40%] bg-white dark:bg-background flex items-center justify-center p-8 relative">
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

          {/* Circular Image Placeholder */}
          <div className="flex justify-center mb-6">
            <div className="w-24 h-24 rounded-full overflow-hidden">
              <Image
                src={email.trim() ? "/login/email.png" : "/login/normal.png"}
                alt="Status"
                width={96}
                height={96}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Title */}
          <h2 className="text-2xl xl:text-3xl font-bold text-gray-900 text-center mb-8 dark:text-white">
            تسجيل الدخول
          </h2>

          {/* Form */}
          <form onSubmit={handleEmailSubmit} className="space-y-6">
            {/* Email Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 text-right dark:text-white">
                البريد الإلكتروني
              </label>
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-12 px-4 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-[#873b6f]/20 focus:border-[#873b6f] text-right dark:bg-transparent dark:text-white dark:border-zinc-600 dark:placeholder:text-zinc-400"
                placeholder="اكتب هنا"
                required
                disabled={isLoading}
              />
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={isLoading || !email.trim()}
              className="w-full h-12 bg-[#873b6f] hover:bg-[#7a3563] text-white font-semibold rounded-full transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <span className="inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin ml-2"></span>
                  جاري تسجيل الدخول...
                </>
              ) : (
                "تسجيل الدخول"
              )}
            </button>

            {/* Sign Up Link */}
            <div className="text-center mt-6">
              <span className="text-sm text-gray-600 dark:text-white">
                ليس لديك حساب ؟{" "}
                <button
                  type="button"
                  onClick={() => router.push("/signup")}
                  className="text-[#873b6f] hover:text-[#7a3563] font-bold"
                >
                  إنشاء حساب
                </button>
              </span>
            </div>
          </form>
        </div>
        <div className="absolute bottom-0 left-0 right-0 flex justify-center p-4">
          <a
            href="https://gadaou.ai"
            target="_blank"
            rel="noopener noreferrer"
            dir="ltr"
            className="inline-block text-xs font-medium leading-snug tracking-wide text-black/85 antialiased transition-all duration-300 ease-out hover:-translate-y-0.5 hover:scale-[1.03] hover:text-gray-900 motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100"
          >
            Powered by{" "}
            <span className="font-semibold text-[#873b6f]">Gadaou.Ai</span>
          </a>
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
    </div>
  );
}
