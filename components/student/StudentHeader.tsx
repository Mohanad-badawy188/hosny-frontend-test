"use client";

import { Button } from "@/components/ui/button";
import { logout } from "@/server-actions/auth";
import { Settings, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";

interface StudentHeaderProps {
  onSettingsClick: () => void;
}

export default function StudentHeader({ onSettingsClick }: StudentHeaderProps) {
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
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
                className="w-full h-full object-contain scale-150"
              />
            </div>
            <div className="mr-4">
              <h1 className="text-2xl font-bold text-gray-900">
                لوحة تحكم الطالب
              </h1>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {/* <Button
              variant="outline"
              className="text-gray-600 border-gray-600 hover:bg-gray-50"
              onClick={onSettingsClick}
            >
              <Settings className="w-4 h-4 ml-2" />
              الإعدادات
            </Button> */}
            <Button
              variant="outline"
              className="text-red-600 border-red-600 hover:bg-red-50"
              onClick={handleLogout}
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
