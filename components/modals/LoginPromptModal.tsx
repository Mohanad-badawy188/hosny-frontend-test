"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

interface LoginPromptModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function LoginPromptModal({
  open,
  onOpenChange,
}: LoginPromptModalProps) {
  const router = useRouter();

  const handleLogin = () => {
    onOpenChange(false);
    router.push("/login");
  };

  const handleSignup = () => {
    onOpenChange(false);
    router.push("/signup");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md" dir="rtl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-gray-900">
            يجب تسجيل الدخول
          </DialogTitle>
          <DialogDescription className="text-gray-600 text-base mt-2">
            لتتمكن من إضافة الدورات إلى السلة، يجب تسجيل الدخول إلى حسابك أولاً
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-3 mt-4">
          <Button
            onClick={handleLogin}
            className="w-full bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:opacity-90 text-white font-semibold"
          >
            تسجيل الدخول
          </Button>
          <Button
            onClick={handleSignup}
            variant="outline"
            className="w-full border-2 border-[#c44c6b] text-[#c44c6b] hover:bg-[#c44c6b] hover:text-white"
          >
            إنشاء حساب جديد
          </Button>
        </div>
        <DialogFooter className="sm:justify-start"></DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
