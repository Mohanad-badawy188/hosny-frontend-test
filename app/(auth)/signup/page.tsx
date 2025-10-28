"use client";

import { BackgroundAnimations } from "@/components/auth/signup/background-animations";
import { MainSignupForm } from "@/components/auth/signup/main-signup-form";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

export default function SignupPage() {
  return (
    <div
      className="min-h-screen bg-gradient-to-br from-[#c44c6b]/10 via-[#ad445f]/10 to-[#c44c6b]/5 relative overflow-hidden"
      dir="rtl"
    >
      <Navbar />
      <div className="flex items-center justify-center p-4 pt-32 pb-24">
        <BackgroundAnimations />
        <MainSignupForm />
      </div>
      <Footer />
    </div>
  );
}
