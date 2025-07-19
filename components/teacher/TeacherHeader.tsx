"use client";

import { Button } from "@/components/ui/button";
import { getUser } from "@/server-actions/auth";
import { Plus, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";

interface TeacherHeaderProps {
  onCreateCourse: () => void;
}

export default function TeacherHeader({ onCreateCourse }: TeacherHeaderProps) {
  const router = useRouter();
  const handleLogout = () => {
    // Clear cookies
    document.cookie = "token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    document.cookie = "user=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    router.push("/login");
  };

  return (
    <div className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-6">
          <div className="flex items-center">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center overflow-hidden">
              <img
                src="/logoo.png"
                alt="Logo"
                className="w-full h-full object-cover scale-150"
              />
            </div>
            <div className="mr-4">
              <h1 className="text-2xl font-bold text-gray-900">
                لوحة تحكم المدرس
              </h1>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button
              onClick={onCreateCourse}
              className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b] text-white"
            >
              <Plus className="w-4 h-4 ml-2" />
              إنشاء دورة جديدة
            </Button>
            <Button
              onClick={handleLogout}
              variant="outline"
              className="text-red-600 border-red-600 hover:bg-red-50"
            >
              <LogOut className="w-4 h-4 ml-2" />
              تسجيل الخروج
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
