"use client";

import { BackgroundAnimations } from "@/components/auth/signup/background-animations";
import { MainSignupForm } from "@/components/auth/signup/main-signup-form";

export default function SignupPage() {
  return (
    <div
      className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 flex items-center justify-center p-4 relative overflow-hidden"
      dir="rtl"
    >
      <BackgroundAnimations />
      <MainSignupForm />
      <div>test</div>
    </div>
  );
}
