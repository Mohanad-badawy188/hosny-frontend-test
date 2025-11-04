"use client";

import type React from "react";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import Image from "next/image";
import { Eye, EyeOff } from "lucide-react";
import { LoginOtpVerification } from "./login-otp-verification";
import { LoginVerificationManager } from "./login-verification-manager";
import { loginRequest } from "@/server-actions/auth";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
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
      image: "/hsony-bg.jpeg",
      title: "اكتشف تجربة تعلّم جامعي مختلفة!",
      description:
        "نوفر لك دروسًا مصممة خصيصًا لمقررات الجامعات، بأسلوب واضح، شيّق، وعملي.",
    },
    {
      image: "/hsony-bg.jpeg",
      title: "تعلم من أفضل المعلمين",
      description:
        "تعلّم في أي وقت، ومن أي مكان، مع شروحات دقيقة، وملفات مساندة، واختبارات تفاعلية تساعدك على التميّز بثقة.",
    },
    {
      image: "/hsony-bg.jpeg",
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
        className="min-h-screen bg-gradient-to-br from-[#c44c6b]/10 via-[#ad445f]/10 to-[#c44c6b]/5 relative overflow-hidden"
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
    <div className="min-h-screen flex" dir="rtl">
      {/* Left Side - Login Form Section (35-40% width) */}
      <div className="w-full lg:w-[40%] xl:w-[35%] bg-white flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <button
              type="button"
              onClick={() => router.push("/")}
              className="cursor-pointer hover:opacity-80 transition-opacity"
            >
              <Image
                src="/13-02.png"
                alt="Logo"
                width={160}
                height={160}
                className="object-contain"
                priority
              />
            </button>
          </div>

          {/* Title */}
          <h2 className="text-2xl xl:text-3xl font-bold text-gray-900 text-center mb-8">
            تسجيل الدخول
          </h2>

          {/* Form */}
          <form onSubmit={handleEmailSubmit} className="space-y-6">
            {/* Email Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
                البريد الإلكتروني
              </label>
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-12 px-4 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-[#c44c6b]/20 focus:border-[#c44c6b] text-right"
                placeholder="اكتب هنا"
                required
                disabled={isLoading}
              />
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
                كلمة المرور
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-12 px-4 pr-12 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-[#c44c6b]/20 focus:border-[#c44c6b] text-right"
                  placeholder="كلمة المرور"
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Forgot Password Link */}
            <div className="text-right">
              <button
                type="button"
                onClick={() => router.push("/login?forgot=true")}
                className="text-sm text-[#c44c6b] hover:text-[#ad445f] transition-colors"
              >
                نسيت كلمة المرور؟
              </button>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={isLoading || !email.trim()}
              className="w-full h-12 bg-[#c44c6b] hover:bg-[#ad445f] text-white font-semibold rounded-full transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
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
              <span className="text-sm text-gray-600">
                ليس لديك حساب ؟{" "}
                <button
                  type="button"
                  onClick={() => router.push("/signup")}
                  className="text-[#c44c6b] hover:text-[#ad445f] font-bold"
                >
                  إنشاء حساب
                </button>
              </span>
            </div>
          </form>
        </div>
      </div>

      {/* Right Side - Background Image Section (60-65% width) */}
      <div className="hidden lg:flex lg:w-[60%] xl:w-[65%] relative overflow-hidden">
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
            />
          </motion.div>
        </AnimatePresence>

        {/* Blur overlay effect */}
        <div className="absolute inset-0 backdrop-blur-sm bg-black/10"></div>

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
              <h1 className="text-4xl xl:text-5xl font-bold mb-6 leading-tight">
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
